# Cinematic Portfolio

A premium, cinematic Next.js portfolio: a talking-head video hero followed
by About → Work → Skills → Certificates → Contact, all tied together with
a fixed nav bar, a Three.js particle atmosphere in the hero, and GSAP
scroll animations throughout.

## ⚠️ Important: this build was scaffolded without npm install access

This project was generated in a sandboxed environment with **no internet
access**, so dependencies could not be installed and the build could not be
run or visually verified end-to-end. The code has been manually reviewed for
syntax correctness (brace/paren/tag balance, import paths, hook usage,
matching section IDs between the nav and each section) across every file,
but you should run it locally and fix anything that surfaces — most likely
small things like spacing or scroll-trigger timing, not structural issues.

To get it running:

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Quick edit guide — where to put your real content

Everything you'd want to personalize lives in **`app/page.js`**, in a block
of plain JS objects/arrays near the top of the file:

| What | Variable / prop in `app/page.js` |
|---|---|
| Name / tagline / subtitle (hero) | `<VideoIntro firstName=... lastName=... tagline=... subtitle=... />` |
| Projects | `projects` array |
| About bio + stats + portrait | `aboutBio`, `aboutStats` arrays, `portraitSrc` prop |
| Skills | `skillTools` array (icons) and `skillGroups` array (bars) |
| Certificates (text + images) | `certificates` array (each entry has an `image` field) |
| Email / social links | `contactLinks` array, `email` prop on `<Contact />` |
| Nav bar name | `<NavBar name="..." />` |

Every section component just renders whatever data you pass it — you should
never need to touch the `.js` component files themselves just to change
text, names, or numbers.

## Video & poster assets

This project ships with your uploaded assets already wired in:

- `public/videos/hero.mp4` — your talking-head video, **re-encoded** (see
  note below), now 1280×720, H.264/AAC, exactly 10s, ~1.5MB
- `public/posters/hero-poster.jpg` — generated from your uploaded avatar
  image, resized and compressed to ~196KB for fast first-paint. Also reused
  as the default portrait image in the About section.

**Note on the re-encode:** the original uploaded file's audio track ran very
slightly longer than its video track (a common export artifact), which can
contribute to choppy loop points in some players. The file was re-encoded
with a forced constant frame rate and the audio trimmed to match the video
exactly. This is good practice for a looping background video in general,
but it was **not** the cause of the "video stops when you scroll" issue —
that turned out to be the browser auto-pausing the video once the sticky
hero gets visually covered by the next section while scrolling (see the
"Scroll-pause fix" note under VideoIntro below for the actual fix). If you
replace this file with a new video later, re-encoding it the same way is
still good practice:
```bash
ffmpeg -i your-video.mp4 -t <duration> -c:v libx264 -pix_fmt yuv420p \
  -c:a aac -ar 48000 -ac 2 -b:a 128k -movflags +faststart \
  -vsync cfr -r 24 -shortest output.mp4
```

The same video file is used for both the sharp foreground layer and the
blurred ambient background layer in the hero (the background is just
CSS-blurred via `filter: blur(38px)`, not a second encode).

`firstName`/`lastName` in `app/page.js` are currently set to `"Prince"` /
`"—"` — "Prince" is what's printed on the lanyard visible in your uploaded
avatar image; the last name is left as a placeholder since it isn't visible
anywhere in the source material. Update both directly in `app/page.js`
(and update `<NavBar name="..." />` to match if you change it).

## Project structure

```
app/
  layout.js              Root layout, fonts, metadata
  globals.css             CSS variables, reset, base theme
  page.js                 Home page — all section content + composition lives here
  page.module.css

components/
  NavBar/
    NavBar.js              Fixed glassmorphism nav, smooth-scrolls to each section
    NavBar.module.css
    index.js
  VideoIntro/
    VideoIntro.js          Hero: video layers, overlays, controls, GSAP entrance
    VideoIntro.module.css
    index.js
  CinematicLayer/
    CinematicLayer.js          Three.js particle/bokeh atmosphere + mouse parallax
    CinematicLayer.module.css
    index.js
  WorkShowcase/
    WorkShowcase.js            Project grid: alternating image/description rows
    WorkShowcase.module.css
    index.js
  About/
    About.js                   Portrait + bio paragraphs + stat row
    About.module.css
    index.js
  Skills/
    Skills.js                  Grouped skills with animated proficiency bars
    Skills.module.css
    index.js
  Certificates/
    Certificates.js            Framed credential card grid
    Certificates.module.css
    index.js
  Contact/
    Contact.js                  Closing CTA: email, socials, footer
    Contact.module.css
    index.js

public/
  videos/hero.mp4            Your talking-head video
  posters/hero-poster.jpg    Poster frame for the hero video (also used as About portrait)
  projects/                  Placeholder project thumbnails (project-01/02/03.jpg)
  certificates/              Placeholder certificate images (cert-01/02/03.jpg)
```

