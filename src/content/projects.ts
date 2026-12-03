// ─────────────────────────────────────────────────────────────
//  CODE — THE DIGITAL LAB
//  Leave liveUrl / sourceUrl empty until they exist; the buttons
//  render as "coming soon" instead of linking nowhere.
//  Screenshots live in /public/assets/projects.
// ─────────────────────────────────────────────────────────────

export interface Project {
  id: string
  title: string
  summary: string
  role: string
  stack: string[]
  image: string
  /** Short bullet points shown under the summary */
  features?: string[]
  /** Extra screenshots shown in a strip under the project */
  gallery?: { src: string; caption: string }[]
  liveUrl?: string
  sourceUrl?: string
  placeholder?: boolean
}

export const projects: Project[] = [
  {
    id: 'studymate-ai',
    title: 'StudyMate AI',
    summary:
      'An AI-powered, web-based study assistant. Paste or upload your study material and it turns it into summaries, explanations, multiple-choice quizzes, slide decks and audio narration — all from one workspace.',
    role: 'Diploma project · Full-stack development',
    stack: ['Python', 'FastAPI', 'MySQL', 'SQLAlchemy', 'Jinja2', 'JavaScript', 'DeepSeek API', 'ElevenLabs API'],
    image: 'assets/projects/studymate-landing.jpg',
    features: [
      'Summaries, and explanations at three depth levels',
      'Five-question multiple-choice quizzes and slide decks from your notes',
      'Natural voice narration with a floating pause and stop bar',
      'Saved sessions you can reopen, plus an open Q&A chat',
      'Secure accounts with JWT sessions and hashed passwords',
    ],
    gallery: [
      { src: 'assets/projects/studymate-dashboard.jpg', caption: 'Dashboard' },
      { src: 'assets/projects/studymate-summarizer.jpg', caption: 'Summarizer' },
      { src: 'assets/projects/studymate-quiz.jpg', caption: 'Quiz generator' },
      { src: 'assets/projects/studymate-audio.jpg', caption: 'Audio study' },
    ],
    liveUrl: 'http://studymate.name.ng',
    sourceUrl: 'https://github.com/Prosperity-James/studymate-ai',
  },
  // The four apps below are built from /projects/<name> (one folder up from this
  // site) and published into /public/projects/<name>, so they ship with the portfolio.
  {
    id: 'art-vault',
    title: 'Art Vault',
    summary:
      'An interactive digital art gallery with an editorial, magazine-style layout. It shows my own 23 pieces, each dated, organised into categories you can filter, search and sort.',
    role: 'Design & frontend · Digital art gallery',
    stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Motion', 'Lucide'],
    image: 'assets/projects/art-vault-cover.jpg',
    features: [
      'Staggered gallery with category filters, search and five sort orders',
      'Full-screen viewer with keyboard, swipe and a thumbnail strip',
      'A "Collected" list of favourites that is remembered between visits',
      'Every view and filter has its own shareable link',
    ],
    gallery: [
      { src: 'assets/projects/art-vault-gallery.jpg', caption: 'Gallery' },
      { src: 'assets/projects/art-vault-viewer.jpg', caption: 'Full-screen viewer' },
      { src: 'assets/projects/art-vault-artist.jpg', caption: 'Artist page' },
    ],
    liveUrl: 'projects/art-vault/index.html',
    sourceUrl: 'https://github.com/Prosperity-James/art-vault',
  },
  {
    id: 'dayflow',
    title: 'Dayflow',
    summary:
      'A productivity dashboard for planning a day and tracking progress, with a working Pomodoro timer. Everything is saved in the browser, so it picks up where you left off.',
    role: 'Design & frontend · Productivity dashboard',
    stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Motion', 'Web Audio API', 'Local storage'],
    image: 'assets/projects/dayflow-cover.jpg',
    features: [
      'Add, edit, complete, reorder and delete tasks, with undo',
      'High, medium and low priorities you can filter and sort by',
      'A progress graphic that fills as the day gets done',
      'Pomodoro timer with focus and break modes that survives a page reload',
      'Dark and light themes, and a 7-day streak chart',
    ],
    gallery: [
      { src: 'assets/projects/dayflow-light-theme.jpg', caption: 'Light theme' },
      { src: 'assets/projects/dayflow-focus-timer.jpg', caption: 'Focus timer' },
      { src: 'assets/projects/dayflow-insights.jpg', caption: 'Insights' },
    ],
    liveUrl: 'projects/dayflow/index.html',
    sourceUrl: 'https://github.com/Prosperity-James/dayflow',
  },
  {
    id: 'sonora',
    title: 'Sonora',
    summary:
      'A music discovery app with a fictional catalogue of 22 tracks. Every preview is composed and rendered in your browser the moment you press play, so there is no copyrighted music in it.',
    role: 'Design & frontend · Music discovery app',
    stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Motion', 'Web Audio API', 'Local storage'],
    image: 'assets/projects/sonora-cover.jpg',
    features: [
      'Search across tracks, artists, playlists, moods and genres',
      'Featured playlists, trending tracks and artist pages',
      'A player that keeps playing across pages, with seek, volume, shuffle, repeat and a queue',
      'A live frequency ring and a seek bar drawn from each track’s own waveform',
      'Liked tracks and recently played, remembered between visits',
    ],
    gallery: [
      { src: 'assets/projects/sonora-playlist.jpg', caption: 'Playlist' },
      { src: 'assets/projects/sonora-search.jpg', caption: 'Search' },
      { src: 'assets/projects/sonora-library.jpg', caption: 'Library' },
    ],
    liveUrl: 'projects/sonora/index.html',
    sourceUrl: 'https://github.com/Prosperity-James/sonora',
  },
  {
    id: 'lorekeep',
    title: 'Lorekeep',
    summary:
      'A cinematic archive of my original universes — Chronelius, HAVEN and Flamebound — presented as classified dossiers. Anything I have not written yet stays sealed rather than made up.',
    role: 'Design & frontend · Fictional universe archive',
    stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Motion', 'Lucide'],
    image: 'assets/projects/lorekeep-cover.jpg',
    features: [
      'Eleven character files with search and filters by universe, role and ability class',
      'Individual dossier pages with previous and next',
      'Universe pages, an abilities index and the HAVEN #1 story entry',
      'Redaction bars, stamps and a "fields released" meter counted from the data',
    ],
    gallery: [
      { src: 'assets/projects/lorekeep-characters.jpg', caption: 'Character files' },
      { src: 'assets/projects/lorekeep-character-detail.jpg', caption: 'Dossier' },
      { src: 'assets/projects/lorekeep-universe.jpg', caption: 'Universe' },
      { src: 'assets/projects/lorekeep-story.jpg', caption: 'Issue #1' },
    ],
    liveUrl: 'projects/lorekeep/index.html',
    sourceUrl: 'https://github.com/Prosperity-James/lorekeep',
  },
]
