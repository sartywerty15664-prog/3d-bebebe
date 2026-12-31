import { useEffect, useRef } from 'react'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

const DURATION = 22000
const PANEL_W = 170
const PANEL_H = 80

const trolleyKeys: Array<[number, number]> = [
  [0, 760], [1.6, 760], [3.0, 640], [4.4, 300], [5.6, 300], [7.0, 300], [8.6, 300], [10.0, 760],
  [11.2, 760], [12.6, 500], [14.0, 500], [15.6, 500], [17.0, 760], [18.4, 760], [19.4, 760],
]

const hookKeys: Array<[number, number]> = [
  [0, 200], [1.6, 200], [2.2, 200], [3.4, 150], [4.4, 430], [5.6, 430], [6.6, 150],
  [7.6, 200], [8.6, 200], [9.6, 430], [10.8, 430], [11.8, 150], [12.6, 200], [13.6, 200],
  [14.6, 430], [15.8, 430], [16.8, 150], [17.6, 200], [18.6, 200], [19.8, 200],
]

const trolleyX = (t: number) => {
  const keys = trolleyKeys
  if (t <= keys[0][0]) return keys[0][1]
  for (let index = 1; index < keys.length; index += 1) {
    const [time, value] = keys[index]
    if (t <= time) {
      const [prevTime, prevValue] = keys[index - 1]
      return prevValue + (value - prevValue) * ease((t - prevTime) / (time - prevTime))
    }
  }
  return keys[keys.length - 1][1]
}

const hookY = (t: number) => 200 - hookLift(t) * 180

const ease = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2)
const seg = (t: number, a: number, b: number) => Math.min(1, Math.max(0, (t - a) / (b - a)))
const ramp = (t: number, a: number, b: number) => ease(seg(t, a, b))

const hookLift = (t: number) => {
  if (t < 1.4 || t > 19.8) return 0
  const enter = Math.max(0, (t - 1.4) / 0.5)
  const exit = Math.min(1, (19.8 - t) / 0.6)
  return Math.min(1, enter * exit)
}

const PENDING_HOOKS = [
  { start: 2.2, end: 3.2 },
  { start: 6.0, end: 7.0 },
  { start: 9.4, end: 10.4 },
  { start: 13.4, end: 14.4 },
  { start: 17.0, end: 18.0 },
]

function statusFor(t: number) {
  if (t < 1.1) return 'Площадка: подготовленная зона'
  if (t < 2.2) return 'Фундамент и площадка'
  if (t < 3.3) return 'Кран на стреле'
  if (t < 4.4) return 'Трос и крюк к панели'
  if (t < 5.2) return 'Панель на подвесе'
  if (t < 6.8) return 'Подъём и перевозка'
  if (t < 8.0) return 'Опускание на место'
  if (t < 9.0) return 'Панель установлена'
  if (t < 11.0) return 'Второй ряд'
  if (t < 13.5) return 'Третий ряд'
  if (t < 16.0) return 'Фасад и проёмы'
  if (t < 18.0) return 'Крыша и итог'
  return 'Готово'
}

interface SceneNode {
  name: string
  element: SVGElement | null
}

