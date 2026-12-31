import { useEffect, useRef, useState } from 'react'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

const W = 1000
const H = 640
const WALL_TOP = 330
const WALL_BOTTOM = 560
const BLOCK_W = 170
const BLOCK_H = 56
const COLUMNS = 4
const ROWS = 4

type BuildingStage = 'mix' | 'pour' | 'lift' | 'place' | 'build'

const craneArmX = 830
const trolleyBaseY = 170

interface Layout {
  x: number
  y: number
}

const BLOCK_LAYOUT: Layout[] = Array.from({ length: ROWS * COLUMNS }, (_, index) => {
  const row = Math.floor(index / COLUMNS)
  const col = index % COLUMNS
  return {
    x: 230 + col * (BLOCK_W + 40),
    y: WALL_BOTTOM - (row + 1) * (BLOCK_H + 18),
  }
})

const BLOCK_ORDER = Array.from({ length: ROWS }, (_, row) =>
  Array.from({ length: COLUMNS }, (_, col) => row * COLUMNS + col),
).flat()

const ease = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2)
const clamp01 = (t: number) => Math.min(1, Math.max(0, t))
const ramp = (t: number, a: number, b: number) => ease(clamp01((t - a) / (b - a)))
const lerp = (a: number, b: number, t: number) => a + (b - a) * t

interface SceneNode {
  name: string
  element: SVGElement | null
}

const STAGE_META: Array<{ id: BuildingStage; label: string }> = [
  { id: 'mix', label: 'Замешивание бетона' },
  { id: 'pour', label: 'Укладка в кассету' },
  { id: 'lift', label: 'Подъём блока краном' },
  { id: 'place', label: 'Установка блока' },
  { id: 'build', label: 'Прогрев и ОТК' },
]

