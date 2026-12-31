import { useEffect, useRef } from 'react'

export type BackgroundVariant =
  | 'blueprints'
  | 'geometry'
  | 'particles'
  | 'line'
  | 'light'

const MOTION_QUERY = '(prefers-reduced-motion: reduce)'

const particles = Array.from({ length: 48 }, (_, index) => {
  const x = 30 + ((index * 197) % 1400)
  const y = 40 + ((index * 131) % 880)
  const r = index % 5 === 0 ? 2.8 : index % 3 === 0 ? 2 : 1.2
  const lime = index % 4 !== 0
  return {
    x,
    y,
    r,
    lime,
    delay: (index % 7) * -1.6,
    duration: 12 + (index % 11),
    drift: index % 3 === 0 ? 26 : 0,
  }
})

const lines = Array.from({ length: 26 }, (_, index) => {
  const x1 = 60 + (index * 173) % 1340
  const y1 = 80 + (index * 97) % 760
  const length = 90 + (index % 6) * 110
  return { x1, y1, length, lime: index % 5 === 0 }
})

function Blueprints() {
  return (
    <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" role="presentation">
      <defs>
        <pattern id="bp-grid" width="80" height="80" patternUnits="userSpaceOnUse">
          <path d="M80 0H0V80" fill="none" stroke="rgba(243,245,239,0.07)" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="1440" height="900" fill="url(#bp-grid)" />
      <g className="bg-drift">
        <path
          className="bg-line-anim"
          d="M150 720V380l570-250 570 250v340M150 720h1140M330 720v-230l390-170 390 170v230"
        />
        <path
          className="bg-line-anim--alt"
          d="M150 780h1140M150 690h1140M480 380v340M960 380v340"
        />
        <path className="bg-stroke--lime" d="M120 560h220M120 580h140M1160 620h160M1160 640h110" />
        <path d="M120 720h1440M120 720v-360M1320 720v-360" className="bg-stroke" />
        <g className="bg-float" fill="none" stroke="rgba(183,227,74,0.55)">
          <path d="M0 0h24v24M1440 0h-24v24M0 900h24v-24M1440 900h-24v-24" />
          <circle cx="120" cy="180" r="34" />
          <circle cx="1320" cy="720" r="34" />
          <path d="M120 180h48M120 180v48M1320 720h48M1320 720v-48" />
        </g>
        <g fill="rgba(243,245,239,0.24)">
          <circle cx="260" cy="520" r="2" />
          <circle cx="640" cy="300" r="2" />
          <circle cx="1040" cy="560" r="2" />
          <circle cx="1180" cy="260" r="2" />
          <circle cx="840" cy="640" r="2" />
        </g>
      </g>
    </svg>
  )
}

function Geometry() {
  return (
    <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" role="presentation">
      <rect width="1440" height="900" fill="#0b1511" />
      <g className="bg-drift" strokeWidth="1">
        <g fill="none" stroke="rgba(243,245,239,0.12)">
          <rect x="120" y="180" width="420" height="300" />
          <rect x="600" y="120" width="320" height="420" />
          <rect x="1000" y="240" width="300" height="260" />
          <rect x="240" y="560" width="520" height="180" />
          <rect x="840" y="560" width="420" height="220" />
        </g>
        <g fill="none" stroke="rgba(183,227,74,0.3)">
          <path d="M120 480h540M600 330v270M1000 370h-300M240 650h520M840 670h420" />
          <path d="M330 180v300M760 120v420M1150 240v260M500 560v180M1050 560v220" />
          <path d="M120 180l420 300M600 120l320 420M1000 240l300 260M240 560l520 180M840 560l420 220" opacity="0.7" />
        </g>
        <g fill="rgba(183,227,74,0.12)" stroke="rgba(183,227,74,0.7)">
          <rect x="330" y="280" width="180" height="120" />
          <rect x="860" y="620" width="140" height="90" />
        </g>
        <g stroke="rgba(243,245,239,0.35)">
          <path d="M120 780h1200M120 780v-700M1320 780v-700" />
          <path d="M120 780h16M120 720h16M1320 780h-16M1320 720h-16" />
        </g>
      </g>
      <g className="bg-float" fill="none" stroke="rgba(183,227,74,0.24)">
        <path d="M0 640h1440M0 700h1440" />
        <path d="M720 0v900" />
      </g>
    </svg>
  )
}

