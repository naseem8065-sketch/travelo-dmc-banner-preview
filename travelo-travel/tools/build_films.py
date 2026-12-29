"""Re-encode the banner's scroll films and regenerate their decoder metadata.

Usage (from travelo-travel/):  python -I tools/build_films.py <folder with the original Pexels MP4s>

Every film becomes a silent 1280x720 H.264 file with no B-frames and a key frame every
GOP frames, so the WebCodecs decoder in banner.js can start at any group. The script then
reads each MP4's packet sizes and avcC box and writes them into banner.js between the
/*FILMS*/ and /*END FILMS*/ markers. A WebP poster of each film (its first frame, or the frame in POSTER) is written
next to it for first paint, reduced motion and unavailable video.

Sources (Pexels licence, free for commercial use, attribution appreciated):
  agra    10507250-hd_1920_1080_25fps.mp4   Puneet Singh Rawat   https://www.pexels.com/video/tilt-shot-of-the-taj-mahal-10507250/
  bali    14180561_1920_1080_30fps.mp4      Rohit Chandra Lal    https://www.pexels.com/video/tranquil-aerial-view-of-pura-ulun-danu-temple-33293374/
  dubai   9740288-hd_1920_1080_30fps.mp4    Atif Dar             https://www.pexels.com/video/skyline-of-city-across-water-at-sunset-9740288/
  safari  13146040_1920_1080_30fps.mp4      Jorge Zaldivar Marroquin https://www.pexels.com/video/epic-4x4-off-road-adventure-through-desert-30729813/
  kl      13824932_1920_1080_30fps.mp4      Mohammed Alim        https://www.pexels.com/video/kuala-lumpur-skyline-featuring-petronas-towers-32409731/
"""
import json, os, re, struct, subprocess, sys

GOP = 10
FILMS = [
    # name, source, start, end, output fps, extra filters, reverse
    ("agra", "10507250-hd_1920_1080_25fps.mp4", 18.0, 33.5, 8,
     "eq=contrast=1.10:brightness=-0.015:saturation=1.22,colorbalance=rs=.10:gs=.02:bs=-.10:rm=.07:gm=.01:bm=-.08:rh=.03:bh=-.04", False),
    ("bali", "14180561_1920_1080_30fps.mp4", 0.0, 11.0, 10, "hqdn3d=3:3:6:6", False),
    ("dubai", "9740288-hd_1920_1080_30fps.mp4", 0.0, 10.75, 10, "hqdn3d=3:3:6:6", False),
    ("safari", "13146040_1920_1080_30fps.mp4", 0.0, 13.1, 12, "", False),
    ("kl", "13824932_1920_1080_30fps.mp4", 3.0, 15.8, 9, "hqdn3d=2:2:3:3", True),
]
POSTER = {"safari": 60}   # the 4x4 only enters the shot after the first second
CRF = {"agra": 24, "bali": 28, "dubai": 27, "safari": 27, "kl": 26}

here = os.path.dirname(os.path.abspath(__file__))
banner = os.path.dirname(here)
assets = os.path.join(banner, "assets")


def run(args):
    subprocess.run(args, check=True)


def boxes(data, start, end):
    while start + 8 <= end:
        size, kind = struct.unpack(">I4s", data[start:start + 8])
        yield kind.decode("latin1"), start, start + size
        start += size


def avcc(data):
    i = data.find(b"avcC")
    if i < 4:
        raise SystemExit("no avcC box")
    size = struct.unpack(">I", data[i - 4:i])[0]
    begin, stop = i + 4, i - 4 + size
    profile, compat, level = data[begin + 1], data[begin + 2], data[begin + 3]
    return "avc1.%02x%02x%02x" % (profile, compat, level), begin, stop


def packets(path):
    out = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries",
                          "packet=pos,size,flags", "-of", "json", path],
                         check=True, capture_output=True, text=True).stdout
    return json.loads(out)["packets"]


def build(raw):
    meta = {}
    for name, src, a, b, fps, grade, reverse in FILMS:
        out = os.path.join(assets, name + ".mp4")
        chain = [f"trim={a}:{b}", "setpts=PTS-STARTPTS", f"fps={fps}",
                 "scale=1280:720:flags=lanczos"]
        if grade:
            chain.append(grade)
        if reverse:
            chain.append("reverse")
        chain.append("format=yuv420p")
        run(["ffmpeg", "-v", "error", "-y", "-i", os.path.join(raw, src), "-an", "-vf", ",".join(chain),
             "-c:v", "libx264", "-preset", "slow", "-crf", str(CRF[name]), "-profile:v", "high",
             "-bf", "0", "-g", str(GOP), "-keyint_min", str(GOP), "-sc_threshold", "0",
             "-movflags", "+faststart", out])
        run(["ffmpeg", "-v", "error", "-y", "-i", out, "-vf", "select=eq(n\\,%d)" % POSTER.get(name, 0),
             "-frames:v", "1", "-c:v", "libwebp",
             "-quality", "82", os.path.join(assets, name + ".webp")])
        data = open(out, "rb").read()
        pk = packets(out)
        sizes = [int(p["size"]) for p in pk]
        pos = [int(p["pos"]) for p in pk]
        for k in range(1, len(pos)):
            if pos[k] != pos[k - 1] + sizes[k - 1]:
                raise SystemExit(f"{name}: packets are not contiguous at {k}")
        for k, p in enumerate(pk):
            if ("K" in p["flags"]) != (k % GOP == 0):
                raise SystemExit(f"{name}: unexpected key frame layout at {k}")
        if pos[-1] + sizes[-1] != len(data):
            raise SystemExit(f"{name}: media data does not end the file")
        codec, cfg, end = avcc(data)
        meta[name] = {"url": f"assets/{name}.mp4", "rate": fps, "gop": GOP, "codec": codec,
                      "cfg": cfg, "end": end, "offset": pos[0], "sizes": sizes}
        print(f"{name}: {len(sizes)} frames, {len(data) / 1048576:.2f} MB, {codec}")
    js_path = os.path.join(banner, "banner.js")
    js = open(js_path, encoding="utf-8", newline="").read()
    block = "/*FILMS*/" + json.dumps(meta, separators=(",", ":")) + "/*END FILMS*/"
    js, n = re.subn(r"/\*FILMS\*/.*?/\*END FILMS\*/", lambda _: block, js, flags=re.S)
    if n != 1:
        raise SystemExit("banner.js needs exactly one /*FILMS*/.../*END FILMS*/ block")
    open(js_path, "w", encoding="utf-8", newline="").write(js)


if __name__ == "__main__":
    if len(sys.argv) != 2:
        raise SystemExit(__doc__)
    build(sys.argv[1])
