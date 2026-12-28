# Travelo Travel banner preview

[Open the preview](https://naseem8065-sketch.github.io/travelo-dmc-banner-preview/travelo-travel/) · [Dubai camel ride](https://naseem8065-sketch.github.io/travelo-dmc-banner-preview/travelo-travel/#camel) · [Malaysia splash](https://naseem8065-sketch.github.io/travelo-dmc-banner-preview/travelo-travel/#splash)

Scroll down and back up to control the motion. The arrows jump between destinations. Reduced motion uses still images. Navigation and holiday buttons lead to the existing Travelo Travel website.

## Editing this preview

Work inside `travelo-travel/`. The repository root serves a separate DMC preview. The live websites are maintained separately. Keep the preview's noindex and nofollow tag.

- [index.html](index.html) contains the layout, links and asset credits.
- [banner.css](banner.css) controls typography, cropping, gradients and responsive layouts.
- [banner.js](banner.js) maps scrolling to the scenes. Look for `destinations()` for camel ride and splash timing, `sceneFilm()` for video decoding and `render()` for the camera and transitions.
- [assets](assets/) holds the images, font and two silent MP4 clips. Frame offsets and sizes in banner.js correspond to these exact MP4s. Update that data if replacing the clips.

To test a copy, run `python3 -m http.server 8000 --bind 127.0.0.1` inside this folder and open [localhost](http://127.0.0.1:8000/). No build step is needed.

The current review covers only the camel ride and the water slide. Keep the other scenes and transitions intact. The clips are illustrative stock footage. The camel footage is listed as Dubai by its contributor. The location of the slide is unverified. Confirm location and publication rights before using any preview media in production.
