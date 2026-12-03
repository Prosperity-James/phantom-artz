// ─────────────────────────────────────────────────────────────
//  STORIES — THE ARCHIVE
//  The writing here is the creator's own project brief.
//  Edit the text freely; the layout adapts to however much there is.
// ─────────────────────────────────────────────────────────────

export interface StoryFeature {
  /** Small label above the card title, e.g. "Issue #1" */
  label: string
  title: string
  subtitle?: string
  body: string[]
  facts?: string[]
}

export interface StoryCredit {
  /** e.g. "Story by" */
  role: string
  name: string
  /** Transparent mask image (white on transparent); tinted to the theme */
  logo?: { src: string; width: number; height: number }
  links: { platform: string; handle: string; url: string }[]
}

export interface StoryIP {
  id: string
  title: string
  /** A collaborator credited on this story */
  credit?: StoryCredit
  /** Optional title artwork (transparent WebP) shown instead of typed title */
  logo?: string
  alias?: string
  kind: string
  logline: string
  cover: string
  /** Paragraphs shown under the logline */
  overview: string[]
  /** Short facts shown as a row */
  notes: { label: string; text: string }[]
  /** Bullet lists, e.g. design elements, characters, themes */
  lists: { label: string; items: string[] }[]
  /** Larger cards: an issue, a lead character… */
  features?: StoryFeature[]
  direction?: string
  gallery: { src: string; alt: string }[]
}

