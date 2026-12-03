# PHANTOM ARTZ — Portfolio Website Brief (v2)

> Improved version of the original brief. Same vision; fewer open questions. Everything a designer or AI builder needs to produce the same site twice is written down here.

---

## 0. What changed from v1 (and why)

| v1 said | v2 says | Why |
|---|---|---|
| "Use these exact colours" | Exact colours **plus contrast rules** and two text-safe copper tints | Copper on forest green is only 2.97:1 — it fails WCAG even for large text. Copper text needs its own tints. |
| "Create a recognisable motif" | The motif is **defined**: the *Phantom Arch* | An undefined motif becomes random shapes. |
| No fonts named | Three named typefaces with roles | Typography is half the identity. |
| "Framer Motion, CSS, SVG, maybe GSAP" + "smooth scrolling" | **Motion only** + native scroll. No scroll-jacking library. | Fewer dependencies, no fight between libraries, scroll stays native on mobile. |
| Animation adjectives | **Motion tokens** (durations, easings, stagger) and an intro time cap | "Smooth and crisp" is not testable; 0.7s ease-out-expo is. |
| "Placeholders" | All content lives in **typed data files**; placeholders are **labelled as placeholders** on screen | Easy to replace, and never misrepresents work. |
| "Contact form must not be fake" | Form posts to **Formspree/Web3Forms via an env variable**; if none is set, it opens a pre-filled email instead and says so | Works on day one, honest about how. |
| "Music player must work" | `<audio>` + Web Audio `AnalyserNode`, **same-origin files only**, static waveform fallback | Cross-origin audio silently kills visualisers. |
| "Good performance" | **Budgets** (LCP, JS size, image formats) | Measurable. |
| Quality checklist | **Acceptance criteria** per section | Defines "done". |

---

## 1. Role and outcome

Act as creative director, motion designer and senior frontend developer. Design **and build** a complete, deployable portfolio for **PHANTOM ARTZ** — one multidisciplinary creative working across art & illustration, portraiture & character design, music, frontend development, and original comics/IP.

The site should feel like an independent creative studio: editorial, earthy, experimental — never a template.

**Deliverable:** a Vite + React + TypeScript project that builds with zero errors, deploys to Vercel as a static site, and has every section working with replaceable placeholder content.

---

## 2. Brand

- **Name:** PHANTOM ARTZ (wordmark: PHANTOM)
- **Tagline:** Where creativity comes to life.
- **Hero line:** One mind. Multiple expressions. Endless possibilities.
- **Intro:** I'm Phantom — an artist, musician, storyteller and developer exploring the intersection of creativity and technology.
- **Instagram:** @phantom__artz1 → https://instagram.com/phantom__artz1
- **Email:** placeholder, set in one config file

### 2.1 Colour tokens

| Token | Hex | Use |
|---|---|---|
| `forest` | #263A2E | Primary background |
| `forest-deep` | #17241C | Deep sections, music room, footer |
| `earth` | #79543A | Secondary surfaces, depth |
| `copper` | #B66A45 | Signature accent — **shapes, lines, fills, large display only** |
| `copper-light` | #D9926C | Copper-coloured **text on green** (4.8:1) |
| `copper-ink` | #94512F | Copper-coloured **text on cream** (5.1:1) |
| `cream` | #F1EBDD | Body text on dark; light section backgrounds |

**Contrast rules (non-negotiable):**
- Body text: cream on forest (10.2:1) or forest on cream.
- Never put `#B66A45` text on forest green (2.97:1 — fails).
- No gold, no neon, no multi-stop gradients. A single soft radial glow of copper at ≤20% opacity is allowed.

### 2.2 Typography

| Role | Typeface | Notes |
|---|---|---|
| Display | **Syne** 700–800 | PHANTOM wordmark, section titles; tight tracking; sizes up to `clamp(4rem, 18vw, 18rem)` |
| Editorial accent | **Instrument Serif** italic | One or two words per heading, pull quotes |
| Body / UI | **Manrope** 400–600 | 16–18px body, 1.6 line height, max 65ch |

