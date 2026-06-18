import { useEffect, useRef, useState, useCallback } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  ArrowUpRight,
  Phone,
  Globe,
  Share2,
  Check,
  Activity,
  Radar,
  Workflow,
  Hammer,
} from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const HERO_IMG =
  'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=2400&q=80'
const PHILOSOPHY_IMG =
  'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=2000&q=80'

/* =================================================================
   MAGNETIC BUTTON — overflow hidden, sliding bg span, scale 1.03
================================================================= */
function MagneticButton({
  children,
  variant = 'signal',
  className = '',
  as = 'a',
  href = '#consult',
  ...rest
}) {
  const ref = useRef(null)

  const onMove = useCallback((e) => {
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const x = e.clientX - (r.left + r.width / 2)
    const y = e.clientY - (r.top + r.height / 2)
    gsap.to(el, { x: x * 0.25, y: y * 0.35, duration: 0.4, ease: 'power3.out' })
  }, [])

  const onLeave = useCallback(() => {
    gsap.to(ref.current, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1,0.4)' })
  }, [])

  const palettes = {
    signal: { base: 'bg-signal text-offwhite', slide: 'bg-ink', txt: 'group-hover:text-offwhite' },
    ink: { base: 'bg-ink text-offwhite', slide: 'bg-signal', txt: 'group-hover:text-offwhite' },
    ghost: {
      base: 'bg-transparent text-ink border border-ink/30',
      slide: 'bg-ink',
      txt: 'group-hover:text-offwhite',
    },
    light: { base: 'bg-offwhite text-ink', slide: 'bg-signal', txt: 'group-hover:text-offwhite' },
  }
  const p = palettes[variant]
  const Tag = as

  return (
    <Tag
      ref={ref}
      href={as === 'a' ? href : undefined}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={`magnetic-btn group inline-flex items-center gap-2 rounded-[2rem] px-7 py-3.5 font-sans font-semibold tracking-tightest ${p.base} ${className}`}
      {...rest}
    >
      <span className={`slide-bg ${p.slide}`} />
      <span className={`relative z-10 flex items-center gap-2 transition-colors duration-300 ${p.txt}`}>
        {children}
      </span>
    </Tag>
  )
}

/* =================================================================
   NAVBAR — Floating Island, morphs once hero scrolls out
================================================================= */
function Navbar() {
  const [solid, setSolid] = useState(false)

  useEffect(() => {
    const hero = document.getElementById('hero')
    if (!hero) return
    const io = new IntersectionObserver(
      ([entry]) => setSolid(!entry.isIntersecting),
      { threshold: 0, rootMargin: '-72px 0px 0px 0px' }
    )
    io.observe(hero)
    return () => io.disconnect()
  }, [])

  const links = [
    ['Work', '#work'],
    ['Services', '#services'],
    ['Process', '#process'],
    ['Pricing', '#pricing'],
  ]

  return (
    <nav
      className={`fixed left-1/2 top-4 z-[1000] flex -translate-x-1/2 items-center gap-1 rounded-[2rem] px-3 py-2 transition-all duration-500 ${
        solid
          ? 'border border-ink/10 bg-paper/60 text-ink shadow-lg shadow-ink/5 backdrop-blur-xl'
          : 'border border-transparent text-offwhite'
      }`}
    >
      <a
        href="#hero"
        className="lift flex items-center gap-2 rounded-[2rem] px-4 py-1.5 font-sans text-sm font-bold tracking-tightest"
      >
        <Hammer className="h-4 w-4 text-signal" strokeWidth={2.5} />
        Blue&nbsp;Collar
      </a>
      <div className="mx-1 hidden items-center gap-1 md:flex">
        {links.map(([label, href]) => (
          <a
            key={label}
            href={href}
            className="lift rounded-[2rem] px-4 py-1.5 font-mono text-xs uppercase tracking-widest opacity-80 hover:opacity-100"
          >
            {label}
          </a>
        ))}
      </div>
      <a
        href="#consult"
        className={`lift ml-1 rounded-[2rem] px-4 py-1.5 font-sans text-sm font-semibold tracking-tightest transition-colors ${
          solid ? 'bg-signal text-offwhite' : 'bg-offwhite text-ink'
        }`}
      >
        Book a call
      </a>
    </nav>
  )
}

