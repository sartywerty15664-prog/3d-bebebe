import { useEffect, useRef } from 'react'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

const DURATION = 21000

const trolleyKeys: Array<[number, number]> = [
  [0, 760], [0.7, 680], [1.3, 680], [2.1, 680], [3.3, 295], [4.3, 295],
  [5.0, 680], [5.7, 680], [6.5, 680], [7.7, 465], [8.7, 465], [9.4, 680],
  [10.1, 680], [10.9, 680], [12.1, 295], [13.1, 295], [13.8, 680], [14.6, 680],
  [15.4, 680], [16.6, 465], [17.6, 465], [18.3, 465],
]

const hookKeys: Array<[number, number]> = [
  [0, 200], [0.7, 200], [1.3, 420], [2.1, 200], [3.3, 200], [4.3, 370],
  [5.0, 370], [5.7, 420], [6.5, 200], [7.7, 200], [8.7, 370], [9.4, 370],
  [10.1, 420], [10.9, 200], [12.1, 200], [13.1, 290], [13.8, 290],
  [14.6, 420], [15.4, 200], [16.6, 200], [17.6, 290], [18.3, 290],
]

const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value))
const seg = (t: number, a: number, b: number) => clamp((t - a) / (b - a))
const ease = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2)
const ramp = (t: number, a: number, b: number) => ease(seg(t, a, b))

function interp(t: number, keys: Array<[number, number]>) {
  if (t <= keys[0][0]) return keys[0][1]
  for (let index = 1; index < keys.length; index += 1) {
    const [time, value] = keys[index]
    if (t <= time) {
      const prev = keys[index - 1]
      return prev[1] + (value - prev[1]) * ease(seg(t, prev[0], time))
    }
  }
  return keys[keys.length - 1][1]
}

function statusFor(t: number) {
  if (t < 1.0) return 'Площадка и фундамент'
  if (t < 2.0) return 'Панель на площадке'
  if (t < 4.4) return 'Подъём и перевозка'
  if (t < 5.0) return 'Установка панели'
  if (t < 6.6) return 'Кран возвращается'
  if (t < 9.5) return 'Следующая панель'
  if (t < 13.8) return 'Монтаж верхнего ряда'
  if (t < 18.4) return 'Закрывающая панель'
  if (t < 20.0) return 'Крыша'
  if (t < 21.0) return 'Окна и итог'
  return 'Готово'
}

