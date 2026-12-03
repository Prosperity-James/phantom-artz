import { AnimatePresence, motion } from 'motion/react'
import { ExternalLink, Film, Music2, Play } from 'lucide-react'
import { useEffect, useState } from 'react'
import { InstagramIcon } from '../components/InstagramIcon'
import { FadeIn, RevealText, SectionLabel } from '../components/Reveal'
import { Orbit } from '../components/Shapes'
import { TikTokIcon } from '../components/TikTokIcon'
import { site } from '../content/site'
import { videos, type VideoItem } from '../content/videos'
import { ease } from '../lib/motion'

const YT = 'https://www.youtube-nocookie.com'

const shapeClass: Record<VideoItem['shape'], string> = {
  landscape: 'aspect-video w-full',
  portrait: 'aspect-[9/16] h-[min(78vh,46rem)] max-w-full',
  square: 'aspect-square h-[min(72vh,40rem)] max-w-full',
}

export function Video() {
  const [current, setCurrent] = useState(0)
  const has = videos.length > 0
  const v = videos[current]

  // Other sections (e.g. an artwork in the gallery) can ask to show a video:
  // window.dispatchEvent(new CustomEvent('show-video', { detail: 'video-id' }))
  useEffect(() => {
    const onShow = (e: Event) => {
      const i = videos.findIndex((x) => x.id === (e as CustomEvent<string>).detail)
      if (i < 0) return
      setCurrent(i)
      requestAnimationFrame(() => document.getElementById('video-screen')?.scrollIntoView({ behavior: 'smooth', block: 'center' }))
    }
    window.addEventListener('show-video', onShow)
    return () => window.removeEventListener('show-video', onShow)
  }, [])

  return (
    <section id="video" className="relative overflow-x-clip bg-[#0E1511] text-cream" aria-labelledby="video-title">
      {/* Film-strip edges */}
      <div aria-hidden="true" className="film-edge absolute inset-x-0 top-0 h-5 opacity-60" />
      <div aria-hidden="true" className="film-edge absolute inset-x-0 bottom-0 h-5 opacity-60" />
      <div aria-hidden="true" className="stamp-xl -left-16 top-40 h-[28rem] -rotate-12 text-cream" style={{ ['--stamp-opacity' as string]: 0.035 }} />
      <Orbit className="pointer-events-none absolute -right-40 top-24 h-[30rem] w-[30rem]" opacity={0.14} />

      <div className="container-x relative py-24 sm:py-32">
        <SectionLabel index="03" label="Video — The Screening Room" />
        <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-end">
          <RevealText
            id="video-title"
            className="display text-[clamp(3rem,9.5vw,9rem)] lg:col-span-8"
            parts={['Frames', { text: 'in', serif: true, copper: true }, 'motion.']}
          />
          <FadeIn className="max-w-sm text-cream/75 lg:col-span-4 lg:pb-4" delay={0.2}>
            <p>Videography and motion graphics — stories told in movement, cut, colour and sound.</p>
          </FadeIn>
        </div>

        {has && v ? (
          <>
            {/* Screen */}
            <FadeIn className="mt-14 sm:mt-20">
              <div id="video-screen" className="flex scroll-mt-24 justify-center rounded-[1.75rem] border border-cream/10 bg-black/60 p-3 sm:p-5">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={v.id}
                    className={`relative overflow-hidden rounded-2xl bg-black ${shapeClass[v.shape]}`}
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.5, ease: ease.expo }}
                  >
                    <Screen video={v} />
                  </motion.div>
                </AnimatePresence>
              </div>
              {v.listen && v.listen.length > 0 && (
                <div className="mt-4 flex flex-wrap justify-center gap-3">
                  {v.listen.map((l) => (
                    <a
                      key={l.url}
                      href={l.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-cream px-5 py-2.5 text-sm font-semibold text-forest transition-colors hover:bg-copper hover:text-cream"
                    >
                      <Music2 size={16} aria-hidden="true" />
                      Listen to “{v.title}” on {l.platform}
                    </a>
                  ))}
                </div>
              )}
              <div className="mt-6 grid gap-4 sm:grid-cols-[1fr_auto] sm:items-end">
                <div>
                  <p className="label text-copper-light">
                    {v.category}
                    {v.date ? ` · ${v.date}` : ''}
                  </p>
                  <h3 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">
                    {v.title}
                    {v.artist && <span className="serif-i ml-3 text-[0.6em] font-normal tracking-normal text-cream/70">by {v.artist}</span>}
                  </h3>
                  <p className="mt-3 max-w-2xl leading-relaxed text-cream/75">{v.description}</p>
                </div>
                <div className="flex flex-col gap-2 sm:items-end">
                  {v.tools && <p className="text-sm text-cream/55">Made with {v.tools}</p>}
                  {v.relatedArt && (
                    <button
                      type="button"
                      onClick={() => window.dispatchEvent(new CustomEvent('show-art', { detail: v.relatedArt }))}
                      className="inline-flex items-center gap-2 rounded-full border border-cream/30 px-4 py-2 text-sm font-semibold transition-colors hover:border-copper-light hover:text-copper-light"
                    >
                      See the finished artwork
                    </button>
                  )}
                </div>
              </div>
            </FadeIn>

            {/* Reel of other videos */}
            {videos.length > 1 && (
              <ul className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
                {videos.map((x, i) => (
                  <li key={x.id}>
                    <button
                      type="button"
                      onClick={() => {
                        setCurrent(i)
                        document.getElementById('video-screen')?.scrollIntoView({ behavior: 'smooth', block: 'center' })
                      }}
                      aria-current={i === current ? 'true' : undefined}
                      className={`group block w-full text-left ${i === current ? 'opacity-100' : 'opacity-75 hover:opacity-100'}`}
                    >
                      <span className={`relative block aspect-video overflow-hidden rounded-xl border ${i === current ? 'border-copper-light' : 'border-cream/10'} bg-black`}>
                        {x.poster && (
                          <>
                            {/* Blurred fill behind vertical posters so the 16:9 tile has no empty sides */}
                            <img src={x.poster} alt="" loading="lazy" className="absolute inset-0 h-full w-full scale-110 object-cover opacity-40 blur-md" />
                            <img
                              src={x.poster}
                              alt=""
                              loading="lazy"
                              className={`relative h-full w-full transition-transform duration-700 ease-[var(--ease-expo)] group-hover:scale-105 ${x.shape === 'landscape' ? 'object-cover' : 'object-contain'}`}
                            />
                          </>
                        )}
                        <span className="absolute inset-0 grid place-items-center">
                          <span className="grid h-10 w-10 place-items-center rounded-full bg-copper text-cream">
                            <Play size={16} fill="currentColor" className="translate-x-0.5" />
                          </span>
                        </span>
                      </span>
                      <span className="mt-2 block truncate font-semibold">
                        {x.title}
                        {x.artist && <span className="font-normal text-cream/60"> · {x.artist}</span>}
                      </span>
                      <span className="label text-[0.6rem] text-cream/55">{x.category}</span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </>
        ) : (
          <ComingSoon />
        )}
      </div>
    </section>
  )
}

/** The player for the selected video. */
function Screen({ video: v }: { video: VideoItem }) {
  const [ytOn, setYtOn] = useState(false)

  if (v.kind === 'file' && v.src) {
    return (
      <video
        className="h-full w-full object-contain"
        src={v.src}
        poster={v.poster}
        controls
        playsInline
        preload="metadata"
        aria-label={v.title}
      />
    )
  }

  if (v.kind === 'youtube' && v.youtubeId) {
    return ytOn ? (
      <iframe
        className="absolute inset-0 h-full w-full"
        src={`${YT}/embed/${v.youtubeId}?autoplay=1&rel=0&playsinline=1`}
        title={`${v.title} — YouTube player`}
        allow="autoplay; encrypted-media; picture-in-picture"
        allowFullScreen
      />
    ) : (
      <PosterButton
        poster={v.poster ?? `https://i.ytimg.com/vi/${v.youtubeId}/hqdefault.jpg`}
        label={`Play ${v.title}`}
        onClick={() => setYtOn(true)}
      />
    )
  }

  if (v.kind === 'social' && v.url) {
    return (
      <a href={v.url} target="_blank" rel="noreferrer" className="group absolute inset-0 grid place-items-center" aria-label={`Watch ${v.title} on ${v.platform ?? 'social media'}`}>
        {v.poster && <img src={v.poster} alt="" className="absolute inset-0 h-full w-full object-cover opacity-80 transition-opacity group-hover:opacity-100" />}
        <span className="relative inline-flex items-center gap-2 rounded-full bg-cream px-5 py-3 font-semibold text-forest transition-transform group-hover:scale-105">
          Watch on {v.platform ?? 'social media'} <ExternalLink size={16} aria-hidden="true" />
        </span>
      </a>
    )
  }

  return <p className="absolute inset-0 grid place-items-center text-cream/60">Video file not added yet</p>
}

function PosterButton({ poster, label, onClick }: { poster: string; label: string; onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} aria-label={label} className="group absolute inset-0 grid place-items-center">
      <img src={poster} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-80 transition-opacity duration-300 group-hover:opacity-100" />
      <span className="relative grid h-20 w-20 place-items-center rounded-full bg-copper text-cream transition-transform duration-300 group-hover:scale-105">
        <Play size={30} fill="currentColor" className="translate-x-0.5" />
      </span>
    </button>
  )
}

/** Shown until the first video is added. */
function ComingSoon() {
  return (
    <FadeIn className="mt-14 sm:mt-20">
      <div className="relative overflow-hidden rounded-[1.75rem] border border-cream/10 bg-black/60 p-3 sm:p-5">
        <div className="relative grid min-h-[30rem] place-items-center overflow-hidden rounded-2xl bg-forest-deep py-20 lg:aspect-video lg:min-h-0 lg:py-0">
          {/* Slow light leak + scanning line, like a projector warming up */}
          <div aria-hidden="true" className="absolute -left-1/4 top-1/4 h-[70%] w-[70%] rounded-full bg-[radial-gradient(closest-side,rgb(182_106_69/0.35),transparent)] anim-breathe" />
          <motion.div
            aria-hidden="true"
            className="absolute inset-x-0 h-px bg-cream/25"
            initial={{ top: '0%' }}
            animate={{ top: ['0%', '100%'] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
          />
          <div aria-hidden="true" className="absolute inset-6 rounded-xl border border-dashed border-cream/15 sm:inset-10" />

          <div className="relative max-w-lg px-6 text-center">
            <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-copper text-cream">
              <Film size={26} />
            </span>
            <p className="label mt-6 text-copper-light">Now loading · Reel 01</p>
            <h3 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
              First videos <span className="serif-i font-normal text-copper-light">dropping soon.</span>
            </h3>
            <p className="mx-auto mt-4 max-w-md text-cream/70">
              Videography, motion graphics and short films are on the way. Follow along to catch them first.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <a
                href={site.tiktok.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-cream px-5 py-2.5 text-sm font-semibold text-forest transition-colors hover:bg-copper hover:text-cream"
              >
                <TikTokIcon className="h-4 w-4" /> {site.tiktok.handle}
              </a>
              <a
                href={site.instagram.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-cream/30 px-5 py-2.5 text-sm font-semibold transition-colors hover:border-copper-light hover:text-copper-light"
              >
                <InstagramIcon className="h-4 w-4" /> {site.instagram.handle}
              </a>
            </div>
          </div>
        </div>
      </div>
    </FadeIn>
  )
}
