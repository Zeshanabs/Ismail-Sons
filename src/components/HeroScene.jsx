import { useEffect, useId, useRef, useState } from 'react'
import { SITE } from '../data/site'
import './HeroScene.css'

// Animated background for the home hero: a building goes up in brick and concrete,
// is finished floor by floor, then evening falls and it lights up with the company name, then the story starts again.
// Behind it: Margalla Hills and Faisal Mosque at sunset.
// Decorative only (aria-hidden). "Reduce motion" users see the finished building, still.

const GROUND = 700
const FLOORS = 5
const FH = 60 // floor height
const BX = 1175 // building left
const BW = 300 // building width
const HOLD = 7 // steps the finished building stays
const LAST = FLOORS * 2 + HOLD

// The side wall recedes to the left in perspective towards an eye level of y = 650.
const DEPTH = 82
const back = (y, u) => y + (650 - y) * 0.17 * u
/** Four-sided patch on the side wall: u runs 0 (front corner) to 1 (far corner). */
const side = (u0, u1, y0, y1) => `M${BX - DEPTH * u0} ${back(y0, u0)} L${BX - DEPTH * u1} ${back(y0, u1)} L${BX - DEPTH * u1} ${back(y1, u1)} L${BX - DEPTH * u0} ${back(y1, u0)} Z`

function useReducedMotion() {
  const [r, setR] = useState(() => typeof window !== 'undefined' && !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)
  useEffect(() => {
    const m = window.matchMedia?.('(prefers-reduced-motion: reduce)')
    if (!m) return
    const on = () => setR(m.matches)
    m.addEventListener?.('change', on)
    return () => m.removeEventListener?.('change', on)
  }, [])
  return r
}

// deterministic pseudo-random so the skyline is the same on every load
const rnd = (i) => { const x = Math.sin(i * 999) * 10000; return x - Math.floor(x) }
const CITY = Array.from({ length: 34 }, (_, i) => {
  const w = 34 + Math.round(rnd(i) * 40)
  const h = 40 + Math.round(rnd(i + 50) * 85)
  return { x: i * 48 - 20, w, h }
})

const ridge = (base, amp, seed) => {
  let d = `M-40 ${base}`
  for (let x = -40; x <= 1640; x += 20) {
    const y = base - amp * (0.5 + 0.28 * Math.sin(x / 170 + seed) + 0.16 * Math.sin(x / 61 + seed * 2.3) + 0.07 * Math.sin(x / 23 + seed * 5))
    d += ` L${x} ${y.toFixed(1)}`
  }
  return `${d} L1640 800 L-40 800 Z`
}
const HILLS = [ridge(575, 95, 0.6), ridge(612, 80, 2.4), ridge(650, 62, 4.4)]

function Worker({ x, delay = 0, dur = 9, color = '#e8e2cf', carry = true }) {
  return (
    <g transform={`translate(${x} ${GROUND})`}>
      <g className="hx-walk" style={{ animationDuration: `${dur}s`, animationDelay: `${delay}s` }}>
        <g className="hx-bob" style={{ animationDelay: `${delay}s` }}>
          {carry && <rect x="-9" y="-50" width="18" height="7" rx="1" fill="#a4532f" stroke="#6f2f17" strokeWidth=".8" />}
          {carry && <line x1="-7" y1="-46" x2="7" y2="-46" stroke="#6f2f17" strokeWidth=".6" />}
          <circle cx="0" cy="-37" r="5" fill="#b07a55" />
          <path d="M-4.5 -40 Q0 -46 4.5 -40" fill="#f3f0e6" />
          <path d="M-6 -31 L6 -31 L7 -12 L-7 -12 Z" fill={color} />
          {carry && <path d="M-5 -29 L-8 -45 M5 -29 L8 -45" stroke={color} strokeWidth="2.6" strokeLinecap="round" />}
        </g>
        <path d="M-3 -12 L-5 0" stroke="#d9d2bd" strokeWidth="3" strokeLinecap="round" className="hx-leg-a" style={{ animationDelay: `${delay}s` }} />
        <path d="M3 -12 L5 0" stroke="#d9d2bd" strokeWidth="3" strokeLinecap="round" className="hx-leg-b" style={{ animationDelay: `${delay}s` }} />
      </g>
    </g>
  )
}