export function ConstructionScene() {
  const svgRef = useRef<SVGSVGElement>(null)
  const statusRef = useRef<HTMLSpanElement>(null)
  const progressRef = useRef<HTMLDivElement>(null)
  const nodesRef = useRef<Map<string, Element>>(new Map())
  const rafRef = useRef<number>(0)
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    const svg = svgRef.current
    if (!svg) return
    svg.querySelectorAll('[data-anim]').forEach((element) => {
      const name = element.getAttribute('data-anim')
      if (name) nodesRef.current.set(name, element)
    })

    const node = (name: string) => nodesRef.current.get(name)
    const set = (name: string, attribute: string, value: string | number) => {
      node(name)?.setAttribute(attribute, String(value))
    }

    const apply = (t: number) => {
      const trolley = interp(t, trolleyKeys)
      const hook = interp(t, hookKeys)

      set('ground', 'stroke-dashoffset', String(1 - ramp(t, 0, 0.08)))
      set('foundation-width', 'width', String(430 * ramp(t, 0.02, 0.14)))
      set('crane', 'opacity', String(ramp(t, 0.3, 1.1)))

      set('trolley', 'transform', `translate(${trolley} 0)`)
      set('cable-x1', 'x1', trolley)
      set('cable-x2', 'x2', trolley)
      set('cable-y2', 'y2', hook)
      set('hook', 'transform', `translate(${trolley} ${hook})`)

      const suspended = (inStart: number, inEnd: number, outStart: number, outEnd: number) =>
        ramp(t, inStart, inEnd) * (1 - ramp(t, outStart, outEnd))

      set('susp1', 'opacity', String(suspended(1.3, 1.9, 4.3, 5.0)))
      set('susp2', 'opacity', String(suspended(5.7, 6.3, 8.7, 9.4)))
      set('susp3', 'opacity', String(suspended(10.1, 10.7, 13.1, 13.8)))
      set('susp4', 'opacity', String(suspended(14.6, 15.2, 17.6, 18.3)))

      set('susp1', 'transform', `translate(${trolley - 85} ${hook + 20})`)
      set('susp2', 'transform', `translate(${trolley - 85} ${hook + 20})`)
      set('susp3', 'transform', `translate(${trolley - 85} ${hook + 20})`)
      set('susp4', 'transform', `translate(${trolley - 85} ${hook + 20})`)

      set('ghost1', 'opacity', String(ramp(t, 4.3, 5.0)))
      set('ghost2', 'opacity', String(ramp(t, 8.7, 9.4)))
      set('ghost3', 'opacity', String(ramp(t, 13.1, 13.8)))
      set('ghost4', 'opacity', String(ramp(t, 17.6, 18.3)))

      const ground = (inStart: number, inEnd: number, outStart: number, outEnd: number) => {
        const opacity = ramp(t, inStart, inEnd) * (1 - ramp(t, outStart, outEnd))
        set(`ground-${inStart}`, 'opacity', String(opacity))
        set(`ground-${inStart}`, 'transform', `translate(0 ${Math.round((1 - ramp(t, inStart, inEnd)) * -30)})`)
      }

      ground(0.8, 1.4, 1.9, 2.3)
      ground(5.5, 6.1, 6.3, 6.9)
      ground(9.0, 9.6, 10.0, 10.4)
      ground(13.2, 13.8, 14.1, 14.5)

      const roofEase = ease(seg(t, 18.3, 19.8))
      set('roof', 'transform', `translate(${Math.round(1000 * (1 - roofEase))} 0)`)
      set('roof', 'opacity', String(ramp(t, 18.3, 19.8)))
      set('details', 'opacity', String(ramp(t, 20.0, 20.8)))

      if (statusRef.current) {
        const label = statusFor(t)
        if (statusRef.current.textContent !== label) statusRef.current.textContent = label
      }
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${String(clamp(t / (DURATION / 1000)))})`
      }
    }

    if (reduced) {
      apply(DURATION / 1000)
      if (statusRef.current) statusRef.current.textContent = 'Готово · статичная сцена'
      return
    }

    const start = performance.now()
    const tick = (now: number) => {
      const elapsed = now - start
      const t = Math.min(DURATION / 1000, elapsed / 1000)
      apply(t)
      if (elapsed < DURATION) {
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
    <div className="construction-scene">
      <div className="construction-scene__frame">
        <svg
          ref={svgRef}
          viewBox="0 0 900 600"
          role="img"
          aria-label="Анимированная схема монтажа: фундамент, арболитовые панели, стойкий кран, подъём панели, монтаж стен, крыша и окна."
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <pattern id="scene-grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M40 0H0V40" fill="none" stroke="rgba(243,245,239,0.055)" strokeWidth="1" />
            </pattern>
            <linearGradient id="scene-ground" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#0e1b15" />
              <stop offset="1" stopColor="#0a1410" />
            </linearGradient>
            <linearGradient id="scene-panel" x1="0" y1="0" x2="0.4" y2="1">
              <stop offset="0" stopColor="#c9d89a" />
              <stop offset="1" stopColor="#a8bb7c" />
            </linearGradient>
            <linearGradient id="scene-wall" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#e6e9da" />
              <stop offset="1" stopColor="#cfd6c1" />
            </linearGradient>
          </defs>

          <rect width="900" height="600" fill="url(#scene-grid)" />
          <rect width="900" height="600" fill="url(#scene-ground)" opacity="0.72" />

          <g data-anim="ground">
            <path
              pathLength="1"
              d="M60 520h780M60 520v-18M840 520v-18M60 540h780"
              fill="none"
              stroke="rgba(243,245,239,0.28)"
              strokeWidth="1.5"
              strokeDasharray="1"
              strokeDashoffset="1"
            />
            <path d="M60 560h780M120 540v40M780 540v40" stroke="rgba(243,245,239,0.1)" />
          </g>

          <g>
            <rect
              data-anim="foundation-width"
              x="150"
              y="468"
              width="0"
              height="52"
              fill="#22332a"
              stroke="rgba(183,227,74,0.4)"
              strokeWidth="1.5"
            />
            <path d="M170 490h390M170 510h390M260 468v52M420 468v52M560 468v52" stroke="rgba(243,245,239,0.12)" />
            <rect x="190" y="300" width="380" height="170" fill="rgba(243,245,239,0.035)" stroke="rgba(243,245,239,0.16)" />
          </g>

          <g data-anim="crane" opacity="0">
            <path d="M809 146v374M809 146 220 176M809 146l58 30M809 146l-58 30" stroke="currentColor" strokeWidth="2" />
            <rect x="798" y="140" width="22" height="384" fill="#162d22" stroke="rgba(243,245,239,0.65)" />
            <rect x="140" y="136" width="700" height="12" fill="#162d22" stroke="rgba(243,245,239,0.65)" />
            <rect x="818" y="148" width="70" height="10" fill="#162d22" stroke="rgba(243,245,239,0.5)" />
            <rect x="852" y="158" width="38" height="46" fill="#10251d" stroke="rgba(183,227,74,0.6)" />
            <rect x="792" y="512" width="34" height="12" fill="#10251d" stroke="rgba(243,245,239,0.4)" />
            <rect x="800" y="160" width="18" height="34" fill="#0b1511" stroke="rgba(183,227,74,0.55)" />
            <path d="M140 142h700" stroke="rgba(183,227,74,0.25)" />
            <path d="M809 146v-24M795 126h28" stroke="rgba(183,227,74,0.55)" />
          </g>

          <g>
            <g data-anim="ground-0.8" opacity="0">
              <Panel x={595} y={440} mode="ground" />
            </g>
            <g data-anim="ground-5.5" opacity="0">
              <Panel x={595} y={440} mode="ground" />
            </g>
            <g data-anim="ground-9" opacity="0">
              <Panel x={595} y={440} mode="ground" />
            </g>
            <g data-anim="ground-13.2" opacity="0">
              <Panel x={595} y={440} mode="ground" />
            </g>
          </g>

          <g>
            <g data-anim="ghost1" opacity="0">
              <Panel x={210} y={390} mode="wall" />
            </g>
            <g data-anim="ghost2" opacity="0">
              <Panel x={380} y={390} mode="wall" />
            </g>
            <g data-anim="ghost3" opacity="0">
              <Panel x={210} y={310} mode="wall" />
            </g>
            <g data-anim="ghost4" opacity="0">
              <Panel x={380} y={310} mode="wall" />
            </g>
          </g>

          <g data-anim="roof" opacity="0">
            <path
              d="M135 340 380 158l245 182v46l-245-196-245 196z"
              fill="#162d22"
              stroke="rgba(183,227,74,0.9)"
              strokeWidth="2.5"
            />
            <path d="M135 340 380 158l245 182M380 158v250M230 340v-96M530 340v-96" stroke="rgba(183,227,74,0.4)" />
            <path d="M180 344h400" stroke="rgba(243,245,239,0.5)" />
          </g>

          <g data-anim="details" opacity="0">
            <rect x="242" y="400" width="62" height="70" fill="#0b1511" stroke="rgba(183,227,74,0.8)" />
            <path d="M273 400v70M242 435h62" stroke="rgba(183,227,74,0.35)" />
            <rect x="228" y="326" width="60" height="54" fill="#0b1511" stroke="rgba(183,227,74,0.8)" />
            <rect x="488" y="326" width="60" height="54" fill="#0b1511" stroke="rgba(183,227,74,0.8)" />
            <rect x="462" y="408" width="54" height="40" fill="#0b1511" stroke="rgba(183,227,74,0.8)" />
            <path d="M230 326h56M490 326h56M464 408h50" stroke="rgba(243,245,239,0.35)" />
          </g>

          <g>
            <g data-anim="trolley">
              <rect x="-28" y="128" width="56" height="14" fill="#10251d" stroke="rgba(183,227,74,0.8)" />
              <path d="M-20 142h40M-16 142v8M16 142v8" stroke="rgba(243,245,239,0.5)" />
              <circle cx="0" cy="122" r="4" fill="rgba(183,227,74,0.8)" />
            </g>
            <line
              data-anim="cable"
              x1="680" y1="146" x2="680" y2="200"
              stroke="rgba(243,245,239,0.75)"
              strokeWidth="1.5"
            />
            <g data-anim="hook">
              <path
                d="M-8 0v18a8 8 0 0 0 16 0v-14"
                fill="none"
                stroke="#b7e34a"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <rect x="-11" y="18" width="22" height="7" fill="#b7e34a" />
            </g>
          </g>

          <g data-anim="susp1" opacity="0">
            <SuspendedPanel />
          </g>
          <g data-anim="susp2" opacity="0">
            <SuspendedPanel />
          </g>
          <g data-anim="susp3" opacity="0">
            <SuspendedPanel />
          </g>
          <g data-anim="susp4" opacity="0">
            <SuspendedPanel />
          </g>

          <text x="36" y="574" fill="rgba(243,245,239,0.42)" fontSize="11" letterSpacing="1.8">
            АРБАЛИТ ДВ · ДЕМОНСТРАЦИЯ МОНТАЖА
          </text>
          <text x="864" y="574" textAnchor="end" fill="rgba(183,227,74,0.6)" fontSize="11" letterSpacing="1.8">
            00 → 21 С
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
        <span className="construction-scene__time">0:00 / 0:21</span>
      </div>
      <p className="construction-scene__hint">
        Демонстрационная анимация: кран, трос, крюк и панель связаны одной схемой. Проигрывается
        один раз; при настройке reduced-motion показывается готовый дом.
      </p>
    </div>
  )
}

function Panel({ x, y, mode }: { x: number; y: number; mode: 'wall' | 'ground' }) {
  const wall = mode === 'wall'
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect width="170" height="80" fill={wall ? 'url(#scene-wall)' : 'url(#scene-panel)'} stroke="#0b1511" strokeWidth="2" />
      <path d="M0 20h170M0 40h170M10 0v80M160 0v80" stroke={wall ? 'rgba(11,21,17,0.28)' : 'rgba(11,21,17,0.35)'} />
      <path d="M0 0h170" stroke={wall ? 'rgba(183,227,74,0.75)' : 'rgba(11,21,17,0.55)'} strokeWidth="2" />
      <text x="14" y="52" fill={wall ? '#10251d' : '#10251d'} fontSize="16" fontWeight="700" letterSpacing="1">
        КБ
      </text>
      <text x="14" y="70" fill={wall ? 'rgba(16,37,29,0.6)' : 'rgba(11,21,17,0.6)'} fontSize="9" letterSpacing="1">
        ПАНЕЛЬ · ДЕМО
      </text>
    </g>
  )
}

function SuspendedPanel() {
  return (
    <g>
      <path d="M85 -20 72 -2M85 -20 98 -2M85 -20v-6" stroke="rgba(243,245,239,0.7)" strokeWidth="1.5" />
      <rect width="170" height="80" fill="url(#scene-panel)" stroke="#0b1511" strokeWidth="2" />
      <path d="M0 20h170M0 40h170M10 0v80M160 0v80" stroke="rgba(11,21,17,0.35)" />
      <path d="M0 0h170" stroke="rgba(11,21,17,0.65)" strokeWidth="2" />
      <text x="14" y="52" fill="#10251d" fontSize="16" fontWeight="700" letterSpacing="1">
        КБ
      </text>
      <text x="14" y="70" fill="rgba(11,21,17,0.65)" fontSize="9" letterSpacing="1">
        ПАНЕЛЬ · НА ПОДВОСЕ
      </text>
    </g>
  )
}