export const stories: StoryIP[] = [
  {
    id: 'chrono',
    title: 'CHRONELIUS',
    alias: 'CHRONO',
    kind: 'Original character design',
    logline:
      'An original time-travelling character built around the intersection of futuristic technology, youthful personality and distinctive visual design.',
    cover: 'assets/images/chrono-cover.webp',
    overview: [
      'A Black male character with a nerdy-but-cool presence, Chrono combines contemporary streetwear with futuristic elements. His signature appearance features oversized white futuristic clothing, baggy trousers, yellow detailing and a distinctive collection of four to five thick, block-like curly dreadlocks.',
      'His chest carries an hourglass insignia, representing his association with time, while his wrist-mounted time device serves as a defining technological element of his design.',
      "Chrono's visual identity is intentionally playful without losing its futuristic character. His proportions, expressive silhouette and exaggerated perspective give him the appearance of a character belonging to a fully developed animated universe.",
    ],
    notes: [
      { label: 'Project type', text: 'Original character design' },
      { label: 'Category', text: 'Character development / animation concept' },
      { label: 'Name', text: 'Chronelius, commonly known as Chrono' },
    ],
    lists: [
      {
        label: 'Signature design elements',
        items: [
          'Four to five thick, block-like curly dreadlocks',
          'White futuristic streetwear',
          'Baggy trousers with yellow accents',
          'Hourglass chest insignia',
          'Wrist-mounted time-travelling device',
          'Distinctive nerdy-but-cool visual personality',
        ],
      },
    ],
    direction:
      'Chrono is designed as an original character with strong visual recognition potential, suitable for animation, comics, character merchandise and an expandable fictional universe.',
    gallery: [
      { src: 'assets/artwork/chrono-character-sheet.webp', alt: 'Chronelius (Chrono) character sheet: full-body pose, close-up, front and back turnaround' },
    ],
  },
  {
    id: 'haven',
    title: 'HAVEN',
    credit: {
      role: 'Story by',
      name: 'Altered Archives',
      logo: { src: 'assets/images/altered-archives-mask.png', width: 469, height: 400 },
      links: [
        { platform: 'TikTok', handle: '@altered.archives1', url: 'https://www.tiktok.com/@altered.archives1' },
        { platform: 'X', handle: '@alteredarchivez', url: 'https://x.com/alteredarchivez' },
      ],
    },
    kind: 'Original IP · The Social Reality universe',
    logline:
      'An original science-fiction comic universe exploring the increasingly blurred boundaries between digital life and physical reality.',
    logo: 'assets/images/haven-logo.webp',
    cover: 'assets/images/haven-cover.webp',
    overview: [
      'At its centre is a mysterious technology company developing an immersive Social Reality experience that promises something beyond conventional social media. Through experimental virtual and augmented reality technology, users can enter environments where digital experiences become extraordinarily convincing.',
      'But beneath the promise of technological advancement lies a more unsettling question: what happens when the boundary between reality and simulation begins to disappear?',
    ],
    notes: [
      { label: 'Project type', text: 'Original intellectual property' },
      { label: 'Category', text: 'Comic / science fiction / psychological thriller' },
      { label: 'First issue', text: '#1 — Sure Odds. Alternative title: The Social Media Reality' },
    ],
    lists: [
      {
        label: 'Key characters',
        items: ['Madz (Amadi Eze)', 'Remi', 'Jola', "Elijah Benson — HAVEN's CEO", 'Maryam', 'Nasir'],
      },
      {
        label: 'Core themes',
        items: [
          'Technology and human experience',
          'Digital identity and social reality',
          'Financial vulnerability and opportunity',
          'The consequences of technological experimentation',
          'The increasingly complicated relationship between virtual and physical worlds',
        ],
      },
    ],
    features: [
      {
        label: 'Issue #1',
        title: 'Sure Odds',
        body: [
          'The story follows Madz after a football betting loss leaves him financially frustrated. An unexpected recruitment opportunity introduces him to HAVEN’s experimental Social Reality programme.',
          'At HAVEN’s Maitama facility, he encounters a new technological environment, its personnel and a testing process that takes an unexpected turn.',
          'What begins as an opportunity to earn money becomes an encounter with something considerably more complicated.',
        ],
      },
      {
        label: 'Lead character',
        title: 'Madz',
        subtitle: 'Amadi Eze',
        body: [
          'A third-year Software Engineering student living in the NISTEC male hostel, Madz is a young university student navigating the familiar pressures of student life, money and unexpected opportunities.',
          'After placing a ₦200,000 football bet with the possibility of winning ₦500,000, the match ends without a goal at full time. Through Remi and Jola, he encounters an opportunity to take part in experimental testing at HAVEN’s Maitama facility: ₦200,000 per session, and a non-disclosure agreement.',
          'Madz is the audience’s entry point into the world of HAVEN — the bridge between the familiar world outside and the unfamiliar reality being developed within it.',
        ],
        facts: [
          'Third-year Software Engineering student',
          'NISTEC male hostel resident',
          'Central participant in HAVEN’s first experimental testing sequence',
          'Primary audience entry point into the Social Reality concept',
        ],
      },
    ],
    direction:
      'HAVEN is conceived as an expandable comic property with room for character development, technological world-building, suspense and larger interconnected narratives. It is not simply a story about futuristic technology. It is about the people who encounter it and what happens when its promises become difficult to separate from its consequences.',
    gallery: [
      { src: 'assets/artwork/haven-character-sheet.webp', alt: 'Madz character sheet for HAVEN: head views, expressions, full-body views and silhouettes' },
      { src: 'assets/artwork/comic-page-night-office.webp', alt: 'HAVEN #1, Sure Odds: Madz in his hostel room at night as his football bet ends 0–0' },
      { src: 'assets/artwork/comic-page-in-progress.webp', alt: 'HAVEN #1, Sure Odds: a page in progress set at a cybercafe' },
    ],
  },
  {
    id: 'flamebound',
    title: 'FLAMEBOUND',
    kind: 'Original story · Fantasy adventure',
    logline: 'Three brothers. Three flames. One encounter that changes everything.',
    cover: 'assets/artwork/burning-gaze.webp',
    overview: [
      'Flamebound follows three brothers — Max Anderson, Matt Anderson and Mark Anderson — who attend the same school.',
      'During a school field trip to the Museum of Natural History, the brothers encounter a mysterious statue of Oros, the sun god Horus. Curious about the statue, they approach and touch it. This awakens an extraordinary power: the flame of the sun god enters their bodies, granting each brother a different flame.',
      'The three brothers are now bound to powers far beyond their ordinary lives. Their encounter with the statue marks the beginning of their journey as Flamebound.',
    ],
    notes: [
      { label: 'Project type', text: 'Original story' },
      { label: 'Genre', text: 'Fantasy adventure' },
      { label: 'The spark', text: 'A school field trip to the Museum of Natural History' },
    ],
    direction:
      'Core concept for Oros: a fallen Sun God, once admired for his beauty and radiance, imprisoned by jealous gods and transformed by centuries of isolation and dark flame into a terrifying, corrupted being.',
    lists: [
      {
        label: 'The three flames',
        items: ['Max Anderson — Soul Flame', 'Matt Anderson — Earth Flame', 'Mark Anderson — Hell Flame'],
      },
      {
        label: 'Oros: what he looks like now',
        items: [
          'Tall, extremely thin, skeletal body and a long, narrow neck',
          'Large curved horns and pale pinkish-purple skin',
          'Unsettling eyes with bright green-yellow irises',
          'An unnaturally wide mouth full of sharp teeth',
          'Dark, elongated limbs, claw-like fingers and spiked protrusions',
          'A floating green-yellow flame — his flame-heart — above his head',
        ],
      },
    ],
    features: [
      {
        label: 'The fallen Sun God',
        title: 'Oros',
        body: [
          'Oros was the Sun God, a once-beautiful and radiant divine being whose beauty made the other gods jealous. His downfall was not caused by evil, but by their envy.',
          'Driven by jealousy, the gods trapped him beneath the earth inside a statue. Centuries passed. Eventually humans excavated the statue and carried it to a museum, unknowingly bringing the imprisoned god into the modern world.',
          'Centuries of isolation, decay and dark flame corrupted him. Once angel-like, he is now monstrous and demon-like — majestic and disturbing at once, blending divine imagery with monstrous anatomy.',
        ],
        facts: [
          'Original form: beautiful, radiant and angel-like',
          'Current form: monstrous, corrupted and demon-like',
          'Cause: centuries imprisoned beneath the earth',
        ],
      },
      {
        label: 'Core essence',
        title: 'The flame-heart',
        body: [
          'A floating green-yellow flame hovers above his head. It is bright, soft and fluid, almost like animate divine energy, and casts green highlights across his upper body.',
          'It is not decoration. It is his core essence — his literal flame-heart, and the last visible trace of the divine being he once was.',
          'His corrupted voice haunts Mark Anderson and gradually twists his mind. Oros is not just an ancient being whose statue was found: his presence still reaches into the living world through Mark.',
        ],
        facts: [
          'He was not originally a monster. His imprisonment made him one.',
          'He stands for the corruption of beauty and the cost of divine jealousy.',
        ],
      },
    ],
    gallery: [
      {
        src: 'assets/artwork/oros-character-sheet.webp',
        alt: 'Oros character sheet: a horned, skeletal figure with a wide toothy grin and a floating green-yellow flame above his head, shown as a portrait, a side profile and full body',
      },
      { src: 'assets/artwork/burning-gaze.webp', alt: 'Soul Flame: a figure with a head of fire and blank white eyes' },
      { src: 'assets/artwork/flame-and-blade.webp', alt: 'Soul King: Soul Flame and King seen from behind, one with a flaming head and one carrying a giant sword' },
    ],
  },
]