## How each section works

### NavBar
- Fixed to the top of the viewport (`position: fixed`, `z-index: 50`),
  hidden until the user scrolls past ~60% of the hero's height, so it never
  competes with the hero's own entrance animation.
- Links scroll-spy via `IntersectionObserver` to highlight whichever section
  is currently in view.
- Every link calls `scrollIntoView({ behavior: "smooth" })` against a fixed
  list of section IDs — `about`, `work`, `skills`, `certificates`, `contact`
  — defined in the `LINKS` constant at the top of `NavBar.js`, in the same
  order as the page itself. These match the `id` set on each section's
  outer `<section>` tag; if you rename a section's `id`, update `LINKS` to
  match.
- On screens under 480px the brand name hides to keep links from wrapping;
  no hamburger/drawer menu — the link list is short enough to stay inline at
  a smaller font size instead.

### VideoIntro (hero)
- Two `<video>` elements from the same source: a sharp foreground layer and
  a `filter: blur()`'d, scaled-up background layer for ambient depth.
- Cinematic gradient + vignette overlays for text readability.
- Play/pause toggles both video elements; mute/unmute only affects the
  foreground element's audio.
- "Tap for sound" badge auto-hides after 4.5s.
- GSAP entrance timeline staggers in the tagline, name, subtitle, controls,
  and scroll indicator on page load.
- The scroll indicator at the bottom scrolls to whatever section ID is
  passed via `nextSectionId` (defaults to `"about"`, since About is the
  first section after the hero in the current page order).
- **Scroll-pause fix**: the hero uses `position: sticky`, so as the user
  scrolls down, the next section visually scrolls over and covers it — the
  hero itself never resizes or leaves the DOM, but some browsers (Chrome in
  particular) auto-pause a video that's been visually covered like this as
  a power-saving measure, which made the video look like it "stopped" partway
  through instead of continuing to loop in the background. Two things fix
  this: an `IntersectionObserver` that re-asserts `play()` whenever the hero
  is intersecting the viewport at all, and a 1-second watchdog interval that
  forcibly resumes playback any time the video element reports itself as
  paused while the user hasn't intentionally paused it (`isPlaying` state).
  Both respect an intentional pause via the play/pause button — they only
  override *browser-initiated* pauses, never user ones. There's also an
  `ended` event listener that explicitly restarts playback as a fallback, in
  case a given browser is inconsistent about honoring the native `loop`
  attribute.

### CinematicLayer
- Three.js `Points` scene with a custom additive-blending shader for warm
  glowing bokeh particles, slow sine/cosine drift, and mouse-parallax camera
  movement. Fully disposes its GPU resources on unmount and pauses its
  render loop when the tab isn't visible.

### About *(first section after the hero)*
- A portrait image on one side (defaults to your hero poster image) and a
  short bio + stat row on the other — both columns fade in from opposite
  sides as you scroll to the section, then the stats stagger in afterward.
- Edit `aboutBio` (array of paragraph strings) and `aboutStats` (array of
  `{ id, value, label }`) in `app/page.js`. Pass a different image path via
  the `portraitSrc` prop on `<About />` if you'd rather use a different
  photo than the hero poster.

### WorkShowcase
- Large alternating image/description rows (not a flat card grid) that
  reveal with a GSAP `clipPath` wipe as you scroll to them.
- Its outer section has `id="work"` (renamed from an earlier generic
  `next-section` id once About moved ahead of it in the page order).
- Edit the `projects` array in `app/page.js` to add your real work; drop
  matching screenshots into `public/projects/`.

### Skills
- Two layers. First, a row of recognizable brand-icon tiles — HTML, CSS,
  JavaScript, Python, Java, Photoshop, CapCut, Canva by default — for an
  instant, at-a-glance "what I use" view. Below that, the original grouped
  category cards (Frontend / Programming / Creative Tools) with animated
  proficiency bars, for anyone who scrolls further for more detail.
- **Icons are loaded live from a CDN** (`cdn.simpleicons.org`), not bundled
  as local image files — this keeps the repo small and the logos officially
  correct/up to date. This requires the page to have internet access when a
  visitor loads it (which any deployed site will); no setup needed on your
  end.