export function ConstructionScene() {
  const svgRef = useRef<SVGSVGElement>(null)
  const statusRef = useRef<HTMLSpanElement>(null)
  const progressRef = useRef<HTMLDivElement>(null)
  const timeRef = useRef<HTMLSpanElement>(null)
  const nodesRef = useRef<Map<string, SceneNode>>(new Map())
  const rafRef = useRef<number>(0)
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    const svg = svgRef.current
    if (!svg) return
    svg.querySelectorAll('[data-scene]').forEach((element) => {
      const name = element.getAttribute('data-scene')
      if (name) nodesRef.current.set(name, { name, element: element as SVGElement })
    })

    const node = (name: string) => nodesRef.current.get(name)?.element
    const set = (name: string, attribute: string, value: string | number) => {
      node(name)?.setAttribute(attribute, String(value))
    }
    const opacity = (name: string, value: number | string) => {
      const element = node(name)
      if (element) element.setAttribute('opacity', typeof value === 'number' ? value.toFixed(4) : value)
    }
    const transform = (name: string, value: string) => {
      const element = node(name)
      if (element) element.setAttribute('transform', value)
    }

    const apply = (time: number) => {
      const trolley = Math.round(trolleyX(time))
      const hook = Math.round(hookY(time))
      const lift = hookLift(time)

      set('ground', 'stroke-dashoffset', String((1 - ramp(time, 0.05, 0.16)) * 1000))
      set('foundation', 'width', String(560 * ramp(time, 0.25, 0.5)))
      set('crane', 'opacity', String(ramp(time, 1.1, 2.0)))
      set('crane', 'transform', `translate(0 ${Math.round((1 - ramp(time, 1.1, 2.0)) * -26)})`)

      set('trolley', 'transform', `translate(${trolley} 0)`)
      set('cable', 'x1', String(trolley))
      set('cable', 'x2', String(trolley))
      set('cable', 'y2', String(200 - lift * 180))
      set('hook', 'transform', `translate(${trolley} ${200 - lift * 180})`)
      set('hook-lift', 'opacity', String(lift.toFixed(4)))

      for (const pending of PENDING_HOOKS) {
        const visible = ramp(time, pending.start, pending.start + 0.45) * (1 - ramp(time, pending.end, pending.end + 0.6))
        opacity(`hook-${pending.start.toFixed(1)}`, visible)
      }

      for (let index = 1; index <= 4; index += 1) {
        const lifted = ramp(time, 5.0 + index * 1.0, 6.0 + index * 1.0) * (1 - ramp(time, 7.4 + index * 1.0, 8.0 + index * 1.0))
        opacity(`panel-${index}`, lifted.toFixed(4))
        transform(`panel-${index}`, `translate(${trolley - 85} ${hook + 30})`)
      }

      for (let index = 1; index <= 5; index += 1) {
        const op = ramp(time, 2.0 + index * 0.32, 2.7 + index * 0.32)
        opacity(`ghost-${index}`, op.toFixed(4))
      }
      opacity('roof', ramp(time, 18.2, 19.4))
      transform('roof', `translate(${Math.round(1000 * (1 - ramp(time, 18.2, 19.4)))} 0)`)
      opacity('details', ramp(time, 19.6, 20.2))
      opacity('ground-1', ramp(time, 0.55, 1.2))
      opacity('ground-2', ramp(time, 5.4, 6.1))
      opacity('ground-3', ramp(time, 9.6, 10.3))
      opacity('ground-4', ramp(time, 13.6, 14.3))
      opacity('ground-5', ramp(time, 17.4, 18.1))

      if (statusRef.current) {
        const label = statusFor(time)
        if (statusRef.current.textContent !== label) statusRef.current.textContent = label
      }
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${String((time / (DURATION / 1000)).toFixed(4))})`
      }
      if (timeRef.current) {
        if (time < DURATION / 1000) {
          const seconds = time.toFixed(1).padStart(4, '0')
          timeRef.current.textContent = `${seconds.slice(0, 2)}:${seconds.slice(2)} / 0:22`
        } else {
          timeRef.current.textContent = '0:22 / 0:22'
        }
      }
    }

    if (reduced) {
      apply(DURATION / 1000)
      if (statusRef.current) statusRef.current.textContent = 'Готово · статичная сцена (reduced motion)'
      return
    }

    const start = performance.now()
    const tick = (now: number) => {
      const time = Math.min(DURATION / 1000, (now - start) / 1000)
      apply(time)
      if (time < DURATION / 1000) {
        rafRef.current = window.requestAnimationFrame(tick)
      } else {
        apply(DURATION / 1000)
        if (statusRef.current) statusRef.current.textContent = 'Готово'
      }
    }
    rafRef.current = window.requestAnimationFrame(tick)

    return () => window.cancelAnimationFrame(rafRef.current)
  }, [reduced])

  return (
    <div className="construction-scene" data-testid="construction-scene">
      <div className="construction-scene__frame">
        <svg
          ref={svgRef}
          className="construction-scene__svg"
          viewBox="0 0 1000 640"
          role="img"
          aria-label="Анимированная схема монтажа: фундамент, арболитовые панели, башенный кран, подъём и установка панелей, формирование стен и крыша."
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
            <linearGradient id="scene-panel" x1="0" y1="0" x2="0.3" y2="1">
              <stop offset="0" stopColor="#d8e6a8" />
              <stop offset="1" stopColor="#b3c888" />
            </linearGradient>
            <linearGradient id="scene-wall" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#f4f6ec" />
              <stop offset="1" stopColor="#d5ddbd" />
            </linearGradient>
          </defs>

          <rect width="1000" height="640" fill="url(#scene-grid)" />
          <rect width="1000" height="640" fill="url(#scene-ground)" opacity="0.75" />

          <g data-scene="ground">
            <path
              pathLength="1"
              d="M80 560h840M80 560v-20M920 560v-20M80 590h840"
              fill="none"
              stroke="rgba(243,245,239,0.3)"
              strokeWidth="2"
              strokeDasharray="1"
              strokeDashoffset="1"
            />
            <path d="M80 610h840M160 560v50M840 560v50" stroke="rgba(243,245,239,0.1)" />
          </g>

          <g>
            <rect
              data-scene="foundation"
              x="220"
              y="500"
              width="0"
              height="54"
              fill="#22332a"
              stroke="rgba(183,227,74,0.55)"
              strokeWidth="2"
            />
            <rect
                            x="220"
              y="500"
              width="0"
              height="0"
              fill="none"
            />
            <path d="M250 528h500M250 552h500M300 500v54M440 500v54M580 500v54M720 500v54" stroke="rgba(243,245,239,0.16)" />
            <rect x="270" y="330" width="460" height="190" fill="rgba(243,245,239,0.04)" stroke="rgba(243,245,239,0.18)" />
          </g>

          <g data-scene="crane" opacity="0">
            <path
              d="M900 170v380M900 170 190 205M900 170l64 34M900 170l-64 34"
              stroke="currentColor"
              strokeWidth="2.4"
            />
            <rect x="888" y="164" width="24" height="388" fill="#162d22" stroke="rgba(243,245,239,0.8)" />
            <rect x="180" y="199" width="740" height="14" fill="#162d22" stroke="rgba(243,245,239,0.8)" />
            <rect x="898" y="210" width="80" height="12" fill="#162d22" stroke="rgba(243,245,239,0.6)" />
            <rect x="930" y="222" width="46" height="54" fill="#10251d" stroke="rgba(183,227,74,0.8)" />
            <rect x="878" y="560" width="44" height="14" fill="#10251d" stroke="rgba(243,245,239,0.55)" />
            <rect x="892" y="226" width="20" height="44" fill="#0b1511" stroke="rgba(183,227,74,0.7)" />
            <path d="M180 204h740" stroke="rgba(183,227,74,0.28)" />
            <path d="M900 170v-26M886 150h28" stroke="rgba(183,227,74,0.8)" />
            <text x="890" y="330" transform="rotate(90 890 330)" fill="rgba(243,245,239,0.6)" fontSize="12" letterSpacing="2">
              БАШНЯ
            </text>
          </g>

          <g data-scene="ground-1" opacity="0">
            <Panel x={600} y={470} mode="ground" />
          </g>
          <g data-scene="ground-2" opacity="0">
            <Panel x={600} y={470} mode="ground" />
          </g>
          <g data-scene="ground-3" opacity="0">
            <Panel x={600} y={470} mode="ground" />
          </g>
          <g data-scene="ground-4" opacity="0">
            <Panel x={600} y={470} mode="ground" />
          </g>
          <g data-scene="ground-5" opacity="0">
            <Panel x={600} y={470} mode="ground" />
          </g>

          <g>
            <g data-scene="ghost-1" opacity="0">
              <Panel x={230} y={400} mode="wall" />
            </g>
            <g data-scene="ghost-2" opacity="0">
              <Panel x={410} y={400} mode="wall" />
            </g>
            <g data-scene="ghost-3" opacity="0">
              <Panel x={230} y={320} mode="wall" />
            </g>
            <g data-scene="ghost-4" opacity="0">
              <Panel x={410} y={320} mode="wall" />
            </g>
            <g data-scene="ghost-5" opacity="0">
              <Panel x={230} y={240} mode="wall" />
            </g>
          </g>

          <g data-scene="roof" opacity="0">
            <path
              d="M150 350 410 170l260 180v50l-260-198-260 198z"
              fill="#162d22"
              stroke="rgba(183,227,74,0.95)"
              strokeWidth="3"
            />
            <path d="M150 350 410 170l260 180M410 170v250M310 350v-112M510 350v-112" stroke="rgba(183,227,74,0.45)" />
            <path d="M200 356h420" stroke="rgba(243,245,239,0.55)" />
          </g>

          <g data-scene="details" opacity="0">
            <rect x="300" y="430" width="80" height="90" fill="#0b1511" stroke="rgba(183,227,74,0.9)" />
            <path d="M340 430v90M300 475h80" stroke="rgba(183,227,74,0.4)" />
            <rect x="255" y="355" width="70" height="62" fill="#0b1511" stroke="rgba(183,227,74,0.9)" />
            <rect x="540" y="355" width="70" height="62" fill="#0b1511" stroke="rgba(183,227,74,0.9)" />
            <rect x="520" y="455" width="64" height="44" fill="#0b1511" stroke="rgba(183,227,74,0.9)" />
            <path d="M255 355h70M540 355h70M520 455h64" stroke="rgba(243,245,239,0.4)" />
          </g>

          <g data-scene="trolley">
            <rect x="-30" y="146" width="60" height="16" fill="#10251d" stroke="rgba(183,227,74,0.95)" />
            <path d="M-22 162h44M-18 162v10M18 162v10" stroke="rgba(243,245,239,0.6)" />
            <circle cx="0" cy="140" r="5" fill="rgba(183,227,74,0.95)" />
          </g>

          <line
            data-scene="cable"
            x1="800"
            y1="170"
            x2="800"
            y2="200"
            stroke="rgba(243,245,239,0.9)"
            strokeWidth="2"
          />

          <g data-scene="hook">
            <path
              d="M-9 0v20a9 9 0 0 0 18 0v-16"
              fill="none"
              stroke="#b7e34a"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <rect x="-13" y="20" width="26" height="10" fill="#b7e34a" />
          </g>

          <g data-scene="hook-2.2" opacity="0">
            <path d="M0 0v14" stroke="rgba(183,227,74,0.9)" strokeWidth="2" />
          </g>
          <g data-scene="hook-6" opacity="0">
            <path d="M0 0v14" stroke="rgba(183,227,74,0.9)" strokeWidth="2" />
          </g>
          <g data-scene="hook-9.4" opacity="0">
            <path d="M0 0v14" stroke="rgba(183,227,74,0.9)" strokeWidth="2" />
          </g>
          <g data-scene="hook-13.4" opacity="0">
            <path d="M0 0v14" stroke="rgba(183,227,74,0.9)" strokeWidth="2" />
          </g>
          <g data-scene="hook-17" opacity="0">
            <path d="M0 0v14" stroke="rgba(183,227,74,0.9)" strokeWidth="2" />
          </g>

          <g data-scene="panel-1" opacity="0">
            <SuspendedPanel />
          </g>
          <g data-scene="panel-2" opacity="0">
            <SuspendedPanel />
          </g>
          <g data-scene="panel-3" opacity="0">
            <SuspendedPanel />
          </g>
          <g data-scene="panel-4" opacity="0">
            <SuspendedPanel />
          </g>

          <text x="60" y="620" fill="rgba(243,245,239,0.5)" fontSize="13" letterSpacing="2">
            АРБАЛИТ ДВ · ДЕМОНСТРАЦИЯ МОНТАЖА
          </text>
          <text x="940" y="620" textAnchor="end" fill="rgba(183,227,74,0.75)" fontSize="13" letterSpacing="2">
            0:00 → 0:22
          </text>
        </svg>

        <span className="construction-scene__corner construction-scene__corner--tl" aria-hidden="true" />
        <span className="construction-scene__corner construction-scene__corner--br" aria-hidden="true" />
      </div>

      <div className="construction-scene__status">
        <span ref={statusRef}>Площадка и фундамент</span>
        <div className="construction-scene__track" aria-hidden="true">
          <div ref={progressRef} className="construction-scene__progress" />
        </div>
        <span ref={timeRef} className="construction-scene__time">0:00 / 0:22</span>
      </div>
      <p className="construction-scene__hint">
        Демонстрационная схема: кран, стрела, трос, крюк и панель связаны одной анимацией. Панель
        поднимается, перевозится и устанавливается; после установки кран убирается. При
        prefers-reduced-motion показывается готовый дом без движения.
      </p>
    </div>
  )
}

function Panel({ x, y, mode }: { x: number; y: number; mode: 'wall' | 'ground' }) {
  const wall = mode === 'wall'
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect width={PANEL_W} height={PANEL_H} fill={wall ? 'url(#scene-wall)' : 'url(#scene-panel)'} stroke="#0b1511" strokeWidth="2.5" />
      <path d={`M0 20h${PANEL_W}M0 40h${PANEL_W}M10 0v${PANEL_H}M${PANEL_W - 10} 0v${PANEL_H}`} stroke={wall ? 'rgba(11,21,17,0.3)' : 'rgba(11,21,17,0.45)'} />
      <path d={`M0 0h${PANEL_W}`} stroke={wall ? 'rgba(183,227,74,0.9)' : 'rgba(11,21,17,0.6)'} strokeWidth="2.5" />
      <text x="16" y="54" fill="#10251d" fontSize="17" fontWeight="700" letterSpacing="1">
        КБ
      </text>
      <text x="16" y="72" fill={wall ? 'rgba(16,37,29,0.65)' : 'rgba(11,21,17,0.7)'} fontSize="10" letterSpacing="1">
        ПАНЕЛЬ · ДЕМО
      </text>
    </g>
  )
}

function SuspendedPanel() {
  return (
    <g>
      <path d={`M85 ${-PANEL_H - 20} 72 ${-PANEL_H + 4}M85 ${-PANEL_H - 20} 98 ${-PANEL_H + 4}M85 ${-PANEL_H - 20} v-8`} stroke="rgba(243,245,239,0.85)" strokeWidth="2.5" fill="none" />
      <rect width={PANEL_W} height={PANEL_H} fill="url(#scene-panel)" stroke="#0b1511" strokeWidth="2.5" />
      <path d={`M0 20h${PANEL_W}M0 40h${PANEL_W}M10 0v${PANEL_H}M${PANEL_W - 10} 0v${PANEL_H}`} stroke="rgba(11,21,17,0.4)" />
      <path d={`M0 0h${PANEL_W}`} stroke="rgba(11,21,17,0.7)" strokeWidth="2.5" />
      <text x="16" y="54" fill="#10251d" fontSize="17" fontWeight="700" letterSpacing="1">
        КБ
      </text>
      <text x="16" y="72" fill="rgba(11,21,17,0.7)" fontSize="10" letterSpacing="1">
        ПАНЕЛЬ · НА ПОДВОСЕ
      </text>
    </g>
  )
}
