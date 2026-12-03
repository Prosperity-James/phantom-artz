import { MotionConfig } from 'motion/react'
import { useCallback, useState } from 'react'
import { Intro } from './components/Intro'
import { Nav } from './components/Nav'
import { ScrollProgress } from './components/ScrollProgress'
import { About } from './sections/About'
import { Art } from './sections/Art'
import { Code } from './sections/Code'
import { Contact } from './sections/Contact'
import { Hero } from './sections/Hero'
import { Sound } from './sections/Sound'
import { Stories } from './sections/Stories'
import { Video } from './sections/Video'

export default function App() {
  const [ready, setReady] = useState(false)
  const onIntroDone = useCallback(() => setReady(true), [])

  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#main"
        className="fixed left-4 top-4 z-[90] -translate-y-24 rounded-full bg-cream px-5 py-3 text-sm font-semibold text-forest transition-transform focus:translate-y-0"
      >
        Skip to content
      </a>
      <Intro onDone={onIntroDone} />
      <ScrollProgress />
      <Nav ready={ready} />
      <main id="main">
        <Hero ready={ready} />
        <Art />
        <Sound />
        <Video />
        <Code />
        <Stories />
        <About />
        <Contact />
      </main>
      <div className="grain" aria-hidden="true" />
    </MotionConfig>
  )
}