/* =================================================================
   HERO — Opening shot
================================================================= */
function Hero() {
  const root = useRef(null)
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('[data-hero]', {
        y: 40,
        opacity: 0,
        duration: 1.1,
        ease: 'power3.out',
        stagger: 0.08,
        delay: 0.2,
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section
      id="hero"
      ref={root}
      className="relative flex h-[100dvh] w-full items-end overflow-hidden"
    >
      <img
        src={HERO_IMG}
        alt="Tradesperson on a steel structure at work"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/20" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink/60 to-transparent" />

      <div className="relative z-10 w-full px-6 pb-16 md:px-16 md:pb-24 lg:max-w-4xl">
        <span
          data-hero
          className="mb-6 inline-flex items-center gap-2 rounded-[2rem] border border-offwhite/20 bg-offwhite/5 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.25em] text-offwhite/80 backdrop-blur-sm"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-signal pulse-dot" />
          Marketing for the trades
        </span>

        <h1 className="text-offwhite">
          <span
            data-hero
            className="block font-sans text-5xl font-bold tracking-tightest sm:text-6xl md:text-7xl"
          >
            Fill the
          </span>
          <span
            data-hero
            className="-mt-2 block font-serif text-[5.5rem] italic leading-[0.85] sm:text-[8rem] md:text-[13rem]"
          >
            Schedule.
          </span>
        </h1>

        <p
          data-hero
          className="mt-7 max-w-xl font-sans text-base leading-relaxed text-offwhite/80 md:text-lg"
        >
          We build lead engines, conversion-first websites, and always-on social
          for plumbers, electricians, HVAC, roofers, and the crews that keep the
          world running. No vanity metrics — booked jobs.
        </p>

        <div data-hero className="mt-9 flex flex-wrap items-center gap-4">
          <MagneticButton variant="signal" href="#consult">
            Book a consultation <ArrowUpRight className="h-4 w-4" strokeWidth={2.5} />
          </MagneticButton>
          <MagneticButton variant="ghost" href="#work" className="!text-offwhite !border-offwhite/30">
            See the work
          </MagneticButton>
        </div>
      </div>
    </section>
  )
}

/* =================================================================
   TICKER
================================================================= */
function Ticker() {
  const items = [
    'MORE CALLS',
    'BOOKED ESTIMATES',
    'LOCAL SEO',
    'GOOGLE ADS',
    'MISSED-CALL TEXTBACK',
    'REVIEW ENGINE',
    'FACEBOOK / INSTAGRAM',
    'CONVERSION SITES',
  ]
  const row = [...items, ...items]
  return (
    <div className="border-y border-ink/10 bg-ink py-4 text-offwhite">
      <div className="marquee-track">
        {row.map((t, i) => (
          <span key={i} className="mx-6 inline-flex items-center gap-6 font-mono text-xs uppercase tracking-[0.3em]">
            {t}
            <span className="h-1.5 w-1.5 rounded-full bg-signal" />
          </span>
        ))}
      </div>
    </div>
  )
}

/* =================================================================
   FEATURE CARD 1 — Diagnostic Shuffler  (Leads)
================================================================= */
function ShufflerCard() {
  const [stack, setStack] = useState([
    { label: 'Inbound Call', meta: 'HVAC · 2.1 mi', value: '$4,200' },
    { label: 'Form Submission', meta: 'Roofing · 0.8 mi', value: '$9,800' },
    { label: 'Booked Estimate', meta: 'Plumbing · 3.4 mi', value: '$1,650' },
  ])

  useEffect(() => {
    const id = setInterval(() => {
      setStack((prev) => {
        const next = [...prev]
        next.unshift(next.pop())
        return next
      })
    }, 3000)
    return () => clearInterval(id)
  }, [])

  return (
    <article className="flex flex-col rounded-[2rem] border border-ink/10 bg-offwhite p-7 shadow-xl shadow-ink/5">
      <div className="mb-5 flex items-center justify-between">
        <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-ink/50">
          01 / Leads
        </span>
        <Phone className="h-5 w-5 text-signal" strokeWidth={2.2} />
      </div>

      <div className="relative h-44">
        {stack.map((item, i) => (
          <div
            key={item.label}
            className="absolute left-0 right-0 rounded-[1.5rem] border border-ink/10 bg-paper p-5"
            style={{
              top: `${i * 14}px`,
              zIndex: stack.length - i,
              transform: `scale(${1 - i * 0.05})`,
              opacity: 1 - i * 0.18,
              transition:
                'top 0.7s cubic-bezier(0.34,1.56,0.64,1), transform 0.7s cubic-bezier(0.34,1.56,0.64,1), opacity 0.7s ease',
            }}
          >
            <div className="flex items-center justify-between">
              <span className="font-sans text-sm font-bold tracking-tightest text-ink">
                {item.label}
              </span>
              <span className="font-mono text-sm font-bold text-signal">{item.value}</span>
            </div>
            <span className="mt-1 block font-mono text-[11px] uppercase tracking-widest text-ink/50">
              {item.meta}
            </span>
          </div>
        ))}
      </div>

      <h3 className="mt-7 font-sans text-2xl font-bold tracking-tightest text-ink">Lead Engine</h3>
      <p className="mt-2 font-sans text-sm leading-relaxed text-ink/60">
        Calls, forms, and booked estimates routed to your phone in real time. Every
        lead tagged, valued, and never missed.
      </p>
    </article>
  )
}

/* =================================================================
   FEATURE CARD 2 — Telemetry Typewriter  (Website)
================================================================= */
function TypewriterCard() {
  const messages = [
    '> visitor landed on /emergency-plumbing',
    '> page rendered in 0.9s — LCP green',
    '> "Get a Free Quote" clicked',
    '> form submitted · lead captured ✓',
    '> SMS sent to crew in 4s',
  ]
  const [line, setLine] = useState('')
  const [log, setLog] = useState([])

  useEffect(() => {
    let msg = 0
    let char = 0
    let timer
    const tick = () => {
      const current = messages[msg]
      if (char <= current.length) {
        setLine(current.slice(0, char))
        char += 1
        timer = setTimeout(tick, 38)
      } else {
        setLog((prev) => [...prev.slice(-3), current])
        setLine('')
        char = 0
        msg = (msg + 1) % messages.length
        timer = setTimeout(tick, 750)
      }
    }
    timer = setTimeout(tick, 400)
    return () => clearTimeout(timer)
  }, [])

  return (
    <article className="flex flex-col rounded-[2rem] border border-ink/10 bg-ink p-7 text-offwhite shadow-xl shadow-ink/20">
      <div className="mb-5 flex items-center justify-between">
        <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.25em] text-offwhite/60">
          <span className="h-2 w-2 rounded-full bg-signal pulse-dot" />
          Live Feed
        </span>
        <Globe className="h-5 w-5 text-signal" strokeWidth={2.2} />
      </div>

      <div className="h-44 rounded-[1.5rem] border border-offwhite/10 bg-black/40 p-4 font-mono text-[12px] leading-relaxed text-offwhite/70">
        {log.map((l, i) => (
          <div key={i} className="truncate opacity-50">
            {l}
          </div>
        ))}
        <div className="truncate text-signal">
          {line}
          <span className="caret">▋</span>
        </div>
      </div>

      <h3 className="mt-7 font-sans text-2xl font-bold tracking-tightest">Conversion Sites</h3>
      <p className="mt-2 font-sans text-sm leading-relaxed text-offwhite/60">
        Fast, mobile-first websites engineered to turn visitors into booked jobs —
        with live tracking on every click and form.
      </p>
    </article>
  )
}

