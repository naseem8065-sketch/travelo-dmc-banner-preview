# Travelo Travel banner preview

[Open the preview](https://naseem8065-sketch.github.io/travelo-dmc-banner-preview/travelo-travel/) · [Dubai camel ride](https://naseem8065-sketch.github.io/travelo-dmc-banner-preview/travelo-travel/#camel) · [Malaysia splash](https://naseem8065-sketch.github.io/travelo-dmc-banner-preview/travelo-travel/#splash)

Scroll down and back up to control the motion. The arrows jump between destinations. Reduced motion uses still images. Navigation and holiday buttons lead to the existing Travelo Travel website.

## Editing this preview

Work inside `travelo-travel/`. The repository root serves a separate DMC preview. The live websites are maintained separately. Keep the preview's noindex and nofollow tag.

- [index.html](index.html) contains the layout, links and asset credits.
- [banner.css](banner.css) controls typography, cropping, gradients and responsive layouts.
- [banner.js](banner.js) maps scrolling to the scenes. `shots` sets each film's timing and its phone framing, `sceneFilm()` decodes the films and `render()` runs the scenes, clouds and copy.
- [assets](assets/) holds five silent scroll films (`agra`, `bali`, `dubai`, `safari`, `kl` .mp4), a WebP still of each, the clouds, plane, logo and font.
- [tools/build_films.py](tools/build_films.py) re-encodes the films from the original Pexels downloads and rewrites the frame data in banner.js. Run it whenever a clip changes: `python -I tools/build_films.py <folder with the originals>` (needs ffmpeg and ffprobe).
- [INTEGRATION.md](INTEGRATION.md) is the checklist for a future homepage integration.

All banner CSS sits under `.tt-banner` and all banner JavaScript sits in one closure that reads only elements inside `.tt-banner`, so the banner can drop into the homepage without touching other sections.

To test a copy, run `python3 -m http.server 8000 --bind 127.0.0.1` inside this folder and open [localhost](http://127.0.0.1:8000/). No build step is needed.

## What changed in the second December 2026 review

The four scenes are now all real video that plays forward as you scroll down and backward as you scroll up. Clouds carry the journey from one country to the next.

- **Agra:** a real Taj Mahal film replaces the still photo. It opens on the whole monument in morning mist.
- **Bali:** a real drone film of Pura Ulun Danu Beratan on the lake replaces the gate photo.
- **Dubai:** a real sunset film of the skyline and Burj Khalifa leads into a desert 4x4 safari. The camel ride was replaced at the owner's request. On phones the crop follows the 4x4 frame by frame, using its measured position, so it stays above the heading. The 4x4 footage was not filmed in Dubai, so the label reads "Desert safari · Illustrative footage".
- **Malaysia:** the owner chose to switch from the Sunway Lagoon water slide to the Petronas Twin Towers, because no licensed family water-slide footage was available. The film runs from day into the lit-up night and ends on the booking button. The Sunway photos are no longer used.
- **Phones:** each film has its own portrait framing so landmarks and the 4x4 sit above the copy. Short phones (under 700px tall) get slightly smaller framing.
- **Navigation:** pressing next or previous twice quickly now moves two scenes. Old links keep working: `#camel` opens the safari and `#splash` opens Malaysia.
- **Loading:** only the Agra film loads with the page. Each later film downloads when the visitor nears it, and none load on Save-Data, 2G or with reduced motion (stills show instead).

## Media sources and checks

All five films come from Pexels. The Pexels licence allows free commercial use and needs no attribution, but credits are kept here and in the HTML comment.

| Asset | Source | Licence | Status |
| --- | --- | --- | --- |
| agra.mp4, agra.webp | Puneet Singh Rawat, [Pexels](https://www.pexels.com/video/tilt-shot-of-the-taj-mahal-10507250/) | Pexels licence | Taj Mahal, Agra. OK |
| bali.mp4, bali.webp | Rohit Chandra Lal, [Pexels](https://www.pexels.com/video/tranquil-aerial-view-of-pura-ulun-danu-temple-33293374/) | Pexels licence | Pura Ulun Danu Beratan, Bali. OK |
| dubai.mp4, dubai.webp | Atif Dar, [Pexels](https://www.pexels.com/video/skyline-of-city-across-water-at-sunset-9740288/) | Pexels licence | Dubai skyline with Burj Khalifa. OK |
| safari.mp4, safari.webp | Jorge Zaldívar Marroquín, [Pexels](https://www.pexels.com/video/epic-4x4-off-road-adventure-through-desert-30729813/) | Pexels licence | **Not filmed in Dubai.** Labelled illustrative. Swap for Dubai dune footage if a licensed clip turns up |
| kl.mp4, kl.webp | Mohammed Alim, [Pexels](https://www.pexels.com/video/kuala-lumpur-skyline-featuring-petronas-towers-32409731/) | Pexels licence | Petronas Twin Towers, Kuala Lumpur. OK |
| cloud-left.avif, cloud-right.avif, plane.avif, travelo.webp | Travelo Travel | Own brand assets | OK |

The films are cut, colour-graded where noted in the build script, scaled to 1280×720 and re-encoded without sound. The camel, water-slide and Sunway files from the first review were removed from the folder; they remain in Git history.
