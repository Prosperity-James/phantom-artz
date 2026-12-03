# PHANTOM ARTZ — Portfolio

*Where creativity comes to life.*

React 19 · TypeScript · Vite · Tailwind CSS v4 · Motion · Lucide. Self-hosted fonts (Syne, Manrope, Instrument Serif). The design brief is in `BRIEF.md`.

## Run it

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build → dist/
npm run preview   # serve the build
```

## Deploy (Vercel)

Import the repo in Vercel. Framework preset: **Vite**. Build command `npm run build`, output `dist`. No server needed.

## Replace content — you never need to touch components

| What | File | Assets folder |
|---|---|---|
| Name, tagline, email, Instagram, portrait | `src/content/site.ts` | `public/assets/images` |
| Gallery (titles, categories, year, medium, description) | `src/content/art.ts` | `public/assets/artwork` |
| Music tracks + album | `src/content/music.ts` | `public/assets/music` |
| Web projects | `src/content/projects.ts` | `public/assets/projects` |
| HAVEN / CHRONO | `src/content/stories.ts` | `public/assets/images`, `public/assets/artwork` |

### Still to do
- [x] **Email and phone** — email is in `src/content/site.ts`. The phone number is private: set `VITE_PHONE_DISPLAY` and `VITE_PHONE_TEL` in `.env.local` (git-ignored) or in your host's environment variables; leave them unset to hide the phone row.
- **Unreleased songs** (`public/assets/music/*.m4a`) are git-ignored. Copy them in locally to hear them in the Music Room.
- [ ] **Artwork titles** — the 22 pieces have *working titles*. Rename them and add year, medium and a description.
- [x] **Music** — three released tracks stream from YouTube (`youtubeId` in `music.ts`). To use your own files instead, drop MP3s in `public/assets/music` and set `src` on the track; only local files drive the live visualiser. The `placeholder-*.mp3` test tones are no longer used and can be deleted.
- [x] **Code projects** — StudyMate AI is in `src/content/projects.ts` with screenshots and links. Add more projects the same way; empty links show "coming soon" rather than a dead link.
- [x] **Stories** — Chronelius and HAVEN (with Issue #1 and Madz) are written up in `src/content/stories.ts`.
- [ ] **Contact form** — see below.

### Adding artwork
Export each piece as WebP: `<slug>.webp` (long side ~1600px) and `<slug>-sm.webp` (~720px). Then add an entry to `art.ts` with its real `width`/`height`.

### Contact form
With no endpoint set, the form validates, then opens the visitor's email app with the message pre-filled (and says so). To send directly, create a free form at Formspree or Web3Forms and set:

```
VITE_FORM_ENDPOINT=https://formspree.io/f/xxxxxxx
```
in `.env` locally, or in Vercel → Settings → Environment Variables. The form POSTs JSON: `name, email, type, message`.

## Design system
- **Colours** (`src/index.css`): forest `#263A2E`, forest-deep `#17241C`, earth `#79543A`, copper `#B66A45`, cream `#F1EBDD`, plus text-safe copper tints: `copper-light #D9926C` (on green) and `copper-ink #94512F` (on cream). Never put `#B66A45` text on green: it fails contrast.
- **Motif — the Phantom Arch:** arch mask + copper moon + thin rotating orbit (`src/components/Shapes.tsx`).
- **Logo — the PA stamp:** `public/assets/icons/logo-mask.png` is a transparent mask, tinted by CSS (`.logo-mark` in `src/index.css`), so it takes any theme colour. `.stamp-texture` repeats it faintly as the footer texture. `icon-48/180/512.png` are the browser and phone icons.
- **Motion tokens:** `src/lib/motion.ts`. Reduced motion is respected throughout (`MotionConfig reducedMotion="user"` + CSS media query).

## Structure
```
src/
  content/      ← all editable copy and media references
  components/   Button, Nav, Intro, Lightbox, Reveal, Shapes, ScrollProgress
  sections/     Hero, Art, Sound, Code, Stories, About, Contact
  hooks/        active section, focus trap, scroll lock, pointer
  lib/motion.ts motion tokens
public/assets/{images,artwork,music,projects,characters,icons}
```