Section numbers (`01`, `02`…) and small labels in Manrope, uppercase, wide tracking.

### 2.3 The signature motif — *the Phantom Arch*

One shape system, reused everywhere:

1. **The Arch** — a tall rounded-top shape (a doorway/portal). Used as the image mask for the portrait, artwork thumbnails on hover and story covers.
2. **The Copper Moon** — a solid copper circle that sits partly behind or beside an arch, cropped by section edges.
3. **The Orbit** — a thin cream or copper ellipse outline that rotates slowly around the moon.

Supporting shapes (used sparingly, each with a compositional reason): organic blobs that morph, rotated outline squares, wavy section separators, floating dots, a paper-grain overlay across the whole site.

Rule: every section contains the motif at least once, in a different arrangement. Shapes may overlap section edges but must never cover text or cause horizontal scroll (`overflow-x: clip` on sections).

---

## 3. Motion system

Library: **Motion** (`motion/react`) for component animation; CSS keyframes for ambient loops (rotations, breathing, morphs); SVG `pathLength` for line drawing. **No GSAP, no Lenis** unless a specific effect cannot be done otherwise.

### Tokens

| Token | Value |
|---|---|
| `ease-out` | `cubic-bezier(0.16, 1, 0.3, 1)` (expo-out) |
| `ease-in-out` | `cubic-bezier(0.65, 0, 0.35, 1)` |
| Micro (hover, focus) | 0.2–0.3s |
| Reveal (text, images) | 0.7–0.9s |
| Section/shape wipes | 1.0–1.2s |
| Stagger | 0.04s per character, 0.08s per word, 0.1s per card |
| Ambient loops | 20–60s rotations; 6–10s breathing |

### Choreography
- **Intro (≤1.8s total, once per session, skippable):** PHANTOM letters rise in a mask → copper moon sweeps across → thin progress line → intro panel wipes up as an arch → hero text staggers in → nav slides down.
- **Text:** mask-reveal headings (lines slide up from behind a clip), character stagger for the wordmark only, animated copper underline on links.
- **Scroll:** sections reveal once at 20% visibility; parallax ≤ 80px; a copper scroll-progress bar at the top.
- **Pointer:** hero shapes drift ≤ 20px toward the cursor (desktop, fine pointers only).
- **Reduced motion:** `prefers-reduced-motion: reduce` disables the intro, parallax, morphs and loops; content simply fades in.
- Animate only `transform` and `opacity`. Target 60fps on a mid-range laptop and phone.

---

## 4. Sections and acceptance criteria

### 01 · Home — "PHANTOM."
Forest-green, oversized wordmark, portrait in an arch mask with the copper moon behind it, hero line, intro, tagline, "Explore the work" button, scroll cue.
- Uses the **supplied portrait unaltered** (crop only; no AI edits to the face).
- Portrait served as responsive WebP/AVIF with `srcset`; it is the LCP element and is preloaded.
- On mobile the wordmark sits above the portrait; nothing overlaps the face.

### 02 · Art — The Gallery
Exhibition-style masonry. Filters: All / Illustrations / Portraits / Character Design / Comics / Experimental.
- Filtering animates with layout transitions.
- Clicking opens a full-screen viewer: title, category, year, medium, description; prev/next, keyboard (← → Esc), swipe on touch, focus trapped, scroll locked.
- Placeholders are generated artwork-style SVG plates clearly labelled **"Placeholder — replace in `src/content/art.ts`"**.

### 03 · Sound — The Music Room
Deep-green room with a vinyl/arch hybrid as album art.
- Track list, play/pause, previous/next, seek bar, time, volume, mute.
- Live frequency bars via Web Audio `AnalyserNode` when audio is playing; idle animated waveform when not.
- Audio files live in `public/assets/music/` (same origin). If a file is missing, the track shows "Audio file not added yet" instead of failing silently.
- No invented releases: track titles are placeholders labelled as such.