/* =================================================================
   FEATURE CARD 3 — Cursor Protocol Scheduler  (Social Media)
================================================================= */
function SchedulerCard() {
  const cursorRef = useRef(null)
  const dayRefs = useRef([])
  const saveRef = useRef(null)
  const gridRef = useRef(null)
  const [activeDay, setActiveDay] = useState(null)
  const [saved, setSaved] = useState(false)
  const days = ['S', 'M', 'T', 'W', 'T', 'F', 'S']

  useEffect(() => {
    let alive = true
    let tl = null
    let dc = null
    const target = dayRefs.current[3] // Wednesday
    const cursor = cursorRef.current
    const save = saveRef.current
    const grid = gridRef.current
    if (!target || !cursor || !save || !grid) return

    const place = (el) => {
      const gb = grid.getBoundingClientRect()
      const eb = el.getBoundingClientRect()
      return {
        x: eb.left - gb.left + eb.width / 2 - 7,
        y: eb.top - gb.top + eb.height / 2 - 7,
      }
    }

    const run = () => {
      if (!alive) return
      setActiveDay(null)
      setSaved(false)
      const d = place(target)
      const s = place(save)
      tl = gsap.timeline({
        onComplete: () => {
          if (alive) dc = gsap.delayedCall(1.4, run)
        },
      })
      tl.set(cursor, { x: -20, y: -20, opacity: 0, scale: 1 })
        .to(cursor, { opacity: 1, duration: 0.3 })
        .to(cursor, { x: d.x, y: d.y, duration: 0.9, ease: 'power3.inOut' })
        .to(cursor, { scale: 0.9, duration: 0.12 })
        .add(() => setActiveDay(3))
        .to(cursor, { scale: 1, duration: 0.18 })
        .to(cursor, { x: s.x, y: s.y, duration: 0.8, ease: 'power3.inOut', delay: 0.3 })
        .to(cursor, { scale: 0.9, duration: 0.12 })
        .add(() => setSaved(true))
        .to(cursor, { scale: 1, duration: 0.18 })
        .to(cursor, { opacity: 0, duration: 0.4, delay: 0.6 })
    }

    dc = gsap.delayedCall(0.6, run)

    return () => {
      alive = false
      if (tl) tl.kill()
      if (dc) dc.kill()
      gsap.set(cursor, { clearProps: 'all' })
    }
  }, [])

  return (
    <article className="flex flex-col rounded-[2rem] border border-ink/10 bg-offwhite p-7 shadow-xl shadow-ink/5">
      <div className="mb-5 flex items-center justify-between">
        <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-ink/50">
          03 / Social
        </span>
        <Share2 className="h-5 w-5 text-signal" strokeWidth={2.2} />
      </div>

      <div ref={gridRef} className="relative h-44 rounded-[1.5rem] border border-ink/10 bg-paper p-5">
        <span className="font-mono text-[11px] uppercase tracking-widest text-ink/50">
          Post schedule
        </span>
        <div className="mt-4 grid grid-cols-7 gap-1.5">
          {days.map((d, i) => (
            <div
              key={i}
              ref={(el) => (dayRefs.current[i] = el)}
              className={`flex aspect-square items-center justify-center rounded-lg border font-mono text-xs font-bold transition-colors duration-300 ${
                activeDay === i
                  ? 'border-signal bg-signal text-offwhite'
                  : 'border-ink/10 bg-offwhite text-ink/50'
              }`}
            >
              {d}
            </div>
          ))}
        </div>
        <button
          ref={saveRef}
          className={`mt-4 inline-flex items-center gap-1.5 rounded-[1rem] px-3 py-1.5 font-mono text-[11px] uppercase tracking-widest transition-colors duration-300 ${
            saved ? 'bg-ink text-offwhite' : 'bg-ink/10 text-ink/60'
          }`}
        >
          {saved ? <Check className="h-3 w-3" strokeWidth={3} /> : null}
          {saved ? 'Scheduled' : 'Save post'}
        </button>

        {/* animated SVG cursor */}
        <svg
          ref={cursorRef}
          className="pointer-events-none absolute left-0 top-0 h-4 w-4 drop-shadow"
          viewBox="0 0 24 24"
          style={{ opacity: 0 }}
        >
          <path
            d="M4 2 L4 20 L9 15 L12.5 22 L15.5 21 L12 14 L19 14 Z"
            fill="#111111"
            stroke="#F5F3EE"
            strokeWidth="1.2"
          />
        </svg>
      </div>

      <h3 className="mt-7 font-sans text-2xl font-bold tracking-tightest text-ink">
        Always-On Social
      </h3>
      <p className="mt-2 font-sans text-sm leading-relaxed text-ink/60">
        Planned, scheduled, and posted for you — job photos, reviews, and offers
        that keep your crew top of mind all week long.
      </p>
    </article>
  )
}

