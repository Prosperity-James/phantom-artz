// ─────────────────────────────────────────────────────────────
//  VIDEO — THE SCREENING ROOM
//  Add a video by adding an entry to `videos` below. While the list
//  is empty the section shows a "coming soon" screen instead.
//
//  Three ways to host a video:
//   • kind 'file'    — an MP4 in /public/assets/videos (src: 'assets/videos/name.mp4').
//                      Add a poster image (a still frame) so the page loads fast.
//   • kind 'youtube' — youtubeId is the part after watch?v= in the link.
//   • kind 'social'  — a TikTok or Instagram post: url + poster; opens in a new tab.
// ─────────────────────────────────────────────────────────────

export type VideoKind = 'file' | 'youtube' | 'social'

export interface VideoItem {
  id: string
  title: string
  kind: VideoKind
  /** e.g. 'Motion graphics', 'Short film', 'Music video', 'Reel' */
  category: string
  description: string
  /** 'landscape' (16:9), 'portrait' (9:16, TikTok/Reels) or 'square' */
  shape: 'landscape' | 'portrait' | 'square'
  src?: string
  youtubeId?: string
  url?: string
  /** Platform name shown on the button for 'social' videos, e.g. 'TikTok' */
  platform?: string
  poster?: string
  date?: string
  /** Tools used, e.g. 'CapCut, Procreate' */
  tools?: string
  /** id of an artwork in art.ts this video is about (adds a link both ways) */
  relatedArt?: string
  /** The artist featured, for music videos */
  artist?: string
  /** Where to listen, shown as buttons right under the video */
  listen?: { platform: string; url: string }[]
}

export const videos: VideoItem[] = [
  {
    id: 'twisted-field',
    title: 'YOU',
    artist: 'Dylan Eni',
    listen: [{ platform: 'Spotify', url: 'https://open.spotify.com/track/7hYEQQ7kyYDlE4mPXU6g6j' }],
    kind: 'file',
    category: 'Music video',
    shape: 'portrait',
    src: 'assets/videos/twisted-field.mp4',
    poster: 'assets/videos/twisted-field-poster.jpg',
    date: 'November 2026',
    description:
      'Music video for “YOU” by Dylan Eni, released under his Twisted brand. Shot at golden hour in an open field of tall grass: a lone figure in a blue hoodie under a deep blue sky, with the lyrics appearing on screen line by line.',
  },
  {
    id: 'twisted-pool',
    title: 'YOUR LOVE',
    artist: 'Dylan Eni',
    listen: [{ platform: 'Spotify', url: 'https://open.spotify.com/track/0taUWXmsKzRv9B0nAAHk7D' }],
    kind: 'file',
    category: 'Music video',
    shape: 'landscape',
    src: 'assets/videos/twisted-pool.mp4',
    poster: 'assets/videos/twisted-pool-poster.jpg',
    date: 'September 2026',
    description:
      'Music video for “YOUR LOVE” by Dylan Eni, released under his Twisted brand. Shot in a pool lounge strung with vines and warm caged bulbs: a figure in a green striped shirt, cue in hand, performs straight to camera between shots at the table.',
  },
  {
    id: 'rooftop-creature-edit',
    title: 'Rooftop creature — the making of',
    kind: 'file',
    category: 'Art process edit',
    shape: 'portrait',
    src: 'assets/videos/rooftop-creature-edit.mp4',
    poster: 'assets/videos/rooftop-creature-edit-poster.jpg',
    tools: 'Procreate',
    relatedArt: 'rooftop-creature',
    description:
      'A process edit of my rooftop monster piece: from loose sketch lines over a street photo to the finished red, many-eyed creature gripping the building, cut together with funny captions and meme moments.',
  },
]