function Truck({ night }) {
  // An original, generic truck in the colourful Pakistani "truck art" style.
  const wheel = (cx) => (
    <g transform={`translate(${cx} 0)`}>
      <circle r="15" fill="#151a17" />
      <circle r="7" fill="#c9c3b0" />
      <g className="hx-wheel"><path d="M-7 0 H7 M0 -7 V7" stroke="#3a3a33" strokeWidth="2" /></g>
    </g>
  )
  return (
    <g className="hx-truck">
      <path d="M200 -32 L370 -20 L370 2 L200 -26 Z" fill="#ffeeb5" className="hx-dusk" style={{ opacity: night ? .28 : 0 }} />
      {/* dust puffs */}
      <g className="hx-dust">
        <circle cx="-10" cy="-8" r="9" /><circle cx="-26" cy="-14" r="12" /><circle cx="-46" cy="-10" r="10" />
      </g>
      {/* cargo body with painted panels */}
      <rect x="0" y="-78" width="140" height="58" rx="3" fill="#1d6b3a" stroke="#d9a928" strokeWidth="2" />
      {['#d94f3d', '#f2c230', '#2f7fd1', '#e86fa6', '#f2c230'].map((c, i) => (
        <rect key={i} x="4" y={-74 + i * 10} width="132" height="5" fill={c} opacity=".9" />
      ))}
      {[14, 38, 62, 86, 110].map((cx) => <circle key={cx} cx={cx + 8} cy="-44" r="4.5" fill="#fff4d0" stroke="#d94f3d" strokeWidth="2" />)}
      {/* bricks load */}
      <rect x="6" y="-92" width="128" height="14" fill="#a4532f" />
      <path d="M6 -85 H134 M22 -92 V-85 M54 -92 V-85 M86 -92 V-85 M118 -92 V-85 M38 -85 V-78 M70 -85 V-78 M102 -85 V-78" stroke="#6f2f17" strokeWidth="1" />
      {/* cab */}
      <path d="M140 -20 L140 -70 L178 -70 L196 -42 L198 -20 Z" fill="#e0a526" stroke="#7a4d10" strokeWidth="1.5" />
      <path d="M148 -64 L174 -64 L188 -44 L148 -44 Z" fill="#9fd0e6" opacity=".85" />
      {/* the decorated crown (taj) above the cab */}
      <path d="M138 -70 Q160 -118 184 -70 Z" fill="#d94f3d" stroke="#f2c230" strokeWidth="2.5" />
      <path d="M148 -74 Q160 -100 174 -74" fill="none" stroke="#2f7fd1" strokeWidth="3" />
      <circle cx="161" cy="-96" r="4" fill="#f2c230" />
      {/* bumper chains */}
      <path d="M140 -18 H200" stroke="#c9c3b0" strokeWidth="3" />
      <path d={Array.from({ length: 9 }).map((_, i) => `M${142 + i * 7} -16 v7`).join(' ')} stroke="#f2c230" strokeWidth="1.6" className="hx-chain" />
      <circle cx="197" cy="-30" r="4" fill="#fff3b0" className="hx-headlight" />
      <rect x="-4" y="-22" width="206" height="6" rx="2" fill="#2a2a24" />
      <g transform="translate(0 -6)">{wheel(28)}{wheel(60)}{wheel(170)}</g>
    </g>
  )
}

/** One storey while it is still concrete frame and brick. */
function BrickFloor({ y, brick, working }) {
  return (
    <>
      {!working && <path d={side(0, 1, y, y + FH)} fill={brick} />}
      {!working && <path d={side(0, 1, y, y + FH)} fill="#ffcf8a" opacity=".22" />}
      {!working && <path d={`${side(.2, .42, y + 17, y + 46)} ${side(.6, .82, y + 17, y + 46)}`} fill="#1a1512" />}
      <path d={side(.9, 1, y, y + FH)} fill="#c9cbc1" />
      <path d={side(0, 1.04, y, y + 9)} fill="#dcddd2" />
      {!working && <rect x={BX} y={y} width={BW} height={FH} fill={brick} />}
      {!working && [24, 88, 174, 238].map((x) => (
        <g key={x}>
          <rect x={BX + x} y={y + 17} width="38" height="30" fill="#1a1512" />
          <rect x={BX + x - 3} y={y + 13} width="44" height="5" fill="#a9aca4" />
        </g>
      ))}
      {[0, 143, 286].map((x) => <rect key={x} x={BX + x} y={y} width="14" height={FH} fill="#a9aca4" />)}
      <rect x={BX - 6} y={y} width={BW + 12} height="9" fill="#c2c4bb" />
      {working && [0, 143, 286].map((x) => (
        <path key={x} d={`M${BX + x + 3} ${y} v-16 M${BX + x + 7} ${y} v-20 M${BX + x + 11} ${y} v-16`} stroke="#8a5a3c" strokeWidth="1.5" />
      ))}
    </>
  )
}

