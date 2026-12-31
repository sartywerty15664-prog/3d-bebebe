import { useId } from 'react'

interface ProjectArtProps {
  variant: number
  label: string
  className?: string
  caption?: string
}

const variants = [1, 2, 3, 4, 5, 6]

function HouseShape({ variant }: { variant: number }) {
  switch (variant) {
    case 2:
      return (
        <>
          <rect x="220" y="250" width="380" height="270" fill="url(#art-wall)" stroke="rgba(243,245,239,0.72)" strokeWidth="2" />
          <path d="M195 258 410 105l215 153" fill="#162d22" stroke="rgba(183,227,74,0.85)" strokeWidth="2.5" />
          <path d="M220 390h380M220 390v-70" stroke="rgba(243,245,239,0.35)" />
          <rect x="260" y="290" width="58" height="52" fill="rgba(183,227,74,0.14)" stroke="rgba(183,227,74,0.75)" />
          <rect x="370" y="290" width="58" height="52" fill="rgba(183,227,74,0.14)" stroke="rgba(183,227,74,0.75)" />
          <rect x="500" y="290" width="58" height="52" fill="rgba(183,227,74,0.14)" stroke="rgba(183,227,74,0.75)" />
          <rect x="375" y="450" width="70" height="120" fill="rgba(11,21,17,0.55)" stroke="rgba(183,227,74,0.65)" />
          <path d="M395 450v120M425 450v120M375 510h70" stroke="rgba(243,245,239,0.35)" />
        </>
      )
    case 3:
      return (
        <>
          <rect x="170" y="330" width="350" height="230" fill="url(#art-wall)" stroke="rgba(243,245,239,0.72)" strokeWidth="2" />
          <path d="M145 338 345 150l200 188" fill="#162d22" stroke="rgba(183,227,74,0.85)" strokeWidth="2.5" />
          <rect x="520" y="420" width="210" height="140" fill="url(#art-wall)" stroke="rgba(243,245,239,0.72)" strokeWidth="2" />
          <path d="M520 420h210M520 490h210M560 420v140M670 420v140" stroke="rgba(243,245,239,0.35)" />
          <path d="M500 330v190M520 420l-20 90" stroke="rgba(183,227,74,0.6)" />
          <rect x="230" y="390" width="70" height="170" fill="rgba(11,21,17,0.5)" stroke="rgba(183,227,74,0.6)" />
          <rect x="270" y="380" width="50" height="45" fill="rgba(183,227,74,0.14)" stroke="rgba(183,227,74,0.75)" />
        </>
      )
    case 4:
      return (
        <>
          <rect x="250" y="340" width="340" height="210" fill="url(#art-wall)" stroke="rgba(243,245,239,0.72)" strokeWidth="2" />
          <path d="M225 348 420 165l195 183" fill="#162d22" stroke="rgba(183,227,74,0.85)" strokeWidth="2.5" />
          <path d="M210 470h450M230 430h390" stroke="rgba(183,245,239,0.55)" />
          <rect x="390" y="420" width="80" height="150" fill="rgba(11,21,17,0.55)" stroke="rgba(183,227,74,0.65)" />
          <rect x="290" y="390" width="55" height="45" fill="rgba(183,227,74,0.14)" stroke="rgba(183,227,74,0.75)" />
          <rect x="480" y="390" width="55" height="45" fill="rgba(183,227,74,0.14)" stroke="rgba(183,227,74,0.75)" />
          <path d="M250 550v40M590 550v40" stroke="rgba(243,245,239,0.35)" />
        </>
      )
    case 5:
      return (
        <>
          <rect x="190" y="270" width="330" height="250" fill="url(#art-wall)" stroke="rgba(243,245,239,0.72)" strokeWidth="2" />
          <path d="M165 278 355 110l190 168" fill="#162d22" stroke="rgba(183,227,74,0.85)" strokeWidth="2.5" />
          <rect x="520" y="410" width="210" height="160" fill="url(#art-wall)" stroke="rgba(243,245,239,0.72)" strokeWidth="2" />
          <path d="M520 410h210M520 490h210" stroke="rgba(243,245,239,0.35)" />
          <rect x="590" y="450" width="90" height="120" fill="rgba(11,21,17,0.6)" stroke="rgba(183,227,74,0.65)" />
          <path d="M610 450v120M660 450v120M590 510h90" stroke="rgba(243,245,239,0.35)" />
          <rect x="260" y="330" width="70" height="55" fill="rgba(183,227,74,0.14)" stroke="rgba(183,227,74,0.75)" />
          <rect x="390" y="330" width="70" height="55" fill="rgba(183,227,74,0.14)" stroke="rgba(183,227,74,0.75)" />
        </>
      )
    case 6:
      return (
        <>
          <rect x="150" y="300" width="330" height="250" fill="url(#art-wall)" stroke="rgba(243,245,239,0.72)" strokeWidth="2" />
          <path d="M120 308 315 145l195 163" fill="#162d22" stroke="rgba(183,227,74,0.85)" strokeWidth="2.5" />
          <rect x="480" y="430" width="250" height="150" fill="url(#art-wall)" stroke="rgba(243,245,239,0.72)" strokeWidth="2" />
          <path d="M465 438l150-110 160 110" fill="#162d22" stroke="rgba(183,227,74,0.85)" strokeWidth="2.5" />
          <path d="M480 505h250M480 575h250M540 430v150M680 430v150" stroke="rgba(243,245,239,0.35)" />
          <rect x="240" y="370" width="70" height="180" fill="rgba(11,21,17,0.5)" stroke="rgba(183,227,74,0.6)" />
          <rect x="280" y="360" width="50" height="45" fill="rgba(183,227,74,0.14)" stroke="rgba(183,227,74,0.75)" />
          <rect x="550" y="470" width="80" height="110" fill="rgba(11,21,17,0.5)" stroke="rgba(183,227,74,0.6)" />
        </>
      )
    default:
      return (
        <>
          <rect x="230" y="320" width="340" height="220" fill="url(#art-wall)" stroke="rgba(243,245,239,0.72)" strokeWidth="2" />
          <path d="M200 330 400 145l200 185" fill="#162d22" stroke="rgba(183,227,74,0.85)" strokeWidth="2.5" />
          <rect x="370" y="410" width="70" height="130" fill="rgba(11,21,17,0.55)" stroke="rgba(183,227,74,0.65)" />
          <rect x="270" y="370" width="60" height="50" fill="rgba(183,227,74,0.14)" stroke="rgba(183,227,74,0.75)" />
          <rect x="480" y="370" width="60" height="50" fill="rgba(183,227,74,0.14)" stroke="rgba(183,227,74,0.75)" />
          <rect x="520" y="210" width="28" height="60" fill="rgba(243,245,239,0.1)" stroke="rgba(243,245,239,0.45)" />
        </>
      )
  }
}