function SceneArtwork({ svgRef }: { svgRef: React.RefObject<SVGSVGElement | null> }) {
  return (
    <svg
      ref={svgRef}
      className="construction-scene__svg"
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label="Анимированная схема строительства: бетон замешивается и укладывается в кассету, кран поднимает блок, блок устанавливается, стена растёт."
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        <pattern id="scene-grid" width="50" height="50" patternUnits="userSpaceOnUse">
          <path d="M50 0H0V50" fill="none" stroke="rgba(243,245,239,0.06)" strokeWidth="1" />
        </pattern>
        <linearGradient id="scene-ground" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#10251d" />
          <stop offset="1" stopColor="#0a1410" />
        </linearGradient>
        <linearGradient id="scene-block" x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0" stopColor="#dce7b4" />
          <stop offset="1" stopColor="#a9bf83" />
        </linearGradient>
        <linearGradient id="scene-cement" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e9e2d2" />
          <stop offset="1" stopColor="#b9ae97" />
        </linearGradient>
      </defs>

      <rect width={W} height={H} fill="url(#scene-grid)" />
      <rect width={W} height={H} fill="url(#scene-ground)" opacity="0.8" />

      <g>
        <rect x="200" y="556" width="620" height="44" fill="#22332a" stroke="rgba(183,227,74,0.5)" strokeWidth="2" />
        <path d="M240 578h540M240 600h540M280 556v44M420 556v44M560 556v44M700 556v44" stroke="rgba(243,245,239,0.16)" />
        <rect x="240" y="300" width="540" height="256" fill="rgba(243,245,239,0.03)" stroke="rgba(243,245,239,0.14)" />
        <text x="250" y="322" fill="rgba(243,245,239,0.45)" fontSize="11" letterSpacing="2">
          ГЕОМЕТРИЯ ПЛАНИРОВКИ ДОМА
        </text>
      </g>

      <g data-scene="crane" opacity="0">
        <path d={`M${craneArmX} 170V560M${craneArmX} 170H200`} stroke="currentColor" strokeWidth="2.4" fill="none" />
        <rect x={craneArmX - 12} y="164" width="24" height="396" fill="#162d22" stroke="rgba(243,245,239,0.8)" />
        <rect x="196" y="199" width={craneArmX - 196} height="14" fill="#162d22" stroke="rgba(243,245,239,0.8)" />
        <rect x={craneArmX - 22} y="210" width="72" height="12" fill="#162d22" stroke="rgba(243,245,239,0.6)" />
        <rect x={craneArmX + 6} y="222" width="48" height="56" fill="#10251d" stroke="rgba(183,227,74,0.8)" />
        <path d={`M${craneArmX} 170v-26M${craneArmX - 14} 150h28`} stroke="rgba(183,227,74,0.8)" />
        <text x={craneArmX - 40} y="470" fill="rgba(243,245,239,0.55)" fontSize="11" letterSpacing="2">
          БАШНЯ
        </text>
      </g>

      <g data-scene="mixer">
        <rect x="330" y="470" width="180" height="90" rx="6" fill="#162d22" stroke="rgba(183,227,74,0.55)" />
        <rect data-scene="mix-0" x="342" y="482" width="0" height="66" fill="url(#scene-cement)" opacity="0.9" />
        <path d="M330 470h180M350 470v-24h140v24" fill="none" stroke="rgba(243,245,239,0.4)" />
        <text x="340" y="448" fill="rgba(243,245,239,0.6)" fontSize="11" letterSpacing="1.5">
          БЕТОНОМЕШАЛКА
        </text>
        <g data-scene="mixer-arm" fill="none" stroke="rgba(183,227,74,0.55)">
          <path d="M420 470V430" />
          <path d="M380 430h80" />
        </g>
      </g>

      <g data-scene="form" fill="none" stroke="rgba(183,227,74,0.5)" strokeWidth="2">
        <path d="M250 560v-230M250 330h470M720 330v230M250 330l-40 30h490l-40-30" />
        <path d="M250 330v230" />
        <line data-scene="form-line" x1="300" y1="330" x2="300" y2="560" stroke="rgba(243,245,239,0.18)" />
      </g>

      <g data-scene="pour" opacity="0">
        <path d="M350 470h140" stroke="rgba(233,226,210,0.7)" strokeWidth="3" />
        <path d="M400 470v-120" stroke="rgba(233,226,210,0.35)" strokeWidth="2" strokeDasharray="6 8" />
      </g>

      {BLOCK_LAYOUT.map((_, index) => (
        <g key={`block-${index}`} data-scene={`block-${index}`} opacity="0">
          <rect
            data-scene={`hatch-${index}`}
            x={BLOCK_LAYOUT[index].x + 10}
            y={BLOCK_LAYOUT[index].y + 10}
            width={BLOCK_W - 20}
            height={BLOCK_H - 20}
            fill="none"
            stroke="rgba(183,227,74,0.6)"
            strokeWidth="1.5"
          />
          <rect
            x={BLOCK_LAYOUT[index].x}
            y={BLOCK_LAYOUT[index].y}
            width={BLOCK_W}
            height={BLOCK_H}
            fill="url(#scene-block)"
            stroke="#0b1511"
            strokeWidth="2.5"
          />
          <path
            d={`M${BLOCK_LAYOUT[index].x} ${BLOCK_LAYOUT[index].y + 18}h${BLOCK_W}M${BLOCK_LAYOUT[index].x} ${BLOCK_LAYOUT[index].y + 36}h${BLOCK_W}M${BLOCK_LAYOUT[index].x + 14} ${BLOCK_LAYOUT[index].y}v${BLOCK_H}M${BLOCK_LAYOUT[index].x + BLOCK_W - 14} ${BLOCK_LAYOUT[index].y}v${BLOCK_H}`}
            stroke="rgba(11,21,17,0.35)"
          />
          <path d={`M${BLOCK_LAYOUT[index].x} ${BLOCK_LAYOUT[index].y}h${BLOCK_W}`} stroke="rgba(11,21,17,0.75)" strokeWidth="3" />
          <text x={BLOCK_LAYOUT[index].x + 16} y={BLOCK_LAYOUT[index].y + 34} fill="#10251d" fontSize="16" fontWeight="700" letterSpacing="1">
            БЛОК {index + 1}
          </text>
          <text x={BLOCK_LAYOUT[index].x + 16} y={BLOCK_LAYOUT[index].y + 50} fill="rgba(11,21,17,0.65)" fontSize="9" letterSpacing="1">
            ПЕНОАРБОЛИТ · 3000×1200
          </text>
        </g>
      ))}

      <g data-scene="roof" opacity="0">
        <path
          d="M150 330 400 160l250 170v60l-250-198-250 198z"
          fill="#162d22"
          stroke="rgba(183,227,74,0.9)"
          strokeWidth="3"
        />
        <path d="M150 330 400 160l250 170M400 160v230M280 330v-148M520 330v-148" stroke="rgba(183,227,74,0.4)" />
        <text x="400" y="240" textAnchor="middle" fill="rgba(243,245,239,0.7)" fontSize="12" letterSpacing="2">
          КРЫША
        </text>
      </g>

      <g data-scene="details" opacity="0">
        <rect x="300" y="430" width="80" height="130" fill="#0b1511" stroke="rgba(183,227,74,0.9)" />
        <path d="M340 430v130M300 490h80" stroke="rgba(183,227,74,0.4)" />
        <rect x="240" y="350" width="70" height="80" fill="#0b1511" stroke="rgba(183,227,74,0.9)" />
        <rect x="690" y="350" width="70" height="80" fill="#0b1511" stroke="rgba(183,227,74,0.9)" />
        <path d="M240 350h70M690 350h70M240 410h70M690 410h70" stroke="rgba(243,245,239,0.35)" />
        <text x="470" y="610" fill="rgba(243,245,239,0.5)" fontSize="11" letterSpacing="1.5">
          ОТК · ГЕОМЕТРИЯ · ПРОЁМЫ
        </text>
      </g>

      <g data-scene="trolley">
        <rect x="-30" y="-10" width="60" height="18" fill="#10251d" stroke="rgba(183,227,74,0.95)" />
        <path d="M-22 8h44M-18 8v12M18 8v12" stroke="rgba(243,245,239,0.6)" />
        <circle cx="0" cy="-14" r="5" fill="rgba(183,227,74,0.95)" />
      </g>

      <line data-scene="cable" x1={craneArmX} y1="170" x2={craneArmX} y2="430" stroke="rgba(243,245,239,0.9)" strokeWidth="2" />

      <g data-scene="hook">
        <path d="M-9 0v20a9 9 0 0 0 18 0v-16" fill="none" stroke="#b7e34a" strokeWidth="4" strokeLinecap="round" />
        <rect x="-13" y="20" width="26" height="10" fill="#b7e34a" />
      </g>

      <text x="60" y="620" fill="rgba(243,245,239,0.45)" fontSize="11" letterSpacing="2">
        АРБАЛИТ ДВ · МОНТАЖ БЛОКОВ
      </text>
      <text x="940" y="620" textAnchor="end" fill="rgba(183,227,74,0.7)" fontSize="11" letterSpacing="2">
        СКРОЛЛИТЕ · МОНТАЖ
      </text>
    </svg>
  )
}