/** The same storey after plaster, timber cladding, glass and lights. */
function FinishedFloor({ y, ground, glass }) {
  return (
    <>
      <path d={side(0, 1, y, y + FH)} fill="#fff3d6" />
      <path d={`${side(.16, .44, y + 14, y + (ground ? 56 : 46))} ${side(.58, .86, y + 14, y + (ground ? 56 : 46))}`} fill={glass} />
      <path d={`${side(.29, .31, y + 14, y + 46)} ${side(.71, .73, y + 14, y + 46)}`} fill="#3b4039" />
      <path d={side(0, 1.04, y, y + 7)} fill="#fffaf0" />
      <path d={side(0, 1.04, y + 7, y + 9)} fill="#c9b68c" />
      <rect x={BX} y={y} width={BW} height={FH} fill="#efe6d2" />
      <rect x={BX + 122} y={y} width="46" height={FH} fill="#8b5a33" />
      <path d={[130, 138, 146, 154, 162].map((x) => `M${BX + x} ${y} v${FH}`).join(' ')} stroke="#6d4424" strokeWidth="1.4" />
      {ground ? (
        <>
          <rect x={BX + 14} y={y + 12} width="98" height="48" fill={glass} />
          <path d={`M${BX + 46} ${y + 12} v48 M${BX + 79} ${y + 12} v48`} stroke="#3b4039" strokeWidth="2" />
          <rect x={BX + 131} y={y + 16} width="28" height="44" fill="#ffe2a0" />
          <path d={`M${BX + 145} ${y + 16} v44`} stroke="#3b4039" strokeWidth="1.6" />
          <rect x={BX + 116} y={y + 7} width="58" height="6" fill="#d9a928" />
          <rect x={BX + 182} y={y + 12} width="104" height="48" fill={glass} />
          <path d={`M${BX + 216} ${y + 12} v48 M${BX + 251} ${y + 12} v48`} stroke="#3b4039" strokeWidth="2" />
        </>
      ) : (
        <>
          <rect x={BX + 16} y={y + 14} width="92" height="34" fill={glass} />
          <path d={`M${BX + 47} ${y + 14} v34 M${BX + 78} ${y + 14} v34`} stroke="#3b4039" strokeWidth="2" />
          <rect x={BX + 138} y={y + 16} width="14" height="32" fill="#ffd98a" />
          <rect x={BX + 184} y={y + 12} width="100" height="48" fill="#4b3a26" />
          <rect x={BX + 190} y={y + 15} width="88" height="45" fill={glass} />
          <path d={`M${BX + 234} ${y + 15} v45`} stroke="#3b4039" strokeWidth="2" />
          <rect x={BX + 178} y={y + 38} width="126" height="20" fill="#cfe6dc" opacity=".5" />
          <path d={`M${BX + 178} ${y + 38} h126 M${BX + 178} ${y + 38} v20 M${BX + 220} ${y + 38} v20 M${BX + 262} ${y + 38} v20 M${BX + 304} ${y + 38} v20`} stroke="#f7f2e4" strokeWidth="1.6" fill="none" />
        </>
      )}
      <rect x={BX - 6} y={y} width={BW + 12} height="7" fill="#fbf6e8" />
      <rect x={BX - 6} y={y + 7} width={BW + 12} height="2" fill="#b9a984" />
    </>
  )
}

const Tree = ({ x, s = 1 }) => (
  <g transform={`translate(${x} ${GROUND}) scale(${s})`}>
    <rect x="-2.5" y="-24" width="5" height="24" fill="#3d2c1c" />
    <path d="M0 -84 Q20 -58 15 -30 Q0 -16 -15 -30 Q-20 -58 0 -84 Z" fill="#17492d" />
    <path d="M0 -84 Q20 -58 15 -30 Q8 -22 2 -21 Q12 -50 0 -84 Z" fill="#23643f" />
  </g>
)

/** A family arriving at their finished building. */
const Family = () => (
  <g transform={`translate(1392 ${GROUND + 12})`}>
    <ellipse cx="14" cy="1" rx="34" ry="4" fill="#0a1a12" opacity=".45" />
    <circle cy="-50" r="5.5" fill="#a87350" /><path d="M-5.6 -51 Q0 -60 5.6 -51 Z" fill="#241a14" />
    <path d="M-7 -43 H7 L9 -14 H-9 Z" fill="#f4efe0" /><path d="M-4 -14 V0 M4 -14 V0" stroke="#e2dac4" strokeWidth="5" />
    <circle cx="28" cy="-46" r="5.2" fill="#b98360" /><path d="M21 -40 Q20 -54 28 -53 Q36 -54 35 -40 Z" fill="#c9472f" opacity=".95" /><circle cx="28" cy="-45" r="3.8" fill="#b98360" />
    <path d="M22 -39 H34 L38 -10 H18 Z" fill="#c9472f" /><path d="M24 -10 V0 M32 -10 V0" stroke="#f0d9a8" strokeWidth="4.5" />
    <circle cx="14" cy="-31" r="4.6" fill="#b07a55" /><path d="M9.5 -32 Q14 -39 18.5 -32 Z" fill="#241a14" />
    <path d="M9 -26 H19 L20 -10 H8 Z" fill="#2f7fd1" /><path d="M12 -10 V0 M16 -10 V0" stroke="#33413a" strokeWidth="3.4" />
    <path d="M7 -34 L10 -22 M21 -34 L18 -22" stroke="#b07a55" strokeWidth="2.6" strokeLinecap="round" />
  </g>
)

