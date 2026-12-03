// ─────────────────────────────────────────────────────────────
//  Site-wide settings. Edit these values; components read from here.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: 'PHANTOM ARTZ',
  wordmark: 'PHANTOM',
  tagline: 'Where creativity comes to life.',
  heroLine: 'One mind. Multiple expressions. Endless possibilities.',
  intro:
    "I'm Phantom — an artist, musician, storyteller and developer exploring the intersection of creativity and technology.",
  // Shown in the About section.
  tools:
    'I draw and paint digitally in Procreate and Sketchbook, and design flyers in Procreate and Canva. On the code side I write Python, JavaScript and TypeScript, along with HTML, CSS and SQL, working in Visual Studio Code with Git for version control and Postman for testing APIs.',
  toolkit: [
    { label: 'Art & design', items: ['Procreate', 'Sketchbook', 'Canva'] },
    { label: 'Languages', items: ['Python', 'JavaScript', 'TypeScript', 'HTML', 'CSS', 'SQL'] },
    { label: 'Frameworks', items: ['React', 'FastAPI', 'Tailwind CSS', 'Vite'] },
    { label: 'Editor & tools', items: ['Visual Studio Code', 'Git', 'Postman'] },
  ],
  education:
    'I studied Computer Software Engineering at Lincoln University College, where my diploma project was StudyMate AI — an AI-powered study assistant I designed, built and deployed.',
  email: 'phantomartz1ne@gmail.com',
  // The phone number is kept out of the code (and out of GitHub). It comes from
  // .env.local locally, or from Vercel → Settings → Environment Variables:
  //   VITE_PHONE_DISPLAY="0800 000 0000"   VITE_PHONE_TEL="+2348000000000"
  // Leave them unset to hide the phone row.
  phone: {
    display: (import.meta.env.VITE_PHONE_DISPLAY as string | undefined) ?? '',
    tel: (import.meta.env.VITE_PHONE_TEL as string | undefined) ?? '', // international format, for tap-to-call
  },
  instagram: {
    handle: '@phantom__artz1',
    url: 'https://instagram.com/phantom__artz1',
  },
  tiktok: {
    handle: '@phan_tomartz',
    url: 'https://www.tiktok.com/@phan_tomartz',
  },
  portrait: {
    alt: 'Portrait of Phantom in a black t-shirt against a forest-green wall',
    // Served from /public/assets/images
    srcSet: [
      { src: 'assets/images/portrait-480.webp', width: 480 },
      { src: 'assets/images/portrait-800.webp', width: 800 },
      { src: 'assets/images/portrait-1117.webp', width: 1117 },
    ],
    fallback: 'assets/images/portrait.jpg',
    width: 1117,
    height: 1408,
  },
  /**
   * Optional form endpoint (Formspree, Web3Forms, Getform…).
   * Set VITE_FORM_ENDPOINT in a .env file or in Vercel → Project → Environment Variables.
   * When empty, the contact form opens a pre-filled email instead.
   */
  formEndpoint: (import.meta.env.VITE_FORM_ENDPOINT as string | undefined) ?? '',
} as const

export const navItems = [
  { id: 'art', label: 'Art' },
  { id: 'sound', label: 'Sound' },
  { id: 'video', label: 'Video' },
  { id: 'code', label: 'Code' },
  { id: 'stories', label: 'Stories' },
  { id: 'about', label: 'About' },
] as const
