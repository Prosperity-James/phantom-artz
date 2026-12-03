// ─────────────────────────────────────────────────────────────
//  MUSIC ROOM
//  A track plays one of two ways:
//   • youtubeId — streams through YouTube's embedded player.
//   • src       — your own file in /public/assets/music (MP3 / OGG / WAV).
//                 Only these drive the live frequency visualiser, and
//                 they must be on the same domain as the site.
// ─────────────────────────────────────────────────────────────

export interface Track {
  id: string
  title: string
  /** Shown under the title: artist credit and year. */
  note: string
  /** YouTube video id (the part after watch?v=). */
  youtubeId?: string
  /** Local audio file, e.g. 'assets/music/my-song.mp3'. */
  src?: string
  /** Square cover art. Shown in full on the record sleeve while the track is selected. */
  cover?: string
  placeholder?: boolean
}

export const album = {
  title: 'Singles',
  subtitle: 'Released tracks stream from YouTube. Unreleased tracks play here as 30-second previews.',
  cover: '', // optional: 'assets/music/cover.jpg' — leave empty to use the generated vinyl
}

export const tracks: Track[] = [
  { id: 't1', title: 'Too High To Care', note: 'Phantom · 2023', youtubeId: '9dAAJnvECIA' },
  { id: 't2', title: 'Need You Back', note: 'Octave feat. Phantom · 2026', youtubeId: '_N-0kYUUYJc' },
  { id: 't3', title: 'Flow', note: 'Octave feat. Phantom · 2022', youtubeId: 'Ys_cCtPrBWI' },
  { id: 't4', title: 'Just Like That', note: 'Phantom · Unreleased · 30-second preview', src: 'assets/music/just-like-that-preview.m4a', cover: 'assets/music/just-like-that-cover.jpg' },
  { id: 't5', title: 'Levels To This', note: 'Phantom · Unreleased · 30-second preview', src: 'assets/music/levels-to-this-preview.m4a', cover: 'assets/music/levels-to-this-cover.jpg' },
]