### 04 · Code — The Digital Lab
Editorial case-study rows, not a dashboard: large browser-frame preview, number, title, summary, role, stack chips, Live and Source links.
- Links that are not set yet render as disabled with "Link coming soon" — no `#` links.

### 05 · Stories — The Archive
Cinematic, dark. Two IPs:
- **HAVEN** — a science-fiction comic and social reality universe.
- **CHRONELIUS (CHRONO)** — an original time-travelling character.
Each gets: cover (arch-framed), logline, world/character notes, a concept-art strip of placeholders.
- Only the facts above are stated; everything else is marked as space for the creator to write.

### 06 · About — The Creator
Editorial split: portrait (second crop), statement, six disciplines (Art, Music, Technology, Storytelling, Experimentation, Creative problem-solving) as a list with copper index numbers.
- No invented qualifications, clients, awards or years.

### 07 · Contact — Collaborate
Huge "Let's make something." heading, email, Instagram, form (name, email, project type, message).
- Client-side validation with inline, accessible error messages.
- If `VITE_FORM_ENDPOINT` is set → POST (Formspree/Web3Forms compatible) with real success/error states.
- If not set → the submit button reads "Send via email" and opens a pre-filled `mailto:`. The UI never claims a message was sent when it wasn't.

### Navigation
- Desktop: fixed bar, PHANTOM logo left, ART / SOUND / CODE / STORIES / ABOUT centre, Contact button right; sliding copper indicator follows the active section.
- Mobile: full-screen menu revealed by an expanding copper circle; large staggered links; Esc and close button; focus trapped; body scroll locked.
- Skip-to-content link. All links scroll to real anchors.

---

## 5. Technical spec

- **Stack:** React 19, TypeScript, Vite, Tailwind CSS v4, Motion, Lucide icons. Nothing else unless justified.
- **Content model:** all copy and media references in `src/content/*.ts` (typed). Changing content never requires editing components.
- **Assets:** `public/assets/{images,artwork,music,projects,characters,icons}`.
- **SEO:** title, description, Open Graph + Twitter card (portrait-based OG image), `JSON-LD Person`, semantic landmarks, one `h1`.
- **Accessibility:** WCAG 2.2 AA; visible focus rings (copper-light outline); all controls keyboard-operable; alt text on every image; ARIA labels on icon buttons and the player.
- **Budgets:** LCP < 2.5s on 4G; JS < 180KB gzipped; images WebP/AVIF; no layout shift from fonts (`font-display: swap` + size-adjusted fallbacks).
- **Responsive:** recomposed (not shrunk) layouts at 360, 768, 1024, 1440, 1920px. No horizontal scroll at any width.
- **Custom cursor:** none. A small copper dot that follows hover targets is allowed only on fine pointers and must never hide the system cursor.
- **Deployment:** Vercel static build (`npm run build` → `dist`).

---

## 6. What the creator supplies (asset checklist)

- [x] Professional portrait
- [ ] 8–20 artworks (title, category, year, medium, short description)
- [ ] 3–8 audio tracks (MP3/OGG, same filename as in `music.ts`) + cover art
- [ ] Web projects (name, summary, role, stack, live URL, repo URL, screenshot 1600×1000)
- [ ] HAVEN and CHRONO covers, character sheets, concept art, loglines
- [ ] About statement in your own words
- [ ] Contact email, and optionally a Formspree/Web3Forms endpoint

---

## 7. Definition of done

- `npm run build` passes with no TypeScript errors; no console errors in the browser.
- Every nav link, button, filter, viewer control and player control tested on desktop and a 390px phone.
- Reduced-motion mode verified.
- Lighthouse: Performance ≥ 90, Accessibility ≥ 95, SEO ≥ 95 (desktop).
- No placeholder pretends to be real work; every placeholder says where to replace it.