function ParticleField() {
  return (
    <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" role="presentation">
      <rect width="1440" height="900" fill="#0b1511" />
      <g stroke="rgba(243,245,239,0.14)" strokeWidth="1">
        {lines.map((line, index) => (
          <line
            key={`line-${index}`}
            x1={line.x1}
            y1={line.y1}
            x2={line.x1 + line.length}
            y2={line.y1 + (index % 3 === 0 ? 40 : index % 3 === 1 ? -24 : 12)}
            opacity={index % 4 === 0 ? 0.6 : 0.4}
          />
        ))}
      </g>
      <g>
        {particles.map((particle, index) => (
          <circle
            key={`particle-${index}`}
            className="bg-particle"
            cx={particle.x}
            cy={particle.y}
            r={particle.r}
            fill={particle.lime ? '#b7e34a' : '#f3f5ef'}
            opacity="0.6"
            style={{ animationDelay: `${particle.delay}s`, animationDuration: `${particle.duration}s` }}
          />
        ))}
      </g>
      <g className="bg-float" fill="none" stroke="rgba(183,227,74,0.22)">
        <path d="M0 120h1440M0 780h1440M360 0v900M1080 0v900" />
      </g>
      <g className="bg-float" fill="none" stroke="rgba(243,245,239,0.12)">
        <circle cx="300" cy="220" r="90" />
        <circle cx="1140" cy="660" r="140" />
      </g>
    </svg>
  )
}

function LineDrawing() {
  return (
    <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" role="presentation">
      <rect width="1440" height="900" fill="#0b1511" />
      <g className="bg-drift" fill="none">
        <path
          className="bg-line-anim"
          d="M220 760V430l500-260 500 260v330M220 760h1000M420 760V470l300-150 300 150v290"
        />
        <path className="bg-line-anim--alt" d="M180 820h1080M180 740h1080M420 740v-270" />
        <path
          className="bg-stroke--lime"
          d="M220 760V430l500-260 500 260v330M220 760h1000"
        />
        <g fill="rgba(183,227,74,0.1)" stroke="rgba(183,227,74,0.6)">
          <rect x="470" y="500" width="120" height="120" />
          <rect x="760" y="500" width="120" height="120" />
          <circle cx="1180" cy="300" r="60" />
        </g>
        <g stroke="rgba(243,245,239,0.32)">
          <path d="M180 820h1080M180 820v-640M1260 820v-640" />
          <path d="M180 820h16M180 760h16M1260 820h-16M1260 760h-16" />
        </g>
      </g>
    </svg>
  )
}

function LightField() {
  return (
    <div className="bg-light-layer" aria-hidden="true">
      <span className="bg-glow bg-glow--one" />
      <span className="bg-glow bg-glow--two bg-drift--alt" />
      <span className="bg-glow bg-glow--three" />
      <span className="bg-light-grain" />
    </div>
  )
}

interface BackgroundAnimationProps {
  variant: BackgroundVariant | BackgroundVariant[]
  className?: string
}

export function BackgroundAnimation({ variant, className = '' }: BackgroundAnimationProps) {
  const ref = useRef<HTMLDivElement>(null)
  const variants = Array.isArray(variant) ? variant : [variant]

  useEffect(() => {
    const root = ref.current
    if (!root) return
    const handleVisibility = () => {
      root.classList.toggle('is-paused', document.hidden)
    }
    document.addEventListener('visibilitychange', handleVisibility)
    handleVisibility()
    return () => document.removeEventListener('visibilitychange', handleVisibility)
  }, [])

  useEffect(() => {
    const root = ref.current
    if (!root) return
    if (window.matchMedia(MOTION_QUERY).matches) return

    let frame = 0
    let scrollY = window.scrollY
    let ticking = false

    const apply = () => {
      ticking = false
      const speed = root.dataset.parallax ? 0.18 : 0.06
      root.style.setProperty('--bg-y', `${Math.round(scrollY * speed)}px`)
    }

    const onScroll = () => {
      scrollY = window.scrollY
      if (!ticking) {
        ticking = true
        frame = window.requestAnimationFrame(apply)
      }
    }

    apply()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <div
      ref={ref}
      className={`bg-fixed ${className}`.trim()}
      aria-hidden="true"
      data-background="true"
    >
      <div className="bg-layer">
        {variants.includes('blueprints') ? <Blueprints /> : null}
        {variants.includes('geometry') ? <Geometry /> : null}
        {variants.includes('particles') ? <ParticleField /> : null}
        {variants.includes('line') ? <LineDrawing /> : null}
        {variants.includes('light') ? <LightField /> : null}
      </div>
    </div>
  )
}
