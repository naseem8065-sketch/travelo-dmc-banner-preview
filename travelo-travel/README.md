# Travelo Travel banner preview

[Open the preview](https://naseem8065-sketch.github.io/travelo-dmc-banner-preview/travelo-travel/) · [Dubai camel ride](https://naseem8065-sketch.github.io/travelo-dmc-banner-preview/travelo-travel/#camel) · [Malaysia splash](https://naseem8065-sketch.github.io/travelo-dmc-banner-preview/travelo-travel/#splash)

Scroll down and back up to control the motion. The arrows jump between destinations. Reduced motion uses still images. Navigation and holiday buttons lead to the existing Travelo Travel website.

## Editing this preview

Work inside `travelo-travel/`. The repository root serves a separate DMC preview. The live websites are maintained separately. Keep the preview's noindex and nofollow tag.

- [index.html](index.html) contains the layout, links and asset credits.
- [banner.css](banner.css) controls typography, cropping, gradients and responsive layouts.
- [banner.js](banner.js) maps scrolling to the scenes. Look for `destinations()` for camel ride and splash timing, `sceneFilm()` for video decoding and `render()` for the camera and transitions.
- [assets](assets/) holds the images, font and two silent MP4 clips. Frame offsets and sizes in banner.js correspond to these exact MP4s. Update that data if replacing the clips.
- [INTEGRATION.md](INTEGRATION.md) is the checklist for a future homepage integration.

All banner CSS sits under `.tt-banner` and all banner JavaScript sits in one closure that reads only elements inside `.tt-banner`, so the banner can drop into the homepage without touching other sections.

To test a copy, run `python3 -m http.server 8000 --bind 127.0.0.1` inside this folder and open [localhost](http://127.0.0.1:8000/). No build step is needed.

## What changed in the December 2026 review

- **Dubai:** the camel ride now pushes in slowly as you scroll, so the riders read larger. On phones the camera follows the caravan and keeps the lead camel and rider above the heading. No roller coaster and no sound.
- **Malaysia:** the slide clip starts close on the boy's face as he leaves the tube and eases out to show the pool and the splash as one action. On laptops the face no longer sits under the navigation. The booking button now reads "Explore the 6-day family trip" (same link). The location label says "Illustrative footage".
- **Loading:** the two clips download only when the visitor scrolls near Dubai or Malaysia, and never on Save-Data or 2G connections (stills are shown instead). The four large photos are WebP. First-load transfer fell from about 8.0 MB to about 1.6 MB.
- **Type:** the destination heading uses a softer, larger serif with tighter spacing.
- **Behaviour:** mobile browser bars no longer make the scene jump; arrow keys only move the banner while it fills the screen and never while typing in a field; the camel zoom is off under reduced motion.
- **Small fixes:** the "Scroll to explore" control is a 32px tap target; on 768–1100px screens the location label wraps instead of covering the counter.

## Media sources and checks

| Asset | Source | Licence | Status |
| --- | --- | --- | --- |
| agra.webp | Rohit Dey, [Unsplash](https://unsplash.com/photos/o_bVKfgTa_s) | Unsplash licence | OK |
| bali.webp | Santhosh Mocharla, [Unsplash](https://unsplash.com/photos/tMkp36b1qRk) | Unsplash licence | OK |
| dubai.webp | [Unsplash photo 1512453979798](https://images.unsplash.com/photo-1512453979798-5ea266f8880c) | Unsplash licence | Photographer name to add |
| gate.webp | [Unsplash photo 1537953773345](https://images.unsplash.com/photo-1537953773345-d172ccf13cf1) | Unsplash licence | Photographer name to add |
| camel.mp4, camel.jpg | Sabir Salam, [Pexels](https://www.pexels.com/video/beautiful-evening-at-dubai-desert-19069013/) | Pexels licence | Contributor lists Dubai Desert |
| slide.mp4 | Manuel Campagnoli, [Pexels](https://www.pexels.com/video/exciting-water-slide-adventure-for-kids-31553029/) | Pexels licence | **Location unverified.** Labelled illustrative; do not say it is Sunway Lagoon |
| sunway.jpg | [sunwaylagoon.com](https://sunwaylagoon.com/attraction/sunwaylostlagoon/) | **Not cleared** | Needs written permission from Sunway or replacement before production |
| splash.jpg | [sunway.city](https://www.sunway.city/kualalumpur/a-deep-dive-into-sunway-lagoon-water-park/) | **Not cleared** | Needs written permission from Sunway or replacement before production |
| plane.avif, travelo.webp | Travelo Travel | Own brand asset | OK |

Pexels and Unsplash licences allow commercial use without attribution, but credits are kept in the HTML comments. Sunway photos show on screen only in the reduced-motion and no-video fallback; they still need clearance or replacement.
