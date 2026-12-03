// ─────────────────────────────────────────────────────────────
//  ART GALLERY
//  Files live in /public/assets/artwork as WebP:
//    <slug>.webp      full size (long side 1600px) for the viewer
//    <slug>-sm.webp   720px thumbnail for the grid
//  Dates are set in the dates map at the bottom of this file.
//  Add medium and a description for each piece when you have them.
// ─────────────────────────────────────────────────────────────

export const artCategories = [
  'Illustrations',
  'Portraits',
  'Character Design',
  'Comics',
  'Flyers',
  'Experimental',
] as const

export type ArtCategory = (typeof artCategories)[number]

export interface Artwork {
  id: string
  title: string
  category: ArtCategory
  /** Extra filters this piece should also appear under. */
  alsoIn?: ArtCategory[]
  src: string
  thumb?: string
  width: number
  height: number
  year?: string
  medium?: string
  description: string
  placeholder?: boolean
}

export const inCategory = (a: Artwork, c: ArtCategory) => a.category === c || !!a.alsoIn?.includes(c)

const note = 'Add a short description of this piece in src/content/art.ts.'

const catalogue: Artwork[] = [
  { id: 'my-mom-is-a-legend-cover', title: 'My Mom Is A Legend — Vol. 1 cover', category: 'Comics', src: 'assets/artwork/my-mom-is-a-legend-cover.webp', thumb: 'assets/artwork/my-mom-is-a-legend-cover-sm.webp', width: 1131, height: 1600, description: note },
  { id: 'chrono-character-sheet', title: 'Chronelius (Chrono) — character sheet', category: 'Character Design', src: 'assets/artwork/chrono-character-sheet.webp', thumb: 'assets/artwork/chrono-character-sheet-sm.webp', width: 1254, height: 1254, description: note },
  { id: 'flame-and-blade', title: 'Soul King', category: 'Illustrations', src: 'assets/artwork/flame-and-blade.webp', thumb: 'assets/artwork/flame-and-blade-sm.webp', width: 1011, height: 1600, description: note },
  { id: 'oros-character-sheet', title: 'Oros — the fallen Sun God (Flamebound)', category: 'Character Design', src: 'assets/artwork/oros-character-sheet.webp', thumb: 'assets/artwork/oros-character-sheet.webp', width: 1152, height: 1536, description: 'Character sheet for Oros, the fallen Sun God of Flamebound: once radiant and angel-like, imprisoned by jealous gods and twisted by centuries of isolation, decay and dark flame. A floating green-yellow flame — his flame-heart — hovers above his head.' },
  { id: 'mercy', title: 'Mercy', category: 'Portraits', src: 'assets/artwork/mercy.webp', thumb: 'assets/artwork/mercy-sm.webp', width: 1131, height: 1600, description: note },
  { id: 'haven-character-sheet', title: 'Madz — HAVEN character sheet', category: 'Character Design', src: 'assets/artwork/haven-character-sheet.webp', thumb: 'assets/artwork/haven-character-sheet-sm.webp', width: 1312, height: 1199, description: note },
  { id: 'comic-page-night-office', title: 'HAVEN #1: Sure Odds — the bet', category: 'Comics', src: 'assets/artwork/comic-page-night-office.webp', thumb: 'assets/artwork/comic-page-night-office-sm.webp', width: 1054, height: 1600, description: note },
  { id: 'grin-in-the-clouds', title: 'Grin in the clouds', category: 'Portraits', src: 'assets/artwork/grin-in-the-clouds.webp', thumb: 'assets/artwork/grin-in-the-clouds-sm.webp', width: 1131, height: 1600, description: note },
  { id: 'rooftop-creature', title: 'Rooftop creature', category: 'Illustrations', src: 'assets/artwork/rooftop-creature.webp', thumb: 'assets/artwork/rooftop-creature-sm.webp', width: 688, height: 1552, description: note },
  { id: 'hooded-crew', title: 'JPI 444', category: 'Character Design', src: 'assets/artwork/hooded-crew.webp', thumb: 'assets/artwork/hooded-crew-sm.webp', width: 1254, height: 1254, description: note },
  { id: 'portrait-in-blue', title: 'Portrait in blue', category: 'Portraits', src: 'assets/artwork/portrait-in-blue.webp', thumb: 'assets/artwork/portrait-in-blue-sm.webp', width: 1600, height: 1600, description: note },
  { id: 'burning-gaze', title: 'Soul Flame', category: 'Illustrations', alsoIn: ['Character Design'], src: 'assets/artwork/burning-gaze.webp', thumb: 'assets/artwork/burning-gaze-sm.webp', width: 1550, height: 1600, description: note },
  { id: 'my-mom-is-a-legend-pages', title: 'My Mom Is A Legend — pages in progress', category: 'Comics', src: 'assets/artwork/my-mom-is-a-legend-pages.webp', thumb: 'assets/artwork/my-mom-is-a-legend-pages-sm.webp', width: 1524, height: 1297, description: note },
  { id: 'portrait-in-gold', title: 'Portrait in gold', category: 'Portraits', src: 'assets/artwork/portrait-in-gold.webp', thumb: 'assets/artwork/portrait-in-gold-sm.webp', width: 1080, height: 1080, description: note },
  { id: 'watch-hand', title: 'Ben 10 — fan art', category: 'Character Design', src: 'assets/artwork/watch-hand.webp', thumb: 'assets/artwork/watch-hand-sm.webp', width: 1112, height: 1600, description: note },
  { id: 'sailor-and-chicks', title: 'Sailor and chicks', category: 'Illustrations', src: 'assets/artwork/sailor-and-chicks.webp', thumb: 'assets/artwork/sailor-and-chicks-sm.webp', width: 1600, height: 1600, description: note },
  { id: 'comic-page-in-progress', title: 'HAVEN #1: Sure Odds — page in progress', category: 'Comics', src: 'assets/artwork/comic-page-in-progress.webp', thumb: 'assets/artwork/comic-page-in-progress-sm.webp', width: 1053, height: 1600, description: note },
  { id: 'power-study', title: 'Son Goku — fan art', category: 'Illustrations', src: 'assets/artwork/power-study.webp', thumb: 'assets/artwork/power-study-sm.webp', width: 1600, height: 1600, description: note },
  { id: 'full-body-pose', title: 'Full-body pose in progress', category: 'Character Design', src: 'assets/artwork/full-body-pose.webp', thumb: 'assets/artwork/full-body-pose-sm.webp', width: 1156, height: 1550, description: note },
  { id: 'pencil-layout', title: 'Pencil page layout', category: 'Comics', src: 'assets/artwork/pencil-layout.webp', thumb: 'assets/artwork/pencil-layout-sm.webp', width: 1034, height: 1600, description: note },
  { id: 'flyer-revival-encounter', title: 'Revival Encounter — event flyer', category: 'Flyers', src: 'assets/artwork/flyer-revival-encounter.jpg', thumb: 'assets/artwork/flyer-revival-encounter-sm.jpg', width: 1131, height: 1600, description: note },
  { id: 'flyer-obey', title: 'OBEY — event flyer', category: 'Flyers', src: 'assets/artwork/flyer-obey.jpg', thumb: 'assets/artwork/flyer-obey-sm.jpg', width: 1600, height: 1600, description: note },
  { id: 'line-art-grin', title: 'Line art — grin', category: 'Experimental', src: 'assets/artwork/line-art-grin.webp', thumb: 'assets/artwork/line-art-grin-sm.webp', width: 1600, height: 1131, description: note },
  { id: 'sketch-studies', title: 'Sketch studies', category: 'Experimental', src: 'assets/artwork/sketch-studies.webp', thumb: 'assets/artwork/sketch-studies-sm.webp', width: 1112, height: 1600, description: note },
  { id: 'line-art-smirk', title: 'Line art — smirk', category: 'Experimental', src: 'assets/artwork/line-art-smirk.webp', thumb: 'assets/artwork/line-art-smirk-sm.webp', width: 1131, height: 1600, description: note },
]