export function ProjectArt({ variant, label, className = '', caption }: ProjectArtProps) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '')
  const safeVariant = variants.includes(variant) ? variant : 1

  return (
    <figure className={`project-art ${className}`.trim()}>
      <svg
        viewBox="0 0 800 600"
        role="img"
        aria-label={label}
        preserveAspectRatio="xMidYMid slice"
        focusable="false"
      >
        <defs>
          <linearGradient id={`art-sky-${uid}`} x1="0" y1="0" x2="0.7" y2="1">
            <stop offset="0" stopColor="#0d1d15" />
            <stop offset="0.55" stopColor="#10251d" />
            <stop offset="1" stopColor="#0a1410" />
          </linearGradient>
          <linearGradient id="art-wall" x1="0" y1="0" x2="0.4" y2="1">
            <stop offset="0" stopColor="#f3f5ef" stopOpacity="0.13" />
            <stop offset="1" stopColor="#f3f5ef" stopOpacity="0.035" />
          </linearGradient>
          <pattern id={`art-grid-${uid}`} width="50" height="50" patternUnits="userSpaceOnUse">
            <path d="M50 0H0V50" fill="none" stroke="rgba(243,245,239,0.06)" strokeWidth="1" />
          </pattern>
          <linearGradient id={`art-veil-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0.55" stopColor="#0b1511" stopOpacity="0" />
            <stop offset="1" stopColor="#0b1511" stopOpacity="0.78" />
          </linearGradient>
        </defs>

        <rect width="800" height="600" fill={`url(#art-sky-${uid})`} />
        <rect width="800" height="600" fill={`url(#art-grid-${uid})`} />

        <circle cx="650" cy="150" r="96" fill="rgba(183,227,74,0.08)" />
        <circle cx="650" cy="150" r="52" fill="rgba(183,227,74,0.16)" />
        <circle cx="650" cy="150" r="52" fill="none" stroke="rgba(183,227,74,0.45)" />

        <g fill="rgba(243,245,239,0.035)" stroke="rgba(243,245,239,0.14)">
          <rect x="60" y="480" width="120" height="90" />
          <rect x="670" y="470" width="150" height="100" />
          <rect x="120" y="520" width="240" height="50" />
        </g>

        <rect x="0" y="520" width="800" height="80" fill="#0a1410" />
        <path d="M0 520h800" stroke="rgba(243,245,239,0.35)" />
        <path d="M0 540h800M0 560h800" stroke="rgba(243,245,239,0.08)" />

        <g>
          <HouseShape variant={safeVariant} />
          <path d="M60 560h680" stroke="rgba(183,227,74,0.35)" />
          <path d="M60 560h-18M740 560h18M60 540v-20M60 580v-20M740 540v-20M740 580v-20" stroke="rgba(183,227,74,0.45)" />
          <path d="M120 240v380M120 240l-24 24M120 240l24 24" stroke="rgba(243,245,239,0.28)" />
          <path d="M700 240v380M700 240l-24 24M700 240l24 24" stroke="rgba(243,245,239,0.28)" />
          <path d="M120 520h160M620 520h160" stroke="rgba(183,227,74,0.3)" />
        </g>

        <g fill="rgba(243,245,239,0.42)" fontFamily="Golos Text, system-ui, sans-serif" fontSize="13" letterSpacing="2.4">
          <text x="48" y="548">ПРОЕКТ · 0{safeVariant}</text>
          <text x="610" y="548">АРБАЛИТ ДВ</text>
        </g>

        <rect width="800" height="600" fill={`url(#art-veil-${uid})`} pointerEvents="none" />
        <rect x="18" y="18" width="764" height="564" fill="none" stroke="rgba(183,227,74,0.28)" />
        <path d="M18 44V18h26M782 18v26h-26M18 556v26h26M782 582v-26h-26" stroke="rgba(183,227,74,0.45)" />
      </svg>
      {caption ? <figcaption>{caption}</figcaption> : null}
    </figure>
  )
}