/* =================================================================
   FEATURES SECTION
================================================================= */
function Features() {
  const root = useRef(null)
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('[data-feature]', {
        y: 60,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        stagger: 0.15,
        scrollTrigger: { trigger: root.current, start: 'top 75%' },
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section id="services" ref={root} className="px-6 py-24 md:px-16 md:py-32">
      <div className="mx-auto max-w-3xl text-center">
        <span className="font-mono text-xs uppercase tracking-[0.3em] text-signal">
          What we run for you
        </span>
        <h2 className="mt-4 font-sans text-4xl font-bold tracking-tightest text-ink md:text-6xl">
          Three systems.{' '}
          <span className="font-serif italic">One full schedule.</span>
        </h2>
      </div>

      <div className="mx-auto mt-16 grid max-w-6xl gap-6 md:grid-cols-3">
        <div data-feature>
          <ShufflerCard />
        </div>
        <div data-feature>
          <TypewriterCard />
        </div>
        <div data-feature>
          <SchedulerCard />
        </div>
      </div>
    </section>
  )
}

/* =================================================================
   PHILOSOPHY — Manifesto
================================================================= */
function Philosophy() {
  const root = useRef(null)
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('[data-mani]', {
        y: 40,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        stagger: 0.12,
        scrollTrigger: { trigger: root.current, start: 'top 70%' },
      })
      gsap.to('[data-paro]', {
        yPercent: 18,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true },
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={root} className="relative overflow-hidden bg-ink px-6 py-32 text-offwhite md:px-16 md:py-44">
      <img
        data-paro
        src={PHILOSOPHY_IMG}
        alt="Raw concrete brutalist structure"
        className="absolute inset-0 h-[130%] w-full object-cover opacity-[0.12]"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-ink via-ink/80 to-ink" />

      <div className="relative z-10 mx-auto max-w-4xl">
        <p data-mani className="font-mono text-sm uppercase tracking-[0.3em] text-offwhite/50">
          Most marketing agencies focus on:
        </p>
        <p data-mani className="mt-2 font-sans text-2xl font-medium tracking-tightest text-offwhite/40 md:text-3xl">
          clicks, impressions, and vanity dashboards.
        </p>

        <p data-mani className="mt-16 font-mono text-sm uppercase tracking-[0.3em] text-signal">
          We focus on:
        </p>
        <p data-mani className="mt-3 font-serif text-5xl italic leading-[1.05] md:text-8xl">
          <span className="text-signal">booked jobs</span> on your calendar.
        </p>

        <p data-mani className="mt-12 max-w-xl font-sans text-base leading-relaxed text-offwhite/60">
          Every site, every ad, every post is judged on one number: revenue your
          crew can actually go install. If it doesn't fill the schedule, we don't
          run it.
        </p>
      </div>
    </section>
  )
}

/* =================================================================
   PROTOCOL — Sticky stacking archive
================================================================= */
function MotifAudit() {
  return (
    <svg viewBox="0 0 200 200" className="h-full w-full">
      <g className="spin-slow" style={{ transformOrigin: '100px 100px' }}>
        {[70, 52, 34].map((r, i) => (
          <circle key={i} cx="100" cy="100" r={r} fill="none" stroke="#E63B2E" strokeWidth="1.5" strokeDasharray={i === 1 ? '6 8' : 'none'} opacity={0.8 - i * 0.15} />
        ))}
        {Array.from({ length: 12 }).map((_, i) => {
          const a = (i / 12) * Math.PI * 2
          return (
            <line key={i} x1={100 + Math.cos(a) * 72} y1={100 + Math.sin(a) * 72} x2={100 + Math.cos(a) * 84} y2={100 + Math.sin(a) * 84} stroke="#F5F3EE" strokeWidth="1.5" opacity="0.5" />
          )
        })}
      </g>
      <circle cx="100" cy="100" r="5" fill="#E63B2E" />
    </svg>
  )
}

function MotifBuild() {
  const ref = useRef(null)
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(ref.current, { attr: { y1: 20, y2: 20 } }, {
        attr: { y1: 180, y2: 180 }, duration: 2.4, ease: 'power1.inOut', repeat: -1, yoyo: true,
      })
    })
    return () => ctx.revert()
  }, [])
  return (
    <svg viewBox="0 0 200 200" className="h-full w-full">
      {Array.from({ length: 8 }).map((_, r) =>
        Array.from({ length: 8 }).map((_, c) => (
          <circle key={`${r}-${c}`} cx={20 + c * 23} cy={20 + r * 23} r="2.5" fill="#F5F3EE" opacity="0.35" />
        ))
      )}
      <line ref={ref} x1="10" x2="190" y1="20" y2="20" stroke="#E63B2E" strokeWidth="2.5" />
    </svg>
  )
}

