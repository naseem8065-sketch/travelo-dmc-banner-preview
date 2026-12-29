# Homepage integration checklist

Use this list when the banner moves from this preview into the live Travelo Travel homepage. Nothing here has been done on the live site. Stop for approval before each production step.

## 1. Isolation

- [ ] Copy the `<div class="track tt-banner">…</div>` block, `banner.css`, `banner.js` and the `assets/` the banner uses. Rename the files (for example `tt-banner.css`, `tt-banner.js`) if the theme already has files with these names.
- [ ] Keep every CSS rule under `.tt-banner`. Check the theme does not style `.tt-banner h2`, `.tt-banner a` or `canvas` in ways that leak in.
- [ ] Drop the preview-only `<style>body{margin:0;background:#0a202c}</style>` if the theme already sets the page margin and background.
- [ ] `banner.js` runs in one closure and finds only elements inside `.tt-banner`. Load it with `defer` once. It exposes no globals on the live domain (the `window.__banner` test hook only exists on localhost).
- [ ] The banner header (logo, navigation, Get a quote) duplicates the theme header. Either keep the theme header and remove the banner's `<header>`, or hide the theme header over the banner. Do not ship two headers.
- [ ] The track is 685svh tall on laptops and 605svh on phones. Content after the banner starts after the track ends. Check sticky theme headers, cookie bars and chat widgets do not cover the banner controls.

## 2. SEO and GEO

- [ ] Remove `<meta name="robots" content="noindex,nofollow">`. It belongs only to the preview.
- [ ] Keep the live homepage `<title>`, meta description, canonical, Open Graph tags, JSON-LD and sitemap entries as they are. Do not take the preview `<title>`.
- [ ] Keep one H1 on the page. The banner's H1 is "International Holiday Packages from Sri Lanka". If the live homepage already has an H1, change the banner kicker to a `<p>` or remove the old one, so only one remains.
- [ ] The destination name is one `<h2>` that the script updates. Make sure the theme's heading order still reads sensibly (H1, then H2s).
- [ ] All destination links are plain `<a href>` links in the HTML and crawlable. Keep their URLs unchanged.
- [ ] The scenery images have empty `alt` because they are decorative; the text carries the meaning. Keep the location label text in the HTML.

## 3. Accessibility

- [ ] Keyboard: Tab reaches the navigation, the booking button, previous and next, and the scene links, with a visible focus ring.
- [ ] Arrow keys move the banner only while it fills the screen and never while typing in a form field. Re-check with the live search and enquiry forms.
- [ ] `prefers-reduced-motion`: the banner shows still photos, no clips download, no zoom.
- [ ] Text contrast over the brightest frames (Agra mist, Dubai sunset, safari sand) stays readable.

## 4. Tracking

- [ ] Keep Google Tag Manager, analytics, conversion tags, the WhatsApp button and enquiry integrations untouched.
- [ ] If tracking clicks on the banner booking buttons is wanted, add GTM triggers on `.tt-banner a` rather than editing the banner code.
- [ ] Test that the booking buttons still fire the existing outbound or page-view events.

## 5. Performance

- [ ] Preload only the first image (`agra.webp`) and the Karla font. Lab result in this review (Chrome, localhost, no throttling): LCP 0.31–0.32 s, CLS 0, about 2.5 MB first load including the Agra film. The five films total about 13 MB; each later film downloads only when the visitor nears it.
- [ ] Serve `assets/` with long cache headers and HTTP compression for CSS and JS.
- [ ] The hosting must support HTTP range or full downloads of the MP4s; the banner fetches each clip whole when the visitor nears that scene.
- [ ] Measure LCP, CLS and INP on the live homepage after integration (PageSpeed Insights lab plus Search Console field data after 28 days). Targets: LCP under 2.5 s, CLS under 0.1, INP under 200 ms.

## 6. Media clearance before launch

- [ ] All five films are Pexels footage (credits in README.md and the HTML comment). No Sunway or other third-party photos are used any more.
- [ ] Keep the safari clip labelled as illustrative footage: it was not filmed in Dubai. Replace it if licensed Dubai dune footage is found.
- [ ] After any clip change, run `tools/build_films.py` so the frame data in banner.js matches the new MP4s.

## 7. Regression checks

- [ ] Homepage sections below the banner, footer, search, package and destination pages look and work as before.
- [ ] Test Chrome, Safari (iPhone), Firefox and Edge, at 1920, 1440, 1366, 1024, 768, 430, 390, 375, 360 and 320 px wide.
- [ ] No console errors, no sideways scroll on phones.

## 8. Rollback

- [ ] Before the change, take a full backup of the homepage template and theme files.
- [ ] Add the banner behind one include or template block so removing that block restores the old homepage.
- [ ] Clear the site and CDN cache after both the release and any rollback.