const Car = () => (
  <g transform={`translate(965 ${GROUND + 14})`}>
    <ellipse cx="52" cy="0" rx="60" ry="5" fill="#0a1a12" opacity=".5" />
    <path d="M2 -10 Q0 -27 14 -29 L28 -31 Q40 -47 58 -47 Q76 -47 86 -31 Q104 -29 105 -10 Z" fill="#f2f0e8" />
    <path d="M34 -31 Q43 -42 55 -42 V-31 Z M59 -42 Q72 -42 80 -31 H59 Z" fill="#33504a" />
    <path d="M3 -16 H104" stroke="#c9c4b4" strokeWidth="1.6" />
    <rect x="99" y="-25" width="6" height="5" rx="1" fill="#ffe39a" /><rect x="2" y="-25" width="5" height="5" rx="1" fill="#d94f3d" />
    {[24, 84].map((x) => <g key={x}><circle cx={x} cy="-9" r="9.5" fill="#161b18" /><circle cx={x} cy="-9" r="4.6" fill="#b9bcb2" /></g>)}
  </g>
)

/** `onStage` reports 0 (grey structure), 1 (finishing) or 2 (handover) as the story moves on. */
export default function HeroScene({ className = '', onStage }) {
  const svg = useRef(null)
  const reduced = useReducedMotion()
  const uid = useId().replace(/:/g, '')
  const [step, setStep] = useState(2)
  useEffect(() => {
    if (reduced) return
    const t = setInterval(() => setStep((v) => (v >= LAST ? 0 : v + 1)), 1200)
    return () => clearInterval(t)
  }, [reduced])
  const now = reduced ? FLOORS * 2 + 1 : step
  const built = Math.min(now, FLOORS)
  const finished = Math.max(0, Math.min(now - FLOORS, FLOORS))
  const complete = finished === FLOORS
  const roof = GROUND - FLOORS * FH
  const stage = complete ? 2 : built === FLOORS ? 1 : 0
  useEffect(() => { onStage?.(stage) }, [stage, onStage])

  // The hills, mosque and city shift slightly with the mouse, which gives the scene depth.
  useEffect(() => {
    if (reduced || !window.matchMedia?.('(hover: hover)').matches) return
    let frame = 0
    const move = (e) => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => svg.current?.style.setProperty('--px', (e.clientX / window.innerWidth - 0.5).toFixed(3)))
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => { window.removeEventListener('pointermove', move); cancelAnimationFrame(frame) }
  }, [reduced])
  const topY = GROUND - built * FH
  const id = (n) => `${n}-${uid}`
  const url = (n) => `url(#${id(n)})`

  const mast = []
  for (let y = GROUND; y > 270; y -= 22) mast.push(`M1060 ${y} L1082 ${y - 22} M1082 ${y} L1060 ${y - 22}`)

  return (
    <svg ref={svg} viewBox="0 0 1600 800" preserveAspectRatio="xMaxYMax slice" className={`hero-scene ${reduced ? 'is-static' : ''} ${className}`} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={id('sky')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#042419" />
          <stop offset=".34" stopColor="#0b4a33" />
          <stop offset=".52" stopColor="#4f7f56" />
          <stop offset=".66" stopColor="#e2b566" />
          <stop offset=".76" stopColor="#f3a75a" />
        </linearGradient>
        <linearGradient id={id('night')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#03151a" /><stop offset=".4" stopColor="#0a3438" /><stop offset=".58" stopColor="#4a7a68" /><stop offset=".74" stopColor="#e39a5c" />
        </linearGradient>
        <radialGradient id={id('sun')}>
          <stop offset="0" stopColor="#fff0bd" />
          <stop offset=".25" stopColor="#ffd982" stopOpacity=".85" />
          <stop offset="1" stopColor="#ffc766" stopOpacity="0" />
        </radialGradient>
        {[['h0', '#7d8a58', '#a98f58'], ['h1', '#2f6446', '#5c7a4c'], ['h2', '#123f2b', '#1f5437']].map(([n, a, b]) => (
          <linearGradient key={n} id={id(n)} gradientUnits="userSpaceOnUse" x1="0" y1="480" x2="0" y2="700">
            <stop offset="0" stopColor={a} /><stop offset="1" stopColor={b} />
          </linearGradient>
        ))}
        <linearGradient id={id('glass')} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffe7ae" /><stop offset=".55" stopColor="#f6bd5e" /><stop offset="1" stopColor="#d58f3a" />
        </linearGradient>
        <linearGradient id={id('shade')} x1="0" x2="1"><stop offset="0" stopColor="#2b1a08" stopOpacity="0" /><stop offset="1" stopColor="#2b1a08" stopOpacity=".3" /></linearGradient>
        <radialGradient id={id('lamp')}><stop offset="0" stopColor="#ffe2a0" stopOpacity=".75" /><stop offset="1" stopColor="#ffe2a0" stopOpacity="0" /></radialGradient>
        <pattern id={id('brick')} width="18" height="10" patternUnits="userSpaceOnUse">
          <rect width="18" height="10" fill="#b0603a" />
          <rect width="9" height="5" fill="#a65632" />
          <path d="M0 .5H18M0 5.5H18M9 .5V5.5M0 5.5V10" stroke="#7d3c20" strokeWidth=".9" />
        </pattern>
      </defs>

      {/* sky */}
      <rect width="1600" height="800" fill={url('sky')} />
      <ellipse cx="960" cy="520" rx="520" ry="250" fill={url('sun')} className="hx-sun" />
      <circle cx="960" cy="500" r="50" fill="#fff3cf" className="hx-sunset" style={{ transform: `translateY(${complete ? 95 : built === FLOORS ? 25 : 0}px)` }} />
      {/* evening falls when the building is finished */}
      <g className="hx-dusk" style={{ opacity: complete ? 1 : 0 }}>
        <rect width="1600" height="800" fill={url('night')} opacity=".93" />
        <ellipse cx="960" cy="590" rx="500" ry="170" fill={url('sun')} opacity=".8" />
        {Array.from({ length: 46 }, (_, i) => <circle key={i} cx={rnd(i + 7) * 1600} cy={110 + rnd(i + 31) * 300} r={0.8 + rnd(i + 3) * 1.1} fill="#fff" className={i % 3 ? '' : 'hx-star'} opacity=".8" style={{ animationDelay: `${(i % 7) * 0.6}s` }} />)}
        <circle cx="1062" cy="250" r="70" fill={url('lamp')} opacity=".5" />
        <path d="M1066 222 A29 29 0 1 0 1090 262 A24 24 0 1 1 1066 222 Z" fill="#fff3cf" />
      </g>
      {[{ y: 200, s: 1.1, d: 120, o: -70 }, { y: 290, s: .8, d: 150, o: -30 }, { y: 235, s: .6, d: 170, o: -120 }].map((c, i) => (
        <g key={i} className="hx-cloud" style={{ animationDuration: `${c.d}s`, animationDelay: `${c.o}s` }}>
          <path transform={`translate(0 ${c.y}) scale(${c.s})`} d="M0 40 Q10 14 46 20 Q62 -4 96 10 Q128 0 142 24 Q176 24 184 40 Z" fill="#ffe9c4" opacity=".2" />
        </g>
      ))}
      <g className="hx-birds">
        {[[0, 0], [26, 10], [50, -6], [70, 14]].map(([x, y], i) => (
          <path key={i} d={`M${x} ${y} q6 -6 12 0 q6 -6 12 0`} stroke="#0b2418" strokeWidth="2" fill="none" className="hx-wing" style={{ animationDelay: `${i * 0.15}s` }} />
        ))}
      </g>

      {/* Margalla Hills, with Faisal Mosque in front of the sun */}
      <path d={HILLS[0]} fill={url('h0')} className="hx-par" style={{ '--d': '-8px' }} />
      <path d={HILLS[1]} fill={url('h1')} className="hx-par" style={{ '--d': '-14px' }} />
      <g className="hx-par" style={{ '--d': '-18px' }}><g transform="translate(955 604)">
        {[[-92, 1], [-64, .84], [64, .84], [92, 1]].map(([x, k]) => (
          <g key={x} transform={`translate(${x} 0) scale(${k})`} fill="#0d3524">
            <path d="M-3.4 0 V-122 H3.4 V0 Z M-3.4 -122 L0 -150 L3.4 -122 Z" /><rect x="-5" y="-98" width="10" height="3" />
          </g>
        ))}
        <path d="M-78 0 L0 -82 L78 0 Z" fill="#0d3524" />
        <path d="M-78 0 L0 -82 L-26 0 Z" fill="#1c5539" /><path d="M0 -82 L26 0 L-26 0 Z" fill="#134530" />
        <path d="M-46 0 L-32 -22 L-20 0 Z M20 0 L32 -22 L46 0 Z" fill="#f2c25a" opacity=".75" />
        <path d="M0 -82 v-12" stroke="#f2c25a" strokeWidth="1.6" /><circle cy="-97" r="3" fill="none" stroke="#f2c25a" strokeWidth="1.4" />
      </g></g>
      <path d={HILLS[2]} fill={url('h2')} className="hx-par" style={{ '--d': '-24px' }} />

      {/* city skyline */}
      <g className="hx-par" style={{ '--d': '-32px' }}>
      {CITY.map((b, i) => (
        <g key={i}>
          {i % 3 === 0 && <path d={`M${b.x + 9} ${GROUND - b.h * .8} v-9 h14 v9 Z`} fill="#0a2a1c" />}
          {i % 4 === 1 && <path d={`M${b.x + b.w - 9} ${GROUND - b.h * .8} v-16 M${b.x + b.w - 17} ${GROUND - b.h * .8 - 16} h16 M${b.x + b.w - 15} ${GROUND - b.h * .8 - 12} h12 M${b.x + b.w - 13} ${GROUND - b.h * .8 - 8} h8`} stroke="#0a2a1c" strokeWidth="1.6" />}
          <rect x={b.x} y={GROUND - b.h * .8} width={b.w} height={b.h * .8} fill="#0a2a1c" />
          {b.x > 600 && Array.from({ length: Math.floor(b.h * .8 / 16) }).map((_, r) =>
            Array.from({ length: Math.floor(b.w / 12) }).map((__, c) => {
              const k = i * 97 + r * 13 + c
              if (rnd(k) < 0.6) return null
              return <rect key={`${r}-${c}`} x={b.x + 4 + c * 12} y={GROUND - b.h * .8 + 6 + r * 16} width="5" height="6" fill="#f2c25a" opacity=".65" className={rnd(k + 9) > .7 ? 'hx-win' : ''} style={{ animationDelay: `${(rnd(k + 3) * 9).toFixed(2)}s` }} />
            })
          )}
        </g>
      ))}
      </g>
      <rect width="1600" height="800" fill="#03191a" className="hx-dusk" style={{ opacity: complete ? .14 : 0 }} />

      {/* ground and road */}
      <rect y={GROUND - 10} width="1600" height="110" fill="#1f3b29" />
      <rect y={GROUND - 10} width="1600" height="3" fill="#a08a58" opacity=".55" />
      <path d="M1085 690 H1500 L1530 728 H1030 Z" fill="#8b7a55" opacity=".55" />
      <path d="M1290 700 H1350 L1372 728 H1268 Z" fill="#d8cba8" className="hx-fade" style={{ opacity: complete ? .9 : 0 }} />
      <rect y="730" width="1600" height="50" fill="#26302b" />
      <path d="M0 731 H1600 M0 779 H1600" stroke="#8d9288" strokeWidth="2" opacity=".6" />
      <path d="M0 755 H1600" stroke="#e6c45e" strokeWidth="3" strokeDasharray="34 30" opacity=".75" />

      <Tree x={1512} s={1.15} /><Tree x={1552} s={.85} /><Tree x={1584} s={1.25} />

      {/* tower crane (leaves once the building is finished) */}
      <g className="hx-dusk" style={{ opacity: complete ? 0 : 1 }}>
        <rect x="1046" y="690" width="50" height="10" fill="#a9aca4" />
        <path d="M1060 700 V262 M1082 700 V262" stroke="#f0b92e" strokeWidth="4" />
        <path d={mast.join(' ')} stroke="#d99f1e" strokeWidth="1.8" fill="none" />
        <rect x="1050" y="258" width="42" height="26" rx="2" fill="#f0b92e" />
        <rect x="1070" y="262" width="18" height="13" fill="#d7eef0" />
        <g className="hx-jib">
          <path d="M1062 250 L1071 200 L1080 250 Z" fill="none" stroke="#f0b92e" strokeWidth="3" />
          <path d="M1071 200 L970 240 M1071 200 L1300 240 M1071 200 L1500 240" stroke="#f0b92e" strokeWidth="1.5" />
          <path d="M955 240 H1540 M955 254 H1530" stroke="#f0b92e" strokeWidth="3.4" />
          <path d={Array.from({ length: 41 }).map((_, k) => `M${955 + k * 14} 254 l7 -14 l7 14`).join(' ')} stroke="#d99f1e" strokeWidth="1.4" fill="none" />
          <rect x="960" y="254" width="42" height="34" rx="2" fill="#8d938b" />
          <circle cx="1071" cy="197" r="4.5" fill="#ef4444" className="hx-beacon" />
          <g className="hx-trolley">
            <rect x="1140" y="254" width="22" height="8" rx="1.5" fill="#f7f2e4" />
            <line x1="1151" y1="262" x2="1151" y2="442" stroke="#f7f2e4" strokeWidth="1.6" className="hx-cable2" />
            <g className="hx-load2">
              <path d="M1151 314 L1118 330 M1151 314 L1184 330" stroke="#f7f2e4" strokeWidth="1.4" />
              <rect x="1108" y="330" width="86" height="6" fill="#c2c4bb" /><rect x="1108" y="337" width="86" height="6" fill="#a9aca4" />
            </g>
          </g>
        </g>
      </g>

      {/* ---------- the building ---------- */}
      <ellipse cx={BX + BW / 2} cy="640" rx="330" ry="150" fill={url('lamp')} className="hx-fade" style={{ opacity: complete ? .8 : 0 }} />
      {Array.from({ length: FLOORS }).map((_, i) => {
        const y = GROUND - (i + 1) * FH
        const shown = i < built
        return (
          <g key={i} className="hx-floor" style={{ transform: shown ? 'scaleY(1)' : 'scaleY(0)', opacity: shown ? 1 : 0, transformOrigin: `0 ${y + FH}px` }}>
            <BrickFloor y={y} brick={url('brick')} working={i === built - 1 && built < FLOORS} />
            <g className="hx-fade" style={{ opacity: i < finished ? 1 : 0 }}><FinishedFloor y={y} ground={i === 0} glass={url('glass')} /></g>
          </g>
        )
      })}
      <rect x={BX} y={topY} width={BW} height={GROUND - topY} fill={url('shade')} />
      {/* roof parapet and company name, lit when the building is finished */}
      <g className="hx-fade" style={{ opacity: complete ? 1 : 0 }}>
        <path d={side(0, 1.04, roof - 40, roof + 2)} fill="#12613c" /><path d={side(0, 1.04, roof - 43, roof - 39)} fill="#f3d984" />
        <rect x={BX - 6} y={roof - 40} width={BW + 12} height="42" fill="#0b4a2c" />
        <rect x={BX - 6} y={roof - 43} width={BW + 12} height="4" fill="#e6c45e" />
        <text x={BX + BW / 2} y={roof - 12} textAnchor="middle" fill="#ffe9ae" fontSize="19" fontWeight="700" fontFamily="Montserrat, sans-serif" letterSpacing="1.6" textLength={Math.min(BW - 24, (SITE.name || '').length * 14)} lengthAdjust="spacingAndGlyphs">{(SITE.name || '').toUpperCase()}</text>
      </g>

      {/* planting, a parked car and the family move in */}
      <g className="hx-fade" style={{ opacity: complete ? 1 : 0 }}>
        <path d={`M${BX} ${GROUND} h${BW} l26 30 h-${BW + 70} Z`} fill="#ffd98a" opacity=".16" />
        {[[BX + 4, 5], [BX + 186, 5]].map(([x, n]) => Array.from({ length: n }).map((_, k) => <ellipse key={`${x}-${k}`} cx={x + 11 + k * 22} cy={GROUND - 4} rx="14" ry="10" fill={k % 2 ? '#2f7a49' : '#256a3d'} />))}
        {[BX + 119, BX + 172].map((x) => <g key={x}><path d={`M${x - 6} ${GROUND - 12} h12 l-2 14 h-8 Z`} fill="#c98a4e" /><circle cx={x} cy={GROUND - 20} r="10" fill="#2f7a49" /></g>)}
        <Car /><Family />
      </g>

      {/* bamboo scaffolding, taken down when finished */}
      <g className="hx-fade" stroke="#d8b071" strokeWidth="2.6" style={{ opacity: complete || !built ? 0 : 1 }}>
        {[BX - DEPTH - 14, BX + BW + 20].map((x, k) => <line key={x} x1={x} y1={k ? GROUND : 692} x2={x} y2={(k ? topY : back(topY, 1)) - 26} />)}
        {Array.from({ length: built + 1 }).map((_, k) => <path key={k} d={`M${BX - DEPTH - 20} ${back(GROUND - k * FH, 1) - 3} h20 M${BX + BW + 4} ${GROUND - k * FH - 3} h22`} />)}
        {Array.from({ length: built }).map((_, k) => <path key={`d${k}`} d={`M${BX - DEPTH - 14} ${back(GROUND - k * FH, 1)} L${BX - DEPTH} ${back(GROUND - (k + 1) * FH, 1)} M${BX + BW + 20} ${GROUND - k * FH} L${BX + BW + 4} ${GROUND - (k + 1) * FH}`} strokeWidth="1.6" />)}
      </g>

      {/* welder on the working floor */}
      {built > 0 && built < FLOORS && (
        <g transform={`translate(${BX + 215} ${topY}) scale(1.15)`}>
          <circle cy="-30" r="5" fill="#b07a55" /><path d="M-6 -32 Q0 -41 6 -32 Z" fill="#f2c230" />
          <path d="M-6 -24 H6 L7 -6 H-7 Z" fill="#e8792b" /><path d="M-5 -16 H5" stroke="#fff2a8" strokeWidth="2" />
          <path d="M-3 -6 L-4 0 M3 -6 L4 0" stroke="#33413a" strokeWidth="3" strokeLinecap="round" />
          <g className="hx-arm"><path d="M5 -21 L16 -14" stroke="#e8792b" strokeWidth="3" strokeLinecap="round" /></g>
          <g transform="translate(18 -12)">
            {[0, 1, 2, 3, 4].map((k) => <circle key={k} r="1.8" fill="#ffd56b" className="hx-spark" style={{ animationDelay: `${k * 0.17}s`, '--dx': `${(k - 2) * 6}px` }} />)}
            <circle r="4.5" fill="#fff6cf" className="hx-flash" />
          </g>
        </g>
      )}
      {/* painters' cradle rises with the finishing work */}
      <g className="hx-cradle" style={{ opacity: built === FLOORS && !complete ? 1 : 0, transform: `translateY(${-finished * FH}px)` }}>
        <path d={`M${BX + 70} ${GROUND - 34} V${roof + finished * FH} M${BX + 230} ${GROUND - 34} V${roof + finished * FH}`} stroke="#e9e4d4" strokeWidth="1.4" />
        {[110, 190].map((x) => (
          <g key={x} transform={`translate(${BX + x} ${GROUND - 14})`}>
            <circle cy="-30" r="5" fill="#b07a55" /><path d="M-6 -32 Q0 -41 6 -32 Z" fill="#f2c230" />
            <path d="M-6 -24 H6 L7 0 H-7 Z" fill="#2c7a52" />
            <g className="hx-arm"><path d="M5 -21 L17 -26" stroke="#2c7a52" strokeWidth="3" strokeLinecap="round" /><rect x="16" y="-33" width="4" height="12" fill="#fbf6e8" /></g>
          </g>
        ))}
        <rect x={BX + 60} y={GROUND - 16} width="180" height="12" rx="2" fill="#d99f1e" />
        <path d={`M${BX + 60} ${GROUND - 34} h180`} stroke="#f0b92e" strokeWidth="2" />
      </g>

      {/* site materials, mixer and labourers clear away once the building is finished */}
      <g className="hx-fade" style={{ opacity: complete ? 0 : 1 }}>
        {[[962, 4], [1004, 3]].map(([x, rows]) => Array.from({ length: rows }).map((_, r) => (
          <rect key={`${x}-${r}`} x={x + r * 2} y={GROUND - (r + 1) * 10} width={36 - r * 4} height="10" fill={url('brick')} />
        )))}
        <g transform="translate(884 0)">
          <rect y={GROUND - 30} width="56" height="14" rx="3" fill="#f0b92e" />
          <circle cx="12" cy={GROUND - 9} r="9" fill="#151a17" /><circle cx="46" cy={GROUND - 9} r="9" fill="#151a17" />
          <g transform={`translate(28 ${GROUND - 48})`}><g className="hx-drum">
            <ellipse rx="24" ry="20" fill="#f1ead8" /><path d="M-20 -10 Q0 0 20 -10 M-22 6 Q0 16 22 6" stroke="#c9472f" strokeWidth="4" fill="none" />
          </g></g>
        </g>
        <Worker x={985} dur={10} color="#f3ead2" />
        <Worker x={985} dur={10} delay={-5} color="#a9d3b4" />
        <Worker x={985} dur={13} delay={-2.5} color="#e2c884" carry={false} />
      </g>

      {/* street lamps */}
      {[700, 1530].map((x) => (
        <g key={x}><circle cx={x + 24} cy="648" r="64" fill={url('lamp')} className="hx-dusk" style={{ opacity: complete ? 1 : .25 }} /><path d={`M${x} 728 V644 Q${x} 638 ${x + 8} 638 H${x + 24}`} stroke="#3c4a42" strokeWidth="3.5" fill="none" /><rect x={x + 16} y="637" width="16" height="4" rx="2" fill="#fff0c2" /></g>
      ))}

      <g transform="translate(0 782)"><Truck night={complete} /></g>
    </svg>
  )
}