function MotifScale() {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const len = el.getTotalLength()
    const ctx = gsap.context(() => {
      gsap.set(el, { strokeDasharray: len, strokeDashoffset: len })
      gsap.to(el, { strokeDashoffset: 0, duration: 2.6, ease: 'none', repeat: -1 })
    })
    return () => ctx.revert()
  }, [])
  return (
    <svg viewBox="0 0 200 200" className="h-full w-full">
      <line x1="0" y1="100" x2="200" y2="100" stroke="#F5F3EE" strokeWidth="1" opacity="0.2" />
      <path
        ref={ref}
        d="M0 100 H50 L60 100 L70 60 L82 140 L92 100 H120 L130 100 L140 70 L152 130 L162 100 H200"
        fill="none"
        stroke="#E63B2E"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function Protocol() {
  const root = useRef(null)
  const steps = [
    { n: '01', title: 'Audit', motif: <MotifAudit />, icon: Radar, copy: 'We map your market, competitors, and current lead flow. Every gap between a search and a booked job gets measured.' },
    { n: '02', title: 'Build', motif: <MotifBuild />, icon: Workflow, copy: 'Site, tracking, ads, and social go live as one connected system — wired so every lead lands on your phone instantly.' },
    { n: '03', title: 'Scale', motif: <MotifScale />, icon: Activity, copy: 'We double down on what books jobs and cut what doesn’t. The schedule fills, the pipeline compounds, month over month.' },
  ]

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray('.protocol-card')
      cards.forEach((card, i) => {
        ScrollTrigger.create({
          trigger: card,
          start: 'top top',
          end: i === cards.length - 1 ? 'bottom top' : '+=100%',
          pin: true,
          pinSpacing: i === cards.length - 1,
        })
        if (i < cards.length - 1) {
          gsap.to(card, {
            scale: 0.9,
            filter: 'blur(20px)',
            opacity: 0.5,
            ease: 'none',
            scrollTrigger: { trigger: cards[i + 1], start: 'top bottom', end: 'top top', scrub: true },
          })
        }
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section id="process" ref={root} className="relative bg-paper">
      {steps.map((s) => {
        const Icon = s.icon
        return (
          <div
            key={s.n}
            className="protocol-card flex h-[100dvh] w-full items-center justify-center px-6 will-change-transform md:px-16"
          >
            <div className="grid w-full max-w-6xl items-center gap-10 rounded-[3rem] border border-ink/10 bg-ink p-8 text-offwhite shadow-2xl md:grid-cols-2 md:p-16">
              <div>
                <span className="font-mono text-sm uppercase tracking-[0.3em] text-signal">
                  Step {s.n}
                </span>
                <h3 className="mt-4 flex items-center gap-4 font-sans text-5xl font-bold tracking-tightest md:text-7xl">
                  <Icon className="h-9 w-9 text-signal" strokeWidth={2} /> {s.title}
                </h3>
                <p className="mt-6 max-w-md font-sans text-lg leading-relaxed text-offwhite/70">
                  {s.copy}
                </p>
              </div>
              <div className="mx-auto aspect-square w-full max-w-sm rounded-[2rem] border border-offwhite/10 bg-black/30 p-8">
                {s.motif}
              </div>
            </div>
          </div>
        )
      })}
    </section>
  )
}

/* =================================================================
   WORK / PROOF STRIP
================================================================= */
function Work() {
  const root = useRef(null)
  const stats = [
    ['312%', 'avg. lead growth in 90 days'],
    ['1,400+', 'jobs booked for clients'],
    ['0.9s', 'avg. site load time'],
    ['4.9★', 'avg. client review rating'],
  ]
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('[data-stat]', {
        y: 30, opacity: 0, duration: 0.8, ease: 'power3.out', stagger: 0.08,
        scrollTrigger: { trigger: root.current, start: 'top 80%' },
      })
    }, root)
    return () => ctx.revert()
  }, [])
  return (
    <section id="work" ref={root} className="px-6 py-24 md:px-16">
      <div className="mx-auto grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map(([big, small]) => (
          <div key={small} data-stat className="rounded-[2rem] border border-ink/10 bg-offwhite p-8 shadow-lg shadow-ink/5">
            <div className="font-serif text-5xl italic text-signal md:text-6xl">{big}</div>
            <p className="mt-3 font-mono text-xs uppercase leading-relaxed tracking-widest text-ink/60">
              {small}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}