/** When each piece was made (shown as "Date" in the viewer). */
const dates: Record<string, string> = {
  'mercy': 'July 2026',
  'rooftop-creature': 'July 2026',
  'portrait-in-blue': 'July 2026',
  'power-study': 'July 2026',
  'line-art-smirk': 'July 2026',
  'flame-and-blade': 'August 2026',
  'burning-gaze': 'August 2026',
  'line-art-grin': 'August 2026',
  'grin-in-the-clouds': 'August 2026',
  'watch-hand': 'August 2026',
  'chrono-character-sheet': 'September 2026',
  'haven-character-sheet': 'September 2026',
  'portrait-in-gold': 'September 2026',
  'full-body-pose': 'September 2026',
  'my-mom-is-a-legend-cover': 'October 2026',
  'my-mom-is-a-legend-pages': 'October 2026',
  'comic-page-night-office': 'October 2026',
  'pencil-layout': 'October 2026',
  'flyer-obey': 'August 2026',
  'flyer-revival-encounter': 'August 2026',
  'hooded-crew': 'November 2026',
  'sailor-and-chicks': 'November 2026',
  'comic-page-in-progress': 'November 2026',
  'sketch-studies': 'November 2026',
  'oros-character-sheet': '7 December 2025',
}

/** Tool used and a short description of each piece. */
const details: Record<string, { medium: string; description: string }> = {
  'my-mom-is-a-legend-cover': { medium: 'Procreate', description: 'Cover for Vol. 1 of my comedy comic series. A mother in an orange dress and red headscarf towers over the frame holding a glowing wooden spoon, while her son grins nervously below.' },
  'chrono-character-sheet': { medium: 'Procreate', description: 'Character sheet for Chronelius (Chrono), the time traveller: a full-body pose, close-ups and front and back turnarounds in his white tech outfit with yellow straps and the hourglass insignia.' },
  'oros-character-sheet': { medium: 'Sketchbook', description: 'Character sheet for Oros, the fallen Sun God of Flamebound: a horned, skeletal figure with a wide toothy grin and green-yellow eyes, shown as a portrait, side profile and full body, with his flame-heart floating above his head.' },
  'flame-and-blade': { medium: 'Procreate', description: 'Soul Flame and King seen from behind against the dark: one with a head of fire, the other with a giant sword across his back, their scarred backs lit by the flames.' },
  'mercy': { medium: 'Procreate', description: 'A full-body portrait of Mercy, standing on one leg and smiling in a brown top, beige cargo skirt and sandals, set against a hand-drawn maze pattern.' },
  'haven-character-sheet': { medium: 'Procreate', description: 'Character sheet for Madz, the lead of HAVEN: head views, expressions, full-body turnarounds, a low-angle shot and silhouettes, with notes on his personality.' },
  'comic-page-night-office': { medium: 'Procreate', description: 'A finished page from HAVEN #1, Sure Odds: Madz watches his football bet end 0–0 in his hostel room at night and collapses back in his chair. Black and white with halftone shading.' },
  'grin-in-the-clouds': { medium: 'Procreate', description: 'An upside-down character with a huge afro and a wide grin, falling through a blue sky with clouds rushing past.' },
  'rooftop-creature': { medium: 'Procreate, over a photograph', description: 'A red, many-eyed cartoon monster drawn into a real street photograph, crouching on top of a red-brick building above a diner.' },
  'hooded-crew': { medium: 'Procreate', description: 'Four poses of one character in a green zip-up jacket and wide black trousers — hiding behind his collar, crouching and wearing a metal mask — with the words “Nov has come” and “444”.' },
  'portrait-in-blue': { medium: 'Procreate', description: 'A portrait titled “Not Your Gurl Faye”: a young woman with long braids and a black headwrap, in a yellow top, against a blue panel of hand-drawn book and study doodles.' },
  'burning-gaze': { medium: 'Procreate', description: 'Soul Flame up close: a head engulfed in orange-and-yellow fire, blank white eyes and a quiet, burning stare.' },
  'my-mom-is-a-legend-pages': { medium: 'Procreate', description: 'A page in progress from My Mom Is A Legend: mother and son face off in orange and brown, a slipper raised, with the speech bubbles still sketched in.' },
  'portrait-in-gold': { medium: 'Procreate', description: 'A portrait on bright orange: a young man resting his face on his hand, a silver ring on his finger, beside glossy orange bubble lettering.' },
  'watch-hand': { medium: 'Procreate', description: 'Fan art of Ben 10: a grinning teen with spiky brown hair, a pale green shirt and baggy red cargo trousers, showing off a detailed alien watch glowing green on his wrist.' },
  'sailor-and-chicks': { medium: 'Procreate', description: 'A girl with flowing white hair, green eyes and a blue sailor-style outfit with red bows, surrounded by three cheerful little yellow creatures and sparkles.' },
  'comic-page-in-progress': { medium: 'Procreate', description: 'A page in progress from HAVEN #1, Sure Odds, set at a cybercafe: Madz and a frustrated co-worker trade looks, and a phone shows missed calls from Nasir.' },
  'power-study': { medium: 'Procreate', description: 'Fan art of Son Goku: a muscular, shirtless figure with black-and-gold hair in torn orange trousers, holding a small glowing orb, with the pencil sketch still visible around him.' },
  'full-body-pose': { medium: 'Procreate', description: 'A dramatic low-angle full-body pose: a young man with an afro and moustache in a navy-and-gold polo, wide grey trousers and chunky black shoes.' },
  'pencil-layout': { medium: 'Procreate', description: 'A rough pencil layout for a comic page: a grinning character punches through a swirling portal, ending on a figure standing over the aftermath — “splat”.' },
  'line-art-grin': { medium: 'Procreate', description: 'Clean line art for the falling, grinning character, inked over the red pencil sketch.' },
  'sketch-studies': { medium: 'Procreate', description: 'Red-pencil expression studies of a curly-haired character: shocked, wide-eyed and mid-sentence.' },
  'flyer-obey': { medium: 'Procreate and Canva', description: 'Event flyer for a Christian Students Fellowship International meeting. A huge stacked “OBEY” headline and a red Ephesians 6:1 quote sit against a dark, grainy close-up of a lamb, with the date, time and venue in a slanted info strip.' },
  'flyer-revival-encounter': { medium: 'Procreate and Canva', description: 'Event flyer for a Christian Students Fellowship International revival service. Bold “REVIVAL” and “ENCOUNTER” lettering in warm gold and cream frames the guest minister, over a glowing amber background with icons for the date, time and venue.' },
  'line-art-smirk': { medium: 'Procreate', description: 'The finished line art of the falling, grinning character before colour.' },
}

export const artworks: Artwork[] = catalogue.map((a) => ({
  ...a,
  year: a.year ?? dates[a.id],
  medium: a.medium ?? details[a.id]?.medium,
  description: details[a.id]?.description ?? a.description,
}))