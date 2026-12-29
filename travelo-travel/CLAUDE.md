# Travelo Travel homepage banner

Act as a senior creative frontend developer, motion designer, UX designer and performance engineer. Finish and refine the interactive homepage banner for Travelo Travel, a Sri Lankan outbound travel company. Implement the improvements, test the result, inspect the visuals and refine them before handing off.

## Project and boundaries

- [GitHub repository](https://github.com/naseem8065-sketch/travelo-dmc-banner-preview) • [Working folder](https://github.com/naseem8065-sketch/travelo-dmc-banner-preview/tree/travelo-travel-edit/travelo-travel)
- Work only on branch `travelo-travel-edit` and only inside `travelo-travel/`.
- [Published preview](https://naseem8065-sketch.github.io/travelo-dmc-banner-preview/travelo-travel/) • [Dubai camel ride](https://naseem8065-sketch.github.io/travelo-dmc-banner-preview/travelo-travel/#camel) • [Malaysia splash](https://naseem8065-sketch.github.io/travelo-dmc-banner-preview/travelo-travel/#splash)
- [Live Travelo Travel website](https://travelotravel.lk/) is for read-only visual reference. Do not submit forms, change live files or deploy to production.
- Leave the repository root, the Travelo DMC preview, both live websites, hosting, DNS, domains, deployment configuration and GitHub Pages settings untouched.
- Do not push to or modify `main`. Do not merge without explicit approval. Keep the preview's `noindex,nofollow` directive.
- Preserve the starting version in Git history. Check the remote, current branch and working tree before editing. Record the starting commit. Preserve uncommitted work and other contributors' changes. Do not force-push.

## 1. Review the baseline

If needed, clone the repository with `git clone --branch travelo-travel-edit https://github.com/naseem8065-sketch/travelo-dmc-banner-preview.git`. In an existing checkout, verify the branch before editing. Work from the `travelo-travel/` directory.

Read [README.md](README.md), [index.html](index.html), [banner.css](banner.css), [banner.js](banner.js) and inspect [assets](assets/). The README describes an earlier review limited to two scenes. This brief covers the full four-scene banner. Prioritise the Dubai and Malaysia action scenes. Preserve successful elements and improve other scenes only where a clear visual or usability benefit warrants it.

Run `python3 -m http.server 8000 --bind 127.0.0.1` inside this folder and open [the local preview](http://127.0.0.1:8000/). Use HTTP so the MP4 requests work. The published preview is a reference and may differ from this branch.

Review the original on desktop and mobile. Capture baseline screenshots and measurements. Understand the scroll timeline, camera, frame decoding and responsive layouts. Identify stalls, artificial-looking movement, poor crops and usability issues. Preserve the existing implementation wherever it works well.

## 2. Creative direction

Create an elegant, immersive journey that makes families want to travel and enquire. Let real scenery and experiences lead. Keep the design clean, warm, cinematic and recognisably Travelo Travel. Avoid generic sliders, decorative clutter, loud type, cartoon graphics, artificial scenery and gimmicky effects.

## 3. Keep the four destinations in order

### Agra, India

Preserve the Taj Mahal opening. Refine camera depth, birds and atmosphere where necessary. Check for distorted landmarks, floating objects, stretching and distracting movement.

### Bali, Indonesia

Keep the Bali concept and temple gate fly-through. Make the journey from Agra through the clouds feel continuous. Preserve credible perspective, lighting and depth. Remove awkward pauses, visible seams and abrupt cuts.

### Dubai, UAE

Keep the skyline and Burj Khalifa introduction leading into a sunset camel ride. **Do not bring back the roller coaster or its sound.** Keep camels and riders visible above the text on narrow phones. Favour genuine footage of travellers riding across golden dunes with natural shadows and movement. Replace the current footage only if a better, appropriately licensed option is available.

### Malaysia

Keep the Sunway Lagoon family adventure concept. Show the descent down a water slide, the arrival in the pool and the splash as one joyful, easy-to-follow action. Keep faces, reactions and water visible above the copy on phones. End with a clear booking action.

Use authentic, appropriately licensed photography and video. Document sources, licences, attribution and any outstanding location checks. The current camel clip is identified as Dubai by its contributor. The water slide clip's location is unverified. Keep illustrative footage clearly identified and avoid claiming it was filmed at a specific attraction without verification.

## 4. Scroll and motion

- Keep native page scrolling. Scrolling down moves the journey forward and scrolling up reverses it smoothly. Avoid scroll hijacking, freezing, sudden jumps and long empty stretches.
- Keep camera movement and transitions continuous. Test rapid changes of direction, stopping midway, scrolling back to the beginning and resuming after switching tabs.
- Use frame-rate-independent easing, efficient rendering and `requestAnimationFrame` where appropriate. Aim for 60 fps on capable devices and graceful fallbacks on slower hardware.
- Preserve trackpad, mouse wheel, keyboard and touch input, destination controls, previous and next buttons, return to start and existing scene links.
- Keep the journey finite so visitors can scroll into the rest of the homepage when integrated.

## 5. Mobile experience

Give portrait layouts their own framing. Review every landmark, rider, person and splash individually. Avoid excessive zoom, clipping, obscured action and horizontal overflow. Account for Safari browser controls, safe areas and changing viewport heights. Keep navigation and booking buttons comfortably tappable. Check orientation changes and rapid scrolling. Keep mobile transitions as smooth and engaging as desktop.

## 6. Typography and branding

Preserve the Travelo Travel logo, colours, brand identity, existing links and booking destinations. Use softer, well-proportioned type, elegant destination headings, minimal supporting copy and clear alignment. Ensure readable contrast without overly darkening the scenery. Keep calls to action prominent, consistent and accessible.

## 7. Performance and accessibility

- Prioritise the opening scene and its hero image. Compress assets without visible quality loss. Load later scenes progressively, avoiding unnecessary transfers on mobile data.
- Inspect `destinations()` for scene timing, `sceneFilm()` for decoding and `render()` for camera movement. Optimise buffering, decoding, main-thread work and memory. Release unused frames and prevent layout shifts.
- The embedded frame sizes, offsets, codec settings and frame rates in `banner.js` match the current MP4s. Regenerate the corresponding metadata when replacing a clip or implement a reliable alternative. Verify forward and reverse playback and fallback paths after any media change.
- Preserve reliable still images for reduced motion and unavailable video. Test the native fallback when WebCodecs is unavailable. Respect `prefers-reduced-motion`. Avoid autoplay audio, unnecessary frameworks and heavy dependencies.
- Maintain keyboard access, visible focus, meaningful labels and accessible content. Check Safari, Chrome, Firefox and Edge where available.
- Target LCP below 2.5 seconds, CLS below 0.1 and INP below 200 ms. Report actual measurements, test conditions and any unavailable metrics. Distinguish lab observations from field results. Do not claim unmeasured performance gains.

## 8. Protect SEO, GEO and existing functionality

Prepare a self-contained banner for a future homepage-only integration. Scope CSS and JavaScript to the banner to prevent collisions with the surrounding site. Keep meaningful content crawlable and accessible in HTML. Avoid hiding important content or relying on canvas alone for text.

Preserve the live H1 and heading hierarchy, titles, descriptions, canonicals, schema and JSON-LD, Open Graph tags, crawlable copy, search and AI discoverability, internal links, package and destination URLs, image accessibility, navigation, footer and other sections. Preserve analytics, conversion tracking, Google Tag Manager, WhatsApp, enquiry integrations, robots configuration and sitemap. Keep the preview's noindex directive out of any future production integration.

## 9. Test and review

Test at least these viewport sizes where tooling permits.

| Layout | Viewports in pixels |
| --- | --- |
| Desktop | 1920×1080, 1440×900, 1366×768 |
| Tablet | 768×1024, 1024×768 |
| Mobile | 430×932, 390×844, 375×667, 360×800, 320×568 |

Check first load, throttled networks, slow and fast scrolling, reverse scrolling, touch, keyboard, navigation, direct links, video loading, fallback stills, text readability, button targets, orientation changes, reduced motion, memory and console errors. Check booking URLs without making bookings or sending enquiries. Compare before-and-after screenshots at matching scroll positions. Use browser automation where available and report which browsers and physical devices were actually tested.

## 10. Deliver for review

1. Inspect the complete diff against the starting commit. Ensure every change is inside `travelo-travel/` and relevant to the banner.
2. Commit the tested changes and push only to `origin/travelo-travel-edit`. Report the commit SHA and link to the updated folder.
3. Provide a separate desktop and mobile review URL if an authorised branch preview is available. Verify that it serves the new commit. The existing GitHub Pages link does not automatically reflect this branch.
4. If no separate preview deployment is available, provide a downloadable working copy with local launch instructions and explain what is needed for a separate preview. Leave Pages settings and `main` untouched.
5. Deliver before-and-after screenshots, a concise change summary, test results, performance measurements, remaining issues, media checks and recommendations.
6. Prepare a future production integration checklist covering banner isolation, SEO and GEO, accessibility, tracking, performance, regression checks and rollback. Stop at review and wait for explicit approval before any production work.
