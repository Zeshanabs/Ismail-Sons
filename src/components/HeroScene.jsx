import { useEffect, useId, useState } from 'react'
import { SITE } from '../data/site'

// Full-width animated background for the home hero:
// a Pakistani construction site at dusk — Margalla Hills, a Faisal Mosque
// silhouette, a rising brick-and-RCC building with bamboo scaffolding,
// tower crane, concrete mixer, labourers carrying bricks and a decorated truck.
// Decorative only (aria-hidden). Motion stops for "reduce motion" users.

const GROUND = 700
const FLOORS = 6
const FH = 44 // floor height
const BX = 1150 // building left
const BW = 250 // building width
const HOLD = 4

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

function Truck() {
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

export default function HeroScene({ className = '' }) {
  const reduced = useReducedMotion()
  const uid = useId().replace(/:/g, '')
  const [tick, setTick] = useState(0)
  useEffect(() => {
    if (reduced) return
    const t = setInterval(() => setTick((v) => (v + 1) % (FLOORS + 1 + HOLD)), 1200)
    return () => clearInterval(t)
  }, [reduced])
  const built = reduced ? FLOORS : Math.max(1, Math.min(tick, FLOORS))
  const topY = GROUND - built * FH
  const id = (n) => `${n}-${uid}`

  const mast = []
  for (let y = GROUND; y > 250; y -= 22) mast.push(`M1060 ${y} L1080 ${y - 22} M1080 ${y} L1060 ${y - 22}`)

  return (
    <svg viewBox="0 0 1600 800" preserveAspectRatio="xMaxYMax slice" className={`hero-scene ${reduced ? 'is-static' : ''} ${className}`} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={id('sky')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#03261a" />
          <stop offset=".38" stopColor="#0d5232" />
          <stop offset=".6" stopColor="#5e8a45" />
          <stop offset=".74" stopColor="#e3b25e" />
          <stop offset="1" stopColor="#f0c77a" />
        </linearGradient>
        <radialGradient id={id('sun')}>
          <stop offset="0" stopColor="#ffe9a8" />
          <stop offset=".35" stopColor="#f2c25a" stopOpacity=".9" />
          <stop offset="1" stopColor="#f2c25a" stopOpacity="0" />
        </radialGradient>
        <pattern id={id('brick')} width="16" height="8" patternUnits="userSpaceOnUse">
          <rect width="16" height="8" fill="#9f4f2c" />
          <path d="M0 .4H16M0 4.4H16M8 .4V4.4M0 4.4V8M16 4.4V8" stroke="#6b2d15" strokeWidth=".8" />
        </pattern>
      </defs>

      {/* sky, sun, stars */}
      <rect width="1600" height="800" fill={`url(#${id('sky')})`} />
      <ellipse cx="985" cy="520" rx="420" ry="170" fill={`url(#${id('sun')})`} className="hx-sun" />
      <circle cx="985" cy="508" r="40" fill="#fff0c2" />
      {[[120, 60], [300, 120], [520, 50], [760, 95], [980, 40], [1180, 110], [1420, 70], [640, 170], [200, 210]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="1.6" fill="#fff" className="hx-star" style={{ animationDelay: `${i * 0.7}s` }} />
      ))}

      {/* drifting clouds */}
      {[{ y: 150, s: 1, d: 95, o: 0 }, { y: 260, s: .7, d: 120, o: -40 }, { y: 90, s: .55, d: 140, o: -85 }].map((c, i) => (
        <g key={i} className="hx-cloud" style={{ animationDuration: `${c.d}s`, animationDelay: `${c.o}s` }}>
          <g transform={`translate(0 ${c.y}) scale(${c.s})`}>
            <path d="M0 40 Q10 10 45 18 Q60 -8 95 8 Q125 -4 140 22 Q175 22 170 40 Z" fill="#ffffff" opacity=".13" />
          </g>
        </g>
      ))}

      {/* birds */}
      <g className="hx-birds">
        {[[0, 0], [26, 10], [50, -6], [70, 14]].map(([x, y], i) => (
          <path key={i} d={`M${x} ${y} q6 -6 12 0 q6 -6 12 0`} stroke="#0b2418" strokeWidth="2" fill="none" className="hx-wing" style={{ animationDelay: `${i * 0.15}s` }} />
        ))}
      </g>

      {/* Margalla Hills — far */}
      <path d="M0 560 Q150 500 300 535 T600 500 T900 530 T1200 505 T1600 540 V800 H0 Z" fill="#1a4d31" />

      {/* Faisal Mosque silhouette on the hills */}
      <g fill="#0e3321" transform="translate(1510 106) scale(.82)">
        <path d="M-70 512 L0 446 L70 512 Z" />
        <path d="M-52 512 L0 470 L52 512 Z" fill="#14402a" />
        {[[-92, 1], [-76, .86], [76, .86], [92, 1]].map(([x, s]) => (
          <g key={x} transform={`translate(${x} 512) scale(${s})`}>
            <rect x="-3" y="-118" width="6" height="118" />
            <path d="M-3 -118 L0 -132 L3 -118 Z" />
          </g>
        ))}
        <circle cx="0" cy="452" r="1.8" fill="#f2c25a" className="hx-star" />
      </g>

      {/* Margalla Hills — near */}
      <path d="M0 615 Q160 580 320 600 T640 590 T960 612 T1280 592 T1600 608 V800 H0 Z" fill="#0f3322" />

      {/* city skyline with twinkling windows */}
      <g>
        {CITY.map((b, i) => (
          <g key={i}>
            <rect x={b.x} y={GROUND - b.h} width={b.w} height={b.h} fill="#0a2418" />
            {Array.from({ length: Math.floor(b.h / 16) }).map((_, r) =>
              Array.from({ length: Math.floor(b.w / 12) }).map((__, c) => {
                const k = i * 97 + r * 13 + c
                if (rnd(k) < 0.55) return null
                return <rect key={`${r}-${c}`} x={b.x + 4 + c * 12} y={GROUND - b.h + 6 + r * 16} width="5" height="6" fill="#f2c25a" className="hx-win" style={{ animationDelay: `${(rnd(k + 3) * 9).toFixed(2)}s` }} />
              })
            )}
          </g>
        ))}
      </g>

      {/* ground + road */}
      <rect y={GROUND} width="1600" height="100" fill="#14241a" />
      <rect y="732" width="1600" height="44" fill="#1e2a23" />
      <path d="M0 754 H1600" stroke="#d9a928" strokeWidth="3" strokeDasharray="34 30" opacity=".55" />

      {/* ---------- construction site ---------- */}
      {/* brick piles */}
      {[[960, 4], [1000, 3]].map(([x, rows], p) => (
        <g key={p}>
          {Array.from({ length: rows }).map((_, r) => (
            <rect key={r} x={x + r * 2} y={GROUND - (r + 1) * 9} width={36 - r * 4} height="9" fill={`url(#${id('brick')})`} stroke="#5c260f" strokeWidth=".6" />
          ))}
        </g>
      ))}
      {/* sand heap */}
      <path d="M1415 700 Q1445 660 1480 700 Z" fill="#c9a26a" />

      {/* building: RCC frame + brick infill, rising floor by floor */}
      {Array.from({ length: FLOORS }).map((_, i) => {
        const y = GROUND - (i + 1) * FH
        const shown = i < built
        const working = i === built - 1 && built < FLOORS
        return (
          <g key={i} className="hx-floor" style={{ transform: shown ? 'scaleY(1)' : 'scaleY(0)', opacity: shown ? 1 : 0, transformOrigin: `0 ${y + FH}px` }}>
            {!working && <rect x={BX} y={y + 6} width={BW} height={FH - 6} fill={`url(#${id('brick')})`} />}
            {!working && [0, 1, 2, 3].map((w) => (
              <rect key={w} x={BX + 22 + w * 58} y={y + 14} width="30" height="22" fill="#0c1a12" className={i < built - 1 ? 'hx-room' : ''} style={{ animationDelay: `${(i * 4 + w) * 0.6}s` }} />
            ))}
            {[0, 120, 240].map((cx) => <rect key={cx} x={BX + cx} y={y} width="10" height={FH} fill="#a7aea8" />)}
            <rect x={BX - 6} y={y} width={BW + 12} height="7" fill="#b9c0ba" />
            {working && [0, 120, 240].map((cx) => (
              <path key={cx} d={`M${BX + cx + 2} ${y} v-12 M${BX + cx + 5} ${y} v-14 M${BX + cx + 8} ${y} v-12`} stroke="#8a5a3c" strokeWidth="1.2" />
            ))}
          </g>
        )
      })}
      {/* bamboo scaffolding */}
      {built < FLOORS && (
        <g stroke="#c9a36a" strokeWidth="2.2" opacity=".85">
          {[BX - 18, BX + BW + 18].map((x) => <line key={x} x1={x} y1={GROUND} x2={x} y2={topY - 30} />)}
          {Array.from({ length: built + 1 }).map((_, k) => <line key={k} x1={BX - 22} y1={GROUND - k * FH - 2} x2={BX + BW + 22} y2={GROUND - k * FH - 2} />)}
          {Array.from({ length: built }).map((_, k) => <line key={`d${k}`} x1={BX - 18} y1={GROUND - k * FH} x2={BX - 4} y2={GROUND - (k + 1) * FH} strokeWidth="1.4" />)}
        </g>
      )}
      {/* worker welding on the working floor */}
      {built < FLOORS && (
        <g transform={`translate(${BX + 200} ${topY})`}>
          <circle cx="0" cy="-30" r="5" fill="#b07a55" />
          <path d="M-5 -33 Q0 -40 5 -33" fill="#f2c230" />
          <path d="M-6 -24 L6 -24 L7 -6 L-7 -6 Z" fill="#2f7fd1" />
          <path d="M-3 -6 L-4 0 M3 -6 L4 0" stroke="#d9d2bd" strokeWidth="3" strokeLinecap="round" />
          <g className="hx-arm"><path d="M5 -21 L16 -14" stroke="#2f7fd1" strokeWidth="3" strokeLinecap="round" /></g>
          <g transform="translate(18 -12)">
            {[0, 1, 2, 3, 4].map((s) => <circle key={s} r="1.8" fill="#ffd56b" className="hx-spark" style={{ animationDelay: `${s * 0.17}s`, '--dx': `${(s - 2) * 6}px` }} />)}
            <circle r="4.5" fill="#fff6cf" className="hx-flash" />
          </g>
        </g>
      )}

      {/* tower crane */}
      <g>
        <line x1="1060" y1={GROUND} x2="1060" y2="246" stroke="#f2c230" strokeWidth="3" />
        <line x1="1080" y1={GROUND} x2="1080" y2="246" stroke="#f2c230" strokeWidth="3" />
        <path d={mast.join(' ')} stroke="#d9a928" strokeWidth="1.3" fill="none" />
        <rect x="1052" y="250" width="36" height="22" rx="2" fill="#d9a928" />
        <rect x="1058" y="254" width="14" height="10" fill="#9fd0e6" opacity=".8" />
        <g className="hx-jib">
          <path d="M1070 192 V244" stroke="#f2c230" strokeWidth="3" />
          <path d="M1070 192 L985 242 M1070 192 L1530 238" stroke="#f2c230" strokeWidth="1.2" opacity=".8" />
          <line x1="975" y1="242" x2="1540" y2="242" stroke="#f2c230" strokeWidth="4" />
          <line x1="975" y1="250" x2="1540" y2="250" stroke="#f2c230" strokeWidth="2" />
          <path d={Array.from({ length: 35 }).map((_, k) => `M${975 + k * 16} 242 L${983 + k * 16} 250`).join(' ')} stroke="#d9a928" strokeWidth="1" />
          <rect x="980" y="252" width="40" height="30" rx="2" fill="#5d665f" />
          <circle cx="1070" cy="189" r="4.5" fill="#ef4444" className="hx-beacon" />
          <circle cx="1538" cy="240" r="3" fill="#ef4444" className="hx-beacon" style={{ animationDelay: '.7s' }} />
          <g className="hx-trolley">
            <rect x="1140" y="250" width="22" height="8" rx="1.5" fill="#e8e2cf" />
            <line x1="1151" y1="258" x2="1151" y2="438" stroke="#e8e2cf" strokeWidth="1.4" className="hx-cable" />
            <g className="hx-load">
              <path d="M1144 312 L1151 304 L1158 312" stroke="#e8e2cf" strokeWidth="1.6" fill="none" />
              <path d="M1151 312 L1121 326 M1151 312 L1181 326" stroke="#e8e2cf" strokeWidth="1" />
              {[0, 1, 2, 3].map((r) => <line key={r} x1="1106" y1={327 + r * 2.4} x2="1196" y2={327 + r * 2.4} stroke="#7c8b84" strokeWidth="2" />)}
            </g>
          </g>
        </g>
      </g>

      {/* concrete mixer */}
      <g transform="translate(880 0)">
        <rect x="0" y={GROUND - 30} width="56" height="16" rx="3" fill="#d9a928" />
        <circle cx="12" cy={GROUND - 9} r="9" fill="#151a17" /><circle cx="46" cy={GROUND - 9} r="9" fill="#151a17" />
        <g transform={`translate(28 ${GROUND - 50})`}>
          <g className="hx-drum">
            <ellipse rx="24" ry="20" fill="#e3ddcc" stroke="#7c8b84" strokeWidth="1.5" />
            <path d="M-20 -10 Q0 0 20 -10 M-22 6 Q0 16 22 6" stroke="#d94f3d" strokeWidth="3" fill="none" />
          </g>
        </g>
      </g>

      {/* labourers carrying bricks */}
      <Worker x={1010} dur={10} />
      <Worker x={1010} dur={10} delay={-5} color="#9fc7a6" />
      <Worker x={1010} dur={13} delay={-2.5} color="#d8c38f" carry={false} />

      {/* site hoarding with the company name */}
      <g>
        <rect x="1420" y="664" width="180" height="36" fill="#086b35" stroke="#d9a928" strokeWidth="2" />
        <text x="1510" y="680" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="700" fontFamily="Montserrat, sans-serif" letterSpacing="1">{(SITE.name || '').toUpperCase()}</text>
        <text x="1510" y="694" textAnchor="middle" fill="#f2c230" fontSize="8.5" fontFamily="Open Sans, sans-serif">Construction in progress</text>
      </g>

      {/* truck on the road */}
      <g transform="translate(0 772)"><Truck /></g>

      {/* floating site dust */}
      {[[980, 640], [1120, 600], [1300, 660], [1460, 620], [900, 670]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="2.2" fill="#e8d6a8" className="hx-mote" style={{ animationDelay: `${i * 1.3}s` }} />
      ))}
    </svg>
  )
}
