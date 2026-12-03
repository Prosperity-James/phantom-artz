import { AnimatePresence, motion } from 'motion/react'
import { ArrowUp, Check, Mail, Phone } from 'lucide-react'
import { useState, type FormEvent, type ReactNode } from 'react'
import { Button } from '../components/Button'
import { InstagramIcon } from '../components/InstagramIcon'
import { TikTokIcon } from '../components/TikTokIcon'
import { LogoMark } from '../components/Nav'
import { FadeIn, RevealText, SectionLabel } from '../components/Reveal'
import { Orbit } from '../components/Shapes'
import { navItems, site } from '../content/site'
import { ease } from '../lib/motion'

const projectTypes = ['Illustration / portrait', 'Character design', 'Music', 'Website', 'Comics / story', 'Something else']

type Fields = { name: string; email: string; type: string; message: string }
type Errors = Partial<Record<keyof Fields, string>>

function validate(f: Fields): Errors {
  const e: Errors = {}
  if (f.name.trim().length < 2) e.name = 'Please tell me your name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) e.email = 'Please enter a valid email address.'
  if (!f.type) e.type = 'Pick the closest option.'
  if (f.message.trim().length < 10) e.message = 'A little more detail, please (10+ characters).'
  return e
}

export function Contact() {
  const [f, setF] = useState<Fields>({ name: '', email: '', type: '', message: '' })
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error' | 'mailto'>('idle')
  const hasEndpoint = Boolean(site.formEndpoint)

  const set = (k: keyof Fields) => (v: string) => {
    setF((p) => ({ ...p, [k]: v }))
    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }))
  }

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    const errs = validate(f)
    setErrors(errs)
    if (Object.keys(errs).length) {
      document.getElementById(`f-${Object.keys(errs)[0]}`)?.focus()
      return
    }
    if (!hasEndpoint) {
      const subject = encodeURIComponent(`${f.type} — collaboration enquiry from ${f.name}`)
      const body = encodeURIComponent(`${f.message}\n\n— ${f.name} (${f.email})`)
      window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`
      setStatus('mailto')
      return
    }
    setStatus('sending')
    try {
      const res = await fetch(site.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(f),
      })
      if (!res.ok) throw new Error(String(res.status))
      setStatus('sent')
      setF({ name: '', email: '', type: '', message: '' })
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="relative overflow-hidden bg-forest text-cream" aria-labelledby="contact-title">
      {/* Cropped copper moon */}
      <motion.div
        aria-hidden="true"
        className="absolute -right-[22vw] -top-[18vw] h-[60vw] w-[60vw] rounded-full bg-copper"
        initial={{ scale: 0.6, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 1.6, ease: ease.expo }}
      />
      <Orbit className="absolute -right-[30vw] -top-[26vw] h-[76vw] w-[76vw]" opacity={0.25} tilt={-10} />

      <div className="container-x relative pb-16 pt-24 sm:pt-32">
        <SectionLabel index="07" label="Contact — Collaborate" />
        <RevealText
          id="contact-title"
          className="display mt-8 max-w-[11ch] text-[clamp(3.2rem,11vw,11rem)]"
          parts={["Let's", 'make', { text: 'something.', serif: true }]}
        />

        <div className="mt-16 grid gap-14 lg:grid-cols-12">
          {/* Direct */}
          <FadeIn className="lg:col-span-4">
            <p className="max-w-sm text-lg leading-relaxed text-cream/80">
              Commissions, collaborations, music, comics or a website — if it needs imagination, I'd like to hear about it.
            </p>
            <ul className="mt-10 space-y-5">
              <li>
                <a href={`mailto:${site.email}`} className="group flex items-center gap-4">
                  <span className="grid h-12 w-12 place-items-center rounded-full border border-cream/25 transition-colors group-hover:border-copper group-hover:bg-copper">
                    <Mail size={18} />
                  </span>
                  <span>
                    <span className="label block text-cream/55">Email</span>
                    <span className="u-link font-semibold">{site.email}</span>
                  </span>
                </a>
              </li>
              {site.phone.display && (
                <li>
                  <a href={`tel:${site.phone.tel}`} className="group flex items-center gap-4">
                    <span className="grid h-12 w-12 place-items-center rounded-full border border-cream/25 transition-colors group-hover:border-copper group-hover:bg-copper">
                      <Phone size={18} />
                    </span>
                    <span>
                      <span className="label block text-cream/55">Phone</span>
                      <span className="u-link font-semibold">{site.phone.display}</span>
                    </span>
                  </a>
                </li>
              )}
              <li>
                <a href={site.instagram.url} target="_blank" rel="noreferrer" className="group flex items-center gap-4">
                  <span className="grid h-12 w-12 place-items-center rounded-full border border-cream/25 transition-colors group-hover:border-copper group-hover:bg-copper">
                    <InstagramIcon className="h-[18px] w-[18px]" />
                  </span>
                  <span>
                    <span className="label block text-cream/55">Instagram</span>
                    <span className="u-link font-semibold">{site.instagram.handle}</span>
                  </span>
                </a>
              </li>
              <li>
                <a href={site.tiktok.url} target="_blank" rel="noreferrer" className="group flex items-center gap-4">
                  <span className="grid h-12 w-12 place-items-center rounded-full border border-cream/25 transition-colors group-hover:border-copper group-hover:bg-copper">
                    <TikTokIcon className="h-[18px] w-[18px]" />
                  </span>
                  <span>
                    <span className="label block text-cream/55">TikTok</span>
                    <span className="u-link font-semibold">{site.tiktok.handle}</span>
                  </span>
                </a>
              </li>
            </ul>
          </FadeIn>

          {/* Form */}
          <FadeIn className="lg:col-span-7 lg:col-start-6" delay={0.1}>
            <form noValidate onSubmit={submit} className="relative rounded-[2rem] bg-cream p-6 text-forest shadow-2xl sm:p-10" aria-describedby="form-note">
              <div className="grid gap-6 sm:grid-cols-2">
                <Field id="name" label="Your name" error={errors.name}>
                  <input id="f-name" autoComplete="name" value={f.name} onChange={(e) => set('name')(e.target.value)} className={inputCls(errors.name)} aria-invalid={!!errors.name} aria-describedby={errors.name ? 'e-name' : undefined} />
                </Field>
                <Field id="email" label="Email" error={errors.email}>
                  <input id="f-email" type="email" autoComplete="email" value={f.email} onChange={(e) => set('email')(e.target.value)} className={inputCls(errors.email)} aria-invalid={!!errors.email} aria-describedby={errors.email ? 'e-email' : undefined} />
                </Field>
              </div>

              <fieldset className="mt-7">
                <legend className="label text-[0.62rem] text-forest/70">Project type</legend>
                <div className="mt-3 flex flex-wrap gap-2" id="f-type" tabIndex={-1}>
                  {projectTypes.map((p) => (
                    <label
                      key={p}
                      className={`cursor-pointer rounded-full border px-4 py-2 text-sm font-semibold transition-all duration-300 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-copper-ink ${
                        f.type === p ? 'border-forest bg-forest text-cream' : 'border-forest/20 hover:border-forest/60'
                      }`}
                    >
                      <input type="radio" name="type" value={p} checked={f.type === p} onChange={() => set('type')(p)} className="sr-only" />
                      {p}
                    </label>
                  ))}
                </div>
                {errors.type && <p className="mt-2 text-sm font-semibold text-copper-ink" role="alert">{errors.type}</p>}
              </fieldset>

              <Field id="message" label="Tell me about it" error={errors.message} className="mt-7">
                <textarea id="f-message" rows={5} value={f.message} onChange={(e) => set('message')(e.target.value)} className={`${inputCls(errors.message)} resize-y`} aria-invalid={!!errors.message} aria-describedby={errors.message ? 'e-message' : undefined} />
              </Field>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
                <p id="form-note" className="max-w-xs text-xs text-forest/60">
                  {hasEndpoint
                    ? 'Your message is sent securely to Phantom.'
                    : 'This opens your email app with the message ready to send.'}
                </p>
                <Button type="submit" variant="dark" disabled={status === 'sending'}>
                  {status === 'sending' ? 'Sending…' : hasEndpoint ? 'Send message' : 'Send via email'}
                </Button>
              </div>

              <AnimatePresence>
                {(status === 'sent' || status === 'error' || status === 'mailto') && (
                  <motion.p
                    role="status"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className={`mt-6 flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold ${
                      status === 'error' ? 'bg-copper-ink/10 text-copper-ink' : 'bg-forest/10 text-forest'
                    }`}
                  >
                    {status !== 'error' && <Check size={16} />}
                    {status === 'sent' && 'Thank you — your message has been sent.'}
                    {status === 'error' && `Something went wrong. Please email ${site.email} directly.`}
                    {status === 'mailto' && 'Your email app should have opened with the message. Hit send there to finish.'}
                  </motion.p>
                )}
              </AnimatePresence>
            </form>
          </FadeIn>
        </div>
      </div>

      {/* Footer */}
      <footer className="relative overflow-hidden border-t border-cream/10 bg-forest-deep">
        <div className="stamp-texture" aria-hidden="true" />
        <div className="container-x relative flex flex-col gap-8 py-10 md:flex-row md:items-center md:justify-between">
          <a href="#top" className="group flex items-center gap-2.5 font-display text-lg font-extrabold text-cream">
            <LogoMark />
            {site.name}
          </a>
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-cream/70">
              {navItems.map((n) => (
                <li key={n.id}>
                  <a href={`#${n.id}`} className="u-link hover:text-cream">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex items-center justify-between gap-6 md:justify-end">
            <p className="text-xs text-cream/50">
              © {new Date().getFullYear()} {site.name}. <span className="serif-i text-sm">{site.tagline}</span>
            </p>
            <a href="#top" aria-label="Back to top" className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-copper text-cream transition-transform hover:-translate-y-1">
              <ArrowUp size={18} />
            </a>
          </div>
        </div>
      </footer>
    </section>
  )
}

const inputCls = (err?: string) =>
  `mt-2 block w-full border-0 border-b-2 bg-transparent px-0 py-2.5 text-base text-forest outline-none transition-colors placeholder:text-forest/35 focus:border-copper-ink focus-visible:outline-none ${
    err ? 'border-copper-ink' : 'border-forest/20'
  }`

function Field({ id, label, error, children, className = '' }: { id: string; label: string; error?: string; children: ReactNode; className?: string }) {
  return (
    <div className={className}>
      <label htmlFor={`f-${id}`} className="label text-[0.62rem] text-forest/70">
        {label}
      </label>
      {children}
      {error && (
        <p id={`e-${id}`} className="mt-2 text-sm font-semibold text-copper-ink" role="alert">
          {error}
        </p>
      )}
    </div>
  )
}
