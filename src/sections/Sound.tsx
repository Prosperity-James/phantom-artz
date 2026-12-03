import { motion } from 'motion/react'
import { ExternalLink, Pause, Play, SkipBack, SkipForward, Volume2, VolumeX } from 'lucide-react'
import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { FadeIn, RevealText, SectionLabel } from '../components/Reveal'
import { Orbit, Wave } from '../components/Shapes'
import { album, tracks } from '../content/music'
import { formatTime } from '../hooks'
import { ease } from '../lib/motion'

const BARS = 48
const YT_ORIGIN = 'https://www.youtube-nocookie.com'

export function Sound() {
  const audioRef = useRef<HTMLAudioElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const ctxRef = useRef<AudioContext | null>(null)
  const analyserRef = useRef<AnalyserNode | null>(null)
  const rafRef = useRef<number>(0)
  const levelRef = useRef(0)
  const pendingPlay = useRef(false)

  const [current, setCurrent] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [time, setTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(0.8)
  const [muted, setMuted] = useState(false)
  const [missing, setMissing] = useState<Record<string, boolean>>({})
  const [level, setLevel] = useState(0)
  /* YouTube tracks: the embed is only loaded once the visitor asks for it. */
  const [ytOn, setYtOn] = useState(false)
  const frameRef = useRef<HTMLIFrameElement>(null)
  const endedRef = useRef<() => void>(() => undefined)

  const track = tracks[current]
  const isYT = !!track.youtubeId

  /* Web Audio graph — created on first user gesture (browser autoplay rules). */
  const ensureGraph = useCallback(() => {
    if (ctxRef.current || !audioRef.current) return
    try {
      const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
      const ctx = new Ctx()
      const src = ctx.createMediaElementSource(audioRef.current)
      const analyser = ctx.createAnalyser()
      analyser.fftSize = 256
      analyser.smoothingTimeConstant = 0.82
      src.connect(analyser)
      analyser.connect(ctx.destination)
      ctxRef.current = ctx
      analyserRef.current = analyser
    } catch {
      /* Visualiser unavailable — playback still works. */
    }
  }, [])

  /* Draw loop */
  const draw = useCallback(() => {
    const canvas = canvasRef.current
    const analyser = analyserRef.current
    if (!canvas) return
    const g = canvas.getContext('2d')
    if (!g) return
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const w = canvas.clientWidth
    const h = canvas.clientHeight
    if (canvas.width !== w * dpr) {
      canvas.width = w * dpr
      canvas.height = h * dpr
    }
    g.setTransform(dpr, 0, 0, dpr, 0, 0)
    g.clearRect(0, 0, w, h)

    const data = new Uint8Array(analyser ? analyser.frequencyBinCount : BARS)
    if (analyser) analyser.getByteFrequencyData(data)
    const gap = 3
    const bw = (w - gap * (BARS - 1)) / BARS
    let sum = 0
    for (let i = 0; i < BARS; i++) {
      const idx = Math.floor((i / BARS) * data.length * 0.75)
      const v = data[idx] / 255
      sum += v
      const bh = Math.max(2, v * h * 0.95)
      g.fillStyle = i % 6 === 0 ? '#D9926C' : 'rgba(241,235,221,0.85)'
      const x = i * (bw + gap)
      g.beginPath()
      g.roundRect(x, (h - bh) / 2, bw, bh, bw / 2)
      g.fill()
    }
    const lvl = sum / BARS
    // Only re-render React occasionally
    if (Math.abs(lvl - levelRef.current) > 0.03) {
      levelRef.current = lvl
      setLevel(lvl)
    }
    rafRef.current = requestAnimationFrame(draw)
  }, [])

  useEffect(() => {
    if (playing && !isYT) {
      rafRef.current = requestAnimationFrame(draw)
    } else {
      cancelAnimationFrame(rafRef.current)
      setLevel(0)
      levelRef.current = 0
    }
    return () => cancelAnimationFrame(rafRef.current)
  }, [playing, isYT, draw])

  /* The YouTube embed reports play / pause / end through postMessage. */
  const ytSend = (msg: Record<string, unknown>) =>
    frameRef.current?.contentWindow?.postMessage(JSON.stringify(msg), YT_ORIGIN)

  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      if (e.origin !== YT_ORIGIN || e.source !== frameRef.current?.contentWindow) return
      let data: { info?: { playerState?: number } } | null = null
      try {
        data = typeof e.data === 'string' ? JSON.parse(e.data) : e.data
      } catch {
        return
      }
      const state = data?.info?.playerState
      if (typeof state !== 'number') return
      if (state === 1) setPlaying(true)
      else if (state === 0) endedRef.current()
      else if (state === 2 || state === -1 || state === 5) setPlaying(false)
    }
    window.addEventListener('message', onMessage)
    return () => window.removeEventListener('message', onMessage)
  }, [])

  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = muted ? 0 : volume
  }, [volume, muted])

  const play = async () => {
    if (isYT) {
      if (ytOn) ytSend({ event: 'command', func: 'playVideo', args: [] })
      else setYtOn(true)
      return
    }
    const a = audioRef.current
    if (!a || missing[track.id]) return
    ensureGraph()
    await ctxRef.current?.resume().catch(() => undefined)
    try {
      await a.play()
    } catch {
      setPlaying(false)
    }
  }

  const pause = () => {
    if (isYT) ytSend({ event: 'command', func: 'pauseVideo', args: [] })
    else audioRef.current?.pause()
  }

  const toggle = () => (playing ? pause() : play())

  const select = (i: number, autoplay = true) => {
    const next = tracks[i]
    audioRef.current?.pause()
    setPlaying(false)
    setCurrent(i)
    setTime(0)
    setDuration(0)
    if (next.youtubeId) {
      pendingPlay.current = false
      setYtOn(autoplay)
    } else {
      setYtOn(false)
      pendingPlay.current = autoplay
    }
  }

  endedRef.current = () => (current < tracks.length - 1 ? select(current + 1) : setPlaying(false))

  // After the <audio> src changes, start playback if a track was chosen while playing.
  useEffect(() => {
    if (pendingPlay.current) {
      pendingPlay.current = false
      play()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [current])

  const step = (d: number) => select((current + d + tracks.length) % tracks.length, playing || ytOn)

  const seek = (v: number) => {
    if (audioRef.current && duration) audioRef.current.currentTime = v
    setTime(v)
  }

  const progress = duration ? (time / duration) * 100 : 0
  const isMissing = !!missing[track.id]

  return (
    <section id="sound" className="relative overflow-x-clip bg-forest-deep text-cream" aria-labelledby="sound-title">
      <Wave fill="var(--color-forest-deep)" className="absolute -top-[59px] left-0 sm:-top-[99px]" />

      {/* Ambient glow that reacts to the music */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[2%] top-[14%] h-[44rem] w-[44rem] rounded-full bg-[radial-gradient(closest-side,rgb(182_106_69/0.28),transparent)] transition-transform duration-150"
        style={{ transform: `scale(${1 + level * 0.6})` }}
      />
      <Orbit className="pointer-events-none absolute -right-48 bottom-10 h-[34rem] w-[34rem]" opacity={0.15} />
      <div aria-hidden="true" className="stamp-xl -right-10 top-24 h-[30rem] rotate-12 text-cream" style={{ ['--stamp-opacity' as string]: 0.04 }} />

      <div className="container-x relative py-24 sm:py-32">
        <SectionLabel index="02" label="Sound — The Music Room" />
        <RevealText
          id="sound-title"
          className="display mt-8 max-w-5xl text-[clamp(3rem,9.5vw,9rem)]"
          parts={['Turn it', { text: 'up', serif: true, copper: true }, 'slowly.']}
        />

        <div className="mt-14 grid items-center gap-14 lg:mt-20 lg:grid-cols-12 lg:gap-10">
          {/* Vinyl + sleeve */}
          <FadeIn className="relative mx-auto w-full max-w-[26rem] lg:col-span-5 lg:mx-0">
            <div className="relative aspect-square">
              {/* Record */}
              <motion.div
                className="absolute inset-[6%] rounded-full"
                animate={{ x: playing ? '22%' : '8%' }}
                transition={{ duration: 0.9, ease: ease.expo }}
              >
                <div
                  className="h-full w-full rounded-full shadow-2xl"
                  style={{
                    background:
                      'repeating-radial-gradient(circle at center, #101a14 0 2px, #1a2a20 2px 4px)',
                    animation: 'spin-slow 3.2s linear infinite',
                    animationPlayState: playing ? 'running' : 'paused',
                  }}
                >
                  <div className="absolute inset-[34%] grid place-items-center rounded-full bg-copper">
                    <div className="h-3 w-3 rounded-full bg-forest-deep" />
                    <span aria-hidden="true" className="logo-mark absolute bottom-[9%] h-[30%] text-cream/85" />
                  </div>
                </div>
              </motion.div>
              {/* Sleeve: a track's own square cover in full, otherwise the arch */}
              {track.cover ? (
                <div className="absolute left-0 top-1/2 aspect-square w-[80%] -translate-y-1/2 overflow-hidden rounded-md bg-forest-deep shadow-xl">
                  <img
                    key={track.cover}
                    src={track.cover}
                    alt={`${track.title} cover art`}
                    width={800}
                    height={800}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
              ) : (
              <div
                className="absolute inset-y-0 left-0 w-[78%] overflow-hidden bg-earth shadow-xl"
                style={{ borderRadius: '9999px 9999px 0 0' }}
              >
                {album.cover ? (
                  <img src={album.cover} alt={`${album.title} cover art`} className="h-full w-full object-cover" />
                ) : (
                  <div className="relative h-full w-full">
                    <div className="absolute -left-[20%] top-[18%] h-[70%] w-[70%] rounded-full bg-copper" />
                    <div className="absolute inset-x-[12%] bottom-0 top-[30%] border border-cream/40" style={{ borderRadius: '9999px 9999px 0 0' }} />
                    <div className="absolute bottom-6 left-6 right-6">
                      <p className="display text-3xl text-cream">{album.title}</p>
                      <p className="label mt-2 text-cream/70">Phantom Artz</p>
                    </div>
                  </div>
                )}
              </div>
              )}
            </div>
          </FadeIn>

          {/* Player */}
          <FadeIn className="lg:col-span-7 lg:pl-6" delay={0.1}>
            <div className="rounded-[2rem] border border-cream/10 bg-forest/60 p-6 backdrop-blur-sm sm:p-9">
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <p className="label text-copper-light">{playing ? 'Now playing' : 'Ready'}</p>
                  <h3 className="mt-2 truncate font-display text-2xl font-bold tracking-tight sm:text-3xl">{track.title}</h3>
                  <p className="mt-1 text-sm text-cream/60">{isMissing ? 'Audio file not added yet' : track.note}</p>
                </div>
                <span className="font-display text-sm text-cream/50">
                  {String(current + 1).padStart(2, '0')}/{String(tracks.length).padStart(2, '0')}
                </span>
              </div>

              {isYT ? (
                <div className="mt-7">
                  <div className="relative aspect-video overflow-hidden rounded-2xl border border-cream/10 bg-forest-deep">
                    {ytOn ? (
                      <iframe
                        key={track.id}
                        ref={frameRef}
                        className="absolute inset-0 h-full w-full"
                        src={`${YT_ORIGIN}/embed/${track.youtubeId}?autoplay=1&rel=0&playsinline=1&enablejsapi=1&origin=${encodeURIComponent(window.location.origin)}`}
                        title={`${track.title} — YouTube player`}
                        allow="autoplay; encrypted-media; picture-in-picture"
                        allowFullScreen
                        onLoad={() => {
                          const listen = () => ytSend({ event: 'listening', id: 'phantom', channel: 'widget' })
                          listen()
                          window.setTimeout(listen, 1000)
                        }}
                      />
                    ) : (
                      <button
                        type="button"
                        onClick={() => setYtOn(true)}
                        aria-label={`Play ${track.title} on YouTube`}
                        className="group absolute inset-0 grid place-items-center"
                      >
                        <img
                          src={`https://i.ytimg.com/vi/${track.youtubeId}/hqdefault.jpg`}
                          alt=""
                          loading="lazy"
                          className="absolute inset-0 h-full w-full object-cover opacity-70 transition-opacity duration-300 group-hover:opacity-90"
                        />
                        <span className="relative grid h-16 w-16 place-items-center rounded-full bg-copper text-cream transition-transform duration-300 group-hover:scale-105 group-active:scale-95">
                          <Play size={24} fill="currentColor" className="translate-x-0.5" />
                        </span>
                      </button>
                    )}
                  </div>
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-5">
                    <div className="flex items-center gap-3">
                      <CtrlBtn label="Previous track" onClick={() => step(-1)}>
                        <SkipBack size={18} />
                      </CtrlBtn>
                      <CtrlBtn label="Next track" onClick={() => step(1)}>
                        <SkipForward size={18} />
                      </CtrlBtn>
                    </div>
                    <a
                      href={`https://www.youtube.com/watch?v=${track.youtubeId}`}
                      target="_blank"
                      rel="noreferrer"
                      className="label inline-flex items-center gap-2 text-copper-light underline-offset-4 hover:underline"
                    >
                      Open on YouTube <ExternalLink size={14} aria-hidden="true" />
                    </a>
                  </div>
                </div>
              ) : (
              <>
              {/* Visualiser */}
              <div className="relative mt-7 h-24 sm:h-28">
                <canvas ref={canvasRef} className={`absolute inset-0 h-full w-full transition-opacity duration-500 ${playing ? 'opacity-100' : 'opacity-0'}`} aria-hidden="true" />
                <div aria-hidden="true" className={`absolute inset-0 flex items-center gap-[3px] transition-opacity duration-500 ${playing ? 'opacity-0' : 'opacity-100'}`}>
                  {Array.from({ length: BARS }).map((_, i) => (
                    <span
                      key={i}
                      className="flex-1 rounded-full bg-cream/25"
                      style={{
                        height: `${10 + Math.abs(Math.sin(i * 0.55) * Math.cos(i * 0.17)) * 70}%`,
                        animation: `breathe ${2.4 + (i % 5) * 0.3}s var(--ease-io) ${i * 0.04}s infinite`,
                      }}
                    />
                  ))}
                </div>
              </div>

              {/* Progress */}
              <div className="mt-6">
                <input
                  type="range"
                  className="range w-full"
                  min={0}
                  max={duration || 0}
                  step={0.1}
                  value={time}
                  onChange={(e) => seek(Number(e.target.value))}
                  aria-label="Seek"
                  aria-valuetext={`${formatTime(time)} of ${formatTime(duration)}`}
                  style={{ ['--p' as string]: `${progress}%` }}
                  disabled={!duration}
                />
                <div className="mt-1 flex justify-between text-xs tabular-nums text-cream/55">
                  <span>{formatTime(time)}</span>
                  <span>{formatTime(duration)}</span>
                </div>
              </div>

              {/* Controls */}
              <div className="mt-5 flex flex-wrap items-center justify-between gap-5">
                <div className="flex items-center gap-3">
                  <CtrlBtn label="Previous track" onClick={() => step(-1)}>
                    <SkipBack size={18} />
                  </CtrlBtn>
                  <button
                    type="button"
                    onClick={toggle}
                    disabled={isMissing}
                    aria-label={playing ? 'Pause' : 'Play'}
                    className="relative grid h-16 w-16 place-items-center rounded-full bg-copper text-cream transition-transform duration-300 hover:scale-105 active:scale-95 disabled:opacity-40"
                  >
                    {playing && <span aria-hidden="true" className="absolute inset-0 animate-ping rounded-full bg-copper/40" />}
                    {playing ? <Pause size={24} fill="currentColor" /> : <Play size={24} fill="currentColor" className="translate-x-0.5" />}
                  </button>
                  <CtrlBtn label="Next track" onClick={() => step(1)}>
                    <SkipForward size={18} />
                  </CtrlBtn>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setMuted((m) => !m)}
                    aria-label={muted ? 'Unmute' : 'Mute'}
                    className="text-cream/75 transition-colors hover:text-copper-light"
                  >
                    {muted || volume === 0 ? <VolumeX size={20} /> : <Volume2 size={20} />}
                  </button>
                  <input
                    type="range"
                    className="range w-28 sm:w-36"
                    min={0}
                    max={1}
                    step={0.01}
                    value={muted ? 0 : volume}
                    onChange={(e) => {
                      setVolume(Number(e.target.value))
                      setMuted(false)
                    }}
                    aria-label="Volume"
                    style={{ ['--p' as string]: `${(muted ? 0 : volume) * 100}%` }}
                  />
                </div>
              </div>
              </>
              )}

              {/* Track list */}
              <ol className="mt-8 divide-y divide-cream/10 border-t border-cream/10">
                {tracks.map((tr, i) => {
                  const active = i === current
                  return (
                    <li key={tr.id}>
                      <button
                        type="button"
                        onClick={() => (active ? toggle() : select(i))}
                        aria-current={active ? 'true' : undefined}
                        className={`group flex w-full items-center gap-4 py-4 text-left transition-colors ${active ? 'text-cream' : 'text-cream/65 hover:text-cream'}`}
                      >
                        <span className={`w-6 font-display text-sm ${active ? 'text-copper-light' : ''}`}>
                          {active && playing ? <EqIcon /> : String(i + 1).padStart(2, '0')}
                        </span>
                        <span className="flex-1 truncate font-semibold transition-transform duration-300 group-hover:translate-x-1">{tr.title}</span>
                        {!tr.placeholder && <span className="hidden shrink-0 text-xs text-cream/50 sm:block">{tr.note}</span>}
                        {tr.placeholder && <span className="label rounded-full border border-cream/20 px-2 py-1 text-[0.55rem] text-cream/60">Placeholder</span>}
                      </button>
                    </li>
                  )
                })}
              </ol>
              <p className="mt-4 text-xs text-cream/45">{album.subtitle}</p>
            </div>
          </FadeIn>
        </div>
      </div>

      <audio
        ref={audioRef}
        src={track.src}
        preload="metadata"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
        onEnded={() => (current < tracks.length - 1 ? select(current + 1) : setPlaying(false))}
        onError={() => {
          if (!track.src) return
          setMissing((m) => ({ ...m, [track.id]: true }))
          setPlaying(false)
        }}
      />
    </section>
  )
}

function CtrlBtn({ label, onClick, children }: { label: string; onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="grid h-11 w-11 place-items-center rounded-full border border-cream/20 text-cream transition-all duration-300 hover:border-copper-light hover:text-copper-light active:scale-95"
    >
      {children}
    </button>
  )
}

function EqIcon() {
  return (
    <span className="flex h-3.5 items-end gap-[2px]" aria-label="Playing">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="w-[3px] origin-bottom rounded-sm bg-copper-light"
          style={{ height: '100%', animation: `eq 0.9s ${i * 0.15}s ease-in-out infinite alternate` }}
        />
      ))}
    </span>
  )
}