- **CapCut has no official logo** in the icon library this section uses (its
  request was closed as "not planned" on the library's own tracker) — its
  tile automatically falls back to a small custom inline SVG glyph instead
  of showing a broken image or an inaccurate logo.
- Edit `skillTools` in `app/page.js` to change the icon row — each entry
  needs `id`, `name`, and `icon` (a full image URL, or `null` to use the
  fallback glyph). Edit `skillGroups` to change the proficiency bars — each
  group needs `id`, `title`, and a `skills` array of `{ name, level }`,
  where `level` is 0–100.
- **To swap an icon for a different brand**: find its slug at
  simpleicons.org, then use
  `https://cdn.simpleicons.org/{slug}/{hexcolor}` as the `icon` URL (the hex
  color is optional — omit it to use the brand's default color).
- **To use your own local icon images instead of the CDN**: drop image
  files into `public/` (e.g. `public/icons/html.svg`) and use that path
  (e.g. `/icons/html.svg`) as the `icon` value instead of a CDN URL — the
  component doesn't care where the URL points.

### Certificates
- A 3-column grid (collapses to 1 column under ~980px) of "framed
  credential" cards. Each card leads with an image of the actual
  certificate — a scan, exported PDF page, or screenshot — inside a
  picture-frame border, with a small badge icon, issue date, title, and
  issuer below it.
- **No image provided?** The card automatically falls back to the original
  plain badge-icon header instead of showing a broken image — so this works
  whether or not you've added real certificate images yet.
- Ships with 3 placeholder images at `public/certificates/cert-01.jpg`,
  `cert-02.jpg`, `cert-03.jpg` (plain labeled gradients) wired into the
  `certificates` array — swap the files (same names) or update the `image`
  path to point elsewhere.
- Edit the `certificates` array in `app/page.js` — each entry needs `id`,
  `title`, `issuer`, `date`, and optional `image` and `href` fields. Leave
  `image` as `""` to use the badge-only fallback; leave `href` as `""` to
  render the card as a plain (non-clickable) div, or set a real
  verification URL to turn the card into a link with a "Verify ↗"
  affordance, a hover lift, and a subtle zoom on the certificate image.

### Contact
- A full-bleed closing section with a warm radial glow behind it, mirroring
  the hero's type treatment: an eyebrow, a large heading, a short line of
  supporting copy, a glass `mailto:` button, a row of social pill links, and
  a footer with an auto-updating copyright year.
- There's no contact form here (forms need a backend) — `mailto:` works
  with zero setup. Swap in a real form later if you add a backend or a
  service like Formspree.
- Edit `contactLinks` (array of `{ id, label, href }`) and the `email` /
  `subtext` props on `<Contact />` in `app/page.js`.

## Customization

- **Particle count**: `particleCount` prop on `<CinematicLayer />` inside
  `VideoIntro.js` (default 130).
- **Colors**: CSS variables in `app/globals.css` (`--color-orange`,
  `--color-orange-soft`, `--color-blue-glow`, etc.) — every section's CSS
  module pulls from these, so changing them here re-themes the whole site
  at once.
- **Fonts**: Bebas Neue (display) + Inter (body), loaded via Google Fonts
  `<link>` tags in `app/layout.js`. Swap the `href` and the `--font-display`
  / `--font-body` variables together if you change them.

## Known limitations / things to verify yourself

- **Not run/tested in a real browser** due to sandbox network restrictions —
  please sanity check spacing, particle performance, and scroll-trigger
  timing across all sections once you can run it locally.
- The three project images and all certificate entries use placeholder
  content — swap them for real screenshots/credentials before treating this
  as a finished site.
- `object-position` on the foreground hero video was tuned against an
  actual extracted frame, but double-check framing on very wide or very
  tall screens.
- Autoplay-with-sound is blocked by all major browsers by default — the
  video starts muted by design, not by bug.
- The Three.js layer uses `mix-blend-mode: screen` on its container — if you
  change the page background away from near-black, revisit that blend mode.
- `NavBar`'s scroll-spy uses `IntersectionObserver` with a `rootMargin` of
  `-45% 0px -45% 0px`, which works well for sections roughly viewport-height
  or taller; if you make a section very short, its nav link may not
  highlight reliably.
- The Skills section's icon row loads logos from `cdn.simpleicons.org` at
  request time — if that CDN is ever unreachable (or blocked by a strict
  corporate/network firewall), those icons just won't load (broken image
  placeholder); everything else on the page is unaffected. Switch to local
  icon files under `public/` if you need the page to work fully offline.