/* =================================================================
   PRICING / MEMBERSHIP
================================================================= */
function Pricing() {
  const root = useRef(null)
  const tiers = [
    {
      name: 'Starter',
      price: '$750',
      tag: 'For solo operators',
      features: ['Conversion website', 'Local SEO setup', 'Lead tracking', 'Monthly report'],
      variant: 'ghost',
      elevated: false,
    },
    {
      name: 'Growth',
      price: '$1,800',
      tag: 'Most trades pick this',
      features: ['Everything in Starter', 'Google + Meta ads', 'Always-on social', 'Review & reputation engine', 'Missed-call textback'],
      variant: 'signal',
      elevated: true,
    },
    {
      name: 'Market Leader',
      price: 'Custom',
      tag: 'For multi-crew teams',
      features: ['Everything in Growth', 'Multi-location strategy', 'Dedicated strategist', 'Call tracking & QA', 'Quarterly growth plan'],
      variant: 'ghost',
      elevated: false,
    },
  ]
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('[data-tier]', {
        y: 50, opacity: 0, duration: 0.8, ease: 'power3.out', stagger: 0.12,
        scrollTrigger: { trigger: root.current, start: 'top 75%' },
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section id="pricing" ref={root} className="px-6 py-24 md:px-16 md:py-32">
      <div className="mx-auto max-w-3xl text-center">
        <span className="font-mono text-xs uppercase tracking-[0.3em] text-signal">Plans</span>
        <h2 className="mt-4 font-sans text-4xl font-bold tracking-tightest text-ink md:text-6xl">
          Pick a plan. <span className="font-serif italic">Fill the calendar.</span>
        </h2>
        <p className="mt-4 font-sans text-ink/60">Flat monthly pricing. No long contracts. Cancel anytime.</p>
      </div>

      <div className="mx-auto mt-16 grid max-w-6xl items-stretch gap-6 md:grid-cols-3">
        {tiers.map((t) => (
          <div
            key={t.name}
            data-tier
            className={`flex flex-col rounded-[2rem] p-8 ${
              t.elevated
                ? 'scale-[1.03] bg-ink text-offwhite shadow-2xl ring-2 ring-signal md:-mt-4 md:mb-4'
                : 'border border-ink/10 bg-offwhite text-ink shadow-lg shadow-ink/5'
            }`}
          >
            <div className="flex items-center justify-between">
              <h3 className="font-sans text-2xl font-bold tracking-tightest">{t.name}</h3>
              {t.elevated && (
                <span className="rounded-[2rem] bg-signal px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-offwhite">
                  Popular
                </span>
              )}
            </div>
            <p className={`mt-1 font-mono text-[11px] uppercase tracking-widest ${t.elevated ? 'text-offwhite/50' : 'text-ink/50'}`}>
              {t.tag}
            </p>
            <div className="mt-6 flex items-end gap-1">
              <span className="font-serif text-6xl italic">{t.price}</span>
              {t.price !== 'Custom' && (
                <span className={`mb-2 font-mono text-xs ${t.elevated ? 'text-offwhite/50' : 'text-ink/50'}`}>/mo</span>
              )}
            </div>

            <ul className="mt-8 flex-1 space-y-3">
              {t.features.map((f) => (
                <li key={f} className="flex items-start gap-3 font-sans text-sm">
                  <Check className={`mt-0.5 h-4 w-4 flex-shrink-0 ${t.elevated ? 'text-signal' : 'text-signal'}`} strokeWidth={3} />
                  <span className={t.elevated ? 'text-offwhite/80' : 'text-ink/70'}>{f}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <MagneticButton
                variant={t.elevated ? 'light' : 'ink'}
                href="#consult"
                className="w-full justify-center"
              >
                Book a consultation
              </MagneticButton>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

/* =================================================================
   CTA BLOCK
================================================================= */
function CTA() {
  const root = useRef(null)
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('[data-cta]', {
        y: 40, opacity: 0, duration: 0.9, ease: 'power3.out', stagger: 0.1,
        scrollTrigger: { trigger: root.current, start: 'top 80%' },
      })
    }, root)
    return () => ctx.revert()
  }, [])
  return (
    <section id="consult" ref={root} className="px-6 pb-24 md:px-16">
      <div className="mx-auto max-w-6xl overflow-hidden rounded-[3rem] bg-signal px-8 py-20 text-center text-offwhite md:px-16 md:py-28">
        <span data-cta className="font-mono text-xs uppercase tracking-[0.3em] text-offwhite/70">
          Free · 30 minutes · no pressure
        </span>
        <h2 data-cta className="mx-auto mt-5 max-w-3xl font-sans text-4xl font-bold tracking-tightest md:text-7xl">
          Ready to <span className="font-serif italic">book out the calendar?</span>
        </h2>
        <p data-cta className="mx-auto mt-5 max-w-xl font-sans text-offwhite/80">
          Tell us about your trade and your market. We’ll show you exactly where
          the booked jobs are hiding.
        </p>
        <div data-cta className="mt-9 flex justify-center">
          <MagneticButton variant="ink" href="#consult">
            Book a consultation <ArrowUpRight className="h-4 w-4" strokeWidth={2.5} />
          </MagneticButton>
        </div>
      </div>
    </section>
  )
}

/* =================================================================
   FOOTER
================================================================= */
function Footer() {
  const cols = [
    ['Services', ['Lead Engine', 'Conversion Sites', 'Always-On Social', 'Local SEO']],
    ['Company', ['Work', 'Process', 'Pricing', 'Contact']],
    ['Legal', ['Privacy', 'Terms', 'Cookies']],
  ]
  return (
    <footer className="rounded-t-[4rem] bg-ink px-6 py-20 text-offwhite md:px-16">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-2 font-sans text-2xl font-bold tracking-tightest">
            <Hammer className="h-6 w-6 text-signal" strokeWidth={2.5} /> Blue Collar Marketing
          </div>
          <p className="mt-4 max-w-xs font-sans text-sm leading-relaxed text-offwhite/50">
            Marketing built for the trades. We fill schedules for plumbers,
            electricians, HVAC, roofers, and the crews who build everything.
          </p>
          <span className="mt-6 inline-flex items-center gap-2 rounded-[2rem] border border-offwhite/15 px-4 py-2 font-mono text-[11px] uppercase tracking-widest text-offwhite/70">
            <span className="h-2 w-2 rounded-full bg-green-400 pulse-dot" />
            System Operational
          </span>
        </div>

        {cols.map(([head, items]) => (
          <div key={head}>
            <h4 className="font-mono text-[11px] uppercase tracking-[0.25em] text-offwhite/40">{head}</h4>
            <ul className="mt-5 space-y-3">
              {items.map((it) => (
                <li key={it}>
                  <a href="#" className="lift font-sans text-sm text-offwhite/70 hover:text-offwhite">
                    {it}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mx-auto mt-16 flex max-w-6xl flex-col items-center justify-between gap-4 border-t border-offwhite/10 pt-8 font-mono text-[11px] uppercase tracking-widest text-offwhite/40 md:flex-row">
        <span>© {new Date().getFullYear()} Blue Collar Marketing</span>
        <span>Built to fill schedules.</span>
      </div>
    </footer>
  )
}

/* =================================================================
   APP
================================================================= */
export default function App() {
  useEffect(() => {
    const r = requestAnimationFrame(() => ScrollTrigger.refresh())
    return () => cancelAnimationFrame(r)
  }, [])

  return (
    <div className="relative bg-paper">
      <div className="noise-overlay" />
      <Navbar />
      <Hero />
      <Ticker />
      <Features />
      <Work />
      <Philosophy />
      <Protocol />
      <Pricing />
      <CTA />
      <Footer />
    </div>
  )
}