export function ConstructionScene() {
  const svgRef = useRef<SVGSVGElement>(null)
  const stageRef = useRef<HTMLSpanElement>(null)
  const progressRef = useRef<HTMLDivElement>(null)
  const percentRef = useRef<HTMLSpanElement>(null)
  const nodesRef = useRef<Map<string, SceneNode>>(new Map())
  const reduced = usePrefersReducedMotion()
  const wrapperRef = useRef<HTMLDivElement>(null)
  const [stage, setStage] = useState<BuildingStage>('mix')

  useEffect(() => {
    const svg = svgRef.current
    if (!svg) return
    const wrapper = wrapperRef.current
    if (!wrapper) return
    svg.querySelectorAll('[data-scene]').forEach((element) => {
      const name = element.getAttribute('data-scene')
      if (name) nodesRef.current.set(name, { name, element: element as SVGElement })
    })

    const node = (name: string) => nodesRef.current.get(name)?.element
    const setAttr = (name: string, attribute: string, value: string | number) => {
      node(name)?.setAttribute(attribute, String(value))
    }
    const opacity = (name: string, value: number) => {
      node(name)?.setAttribute('opacity', value.toFixed(4))
    }
    const transform = (name: string, value: string) => {
      node(name)?.setAttribute('transform', value)
    }

    const paintBlock = (index: number, progress: number) => {
      const base = index * ROWS + index * 0
      const x = BLOCK_LAYOUT[index].x
      const y = BLOCK_LAYOUT[index].y
      const incoming = Math.max(0, Math.min(1, progress))
      const settled = incoming >= 0.999
      const drop = (1 - incoming) * 260
      const squeeze = settled ? 0 : 1 - Math.sin(Math.min(1, incoming) * Math.PI) * 0.06
      const roll = (1 - incoming) * Math.sin(Math.min(1, incoming) * Math.PI) * -8

      const group = node(`block-${index}`)
      if (!group) return

      const squashed = 1 - Math.sin(Math.min(1, incoming) * Math.PI) * 0.12
      group.setAttribute('opacity', (clamp01(incoming * 1.15)).toFixed(4))
      group.setAttribute('transform', `translate(${x} ${y + drop}) rotate(${roll} ${BLOCK_W / 2} ${BLOCK_H / 2}) scale(1 ${squashed})`)

      const mixerFill = node(`mix-${index}`)
      if (mixerFill) {
        const fill = Math.max(0, Math.min(1, ramp(progress, 0, 0.35)))
        mixerFill.setAttribute('width', String(110 * fill))
      }

      const pourLine = node(`pour-${index}`)
      if (pourLine) {
        pourLine.setAttribute('opacity', String(ramp(progress, 0.28, 0.55).toFixed(4)))
      }

      if (settled) {
        const hatch = node(`hatch-${index}`)
        hatch?.setAttribute('opacity', '0.55')
      } else {
        node(`hatch-${index}`)?.setAttribute('opacity', '0')
      }
      void base
    }

    const apply = (scrollT: number) => {
      const progress = clamp01(scrollT)
      const perBlock = 1 / BLOCK_LAYOUT.length

      const total = BLOCK_LAYOUT.length
      for (let index = 0; index < total; index += 1) {
        const blockProgress = clamp01(progress * total - index * 0.55)
        paintBlock(index, blockProgress)
      }

      const mixerActive = ramp(progress, 0, perBlock * 0.9)
      opacity('crane', ramp(progress, perBlock * 0.6, perBlock * 1.2))

      const blockIndex = Math.min(BLOCK_LAYOUT.length - 1, Math.floor(progress / perBlock))
      const local = clamp01((progress - blockIndex * perBlock) / perBlock)

      const trolleyX = lerp(250, craneArmX, ramp(local, 0, 0.45))
      const trolleyY = lerp(470, trolleyBaseY, ramp(local, 0.15, 0.5))
      const hookY = lerp(trolleyY, 430, ramp(local, 0.45, 0.75))

      transform('trolley', `translate(${Math.round(trolleyX)} ${Math.round(trolleyY)})`)
      setAttr('cable', 'y2', String(Math.round(hookY)))
      transform('hook', `translate(${Math.round(trolleyX)} ${Math.round(hookY)})`)
      opacity('hook-lift', 0.6 + ramp(local, 0, 0.4) * 0.4)

      const formY = lerp(560, 330, ramp(local, 0.6, 1))
      setAttr('form', 'y1', String(Math.round(formY)))
      setAttr('form', 'y2', String(Math.round(formY + 260)))

      const current: BuildingStage =
        progress < 0.18 ? 'mix' : progress < 0.42 ? 'pour' : progress < 0.85 ? 'lift' : 'build'
      if (stageRef.current) stageRef.current.textContent = STAGE_META.find((item) => item.id === current)?.label ?? 'Строительство'
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${progress.toFixed(4)})`
      if (percentRef.current) percentRef.current.textContent = `${Math.round(progress * 100)}%`
    }

    if (reduced) {
      apply(1)
      return
    }

    const scroller = () => {
      const rect = wrapper.getBoundingClientRect()
      const viewport = window.innerHeight
      const start = rect.top - viewport
      const end = rect.bottom
      const travel = Math.max(end - start, 1)
      const raw = (viewport - rect.top) / travel
      apply(clamp01(raw))
    }

    let frame = 0
    const onScroll = () => {
      if (frame) return
      frame = window.requestAnimationFrame(() => {
        frame = 0
        scroller()
      })
    }

    scroller()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) window.cancelAnimationFrame(frame)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced])

  return (
    <div
      ref={wrapperRef}
      className={`construction-scene${reduced ? ' construction-scene--static' : ' construction-scene--scroll'}`}
      data-testid="construction-scene"
    >
      {reduced ? null : <div className="construction-scene__spacer" aria-hidden="true">
        <div className="construction-scene__frame">
          <SceneArtwork svgRef={svgRef} />
        </div>
        <div className="construction-scene__status">
          <span ref={stageRef}>Замешивание бетона</span>
          <div className="construction-scene__track" aria-hidden="true">
            <div ref={progressRef} className="construction-scene__progress" />
          </div>
          <span ref={percentRef} className="construction-scene__time">0%</span>
        </div>
        <p className="construction-scene__hint">
          Схема монтажа: на каждом прокруте бетон замешивается в миксере, укладывается в кассету,
          кран поднимает блок и ставит его на стену. При сокращении движения показывается
          готовый дом.
        </p>
      </div>}
    </div>
  )
}
