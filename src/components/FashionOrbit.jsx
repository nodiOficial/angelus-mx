import { m, useReducedMotion } from 'framer-motion'
import { SparkleShape } from './Sparkle'

/*
  Fashion Orbit — a thin magenta ellipse that wraps around the portrait.
  Geometry measured from the approved design, in the portrait's own
  coordinate system (viewBox 0 0 100 86.3 = the arch box, overflow visible).

  The ellipse is split in two halves rendered in two stacked SVG layers:
    layer="back"  → upper half, painted BEHIND the photo (hidden where the photo is)
    layer="front" → lower half, painted ON TOP of the photo
  Both layers share the same slow sway, so they always read as one line.
*/

const C = { x: 50.8, y: 48 }
const RX = 69.2
const RY = 19.2
const ROT = -24.5
const rad = (ROT * Math.PI) / 180
const P1 = [C.x + RX * Math.cos(rad), C.y + RX * Math.sin(rad)] // right tip
const P2 = [C.x - RX * Math.cos(rad), C.y - RX * Math.sin(rad)] // left tip
const f = (n) => n.toFixed(2)

const BACK_ARC = `M${f(P2[0])} ${f(P2[1])} A${RX} ${RY} ${ROT} 0 1 ${f(P1[0])} ${f(P1[1])}`
const FRONT_ARC = `M${f(P1[0])} ${f(P1[1])} A${RX} ${RY} ${ROT} 0 1 ${f(P2[0])} ${f(P2[1])}`

const DRAW_START = 0.6
const DRAW_HALF = 1.05

function OrbitLayer({ children, reduce }) {
  return (
    <m.svg
      viewBox="0 0 100 86.3"
      className="pointer-events-none absolute inset-0 h-full w-full"
      style={{ overflow: 'visible', transformOrigin: `${C.x}% ${(C.y / 86.3) * 100}%` }}
      animate={reduce ? undefined : { rotate: [0, 1.4, 0, -1.4, 0], y: [0, -1.5, 0, 1.5, 0] }}
      transition={reduce ? undefined : { duration: 16, ease: 'easeInOut', repeat: Infinity }}
      aria-hidden="true"
    >
      {children}
    </m.svg>
  )
}

export default function FashionOrbit({ layer }) {
  const reduce = useReducedMotion()
  const stroke = {
    fill: 'none',
    stroke: 'var(--magenta)',
    strokeWidth: 1.5,
    strokeLinecap: 'round',
    vectorEffect: 'non-scaling-stroke',
  }

  if (layer === 'back') {
    return (
      <OrbitLayer reduce={reduce}>
        <m.path
          d={BACK_ARC}
          {...stroke}
          initial={{ pathLength: reduce ? 1 : 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.95 }}
          transition={{
            pathLength: { delay: DRAW_START, duration: DRAW_HALF, ease: [0.65, 0, 0.35, 1] },
            opacity: { delay: DRAW_START, duration: 0.2 },
          }}
        />
      </OrbitLayer>
    )
  }

  return (
    <OrbitLayer reduce={reduce}>
      <m.path
        d={FRONT_ARC}
        {...stroke}
        initial={{ pathLength: reduce ? 1 : 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{
          pathLength: { delay: DRAW_START + DRAW_HALF, duration: DRAW_HALF, ease: [0.33, 0, 0.2, 1] },
          opacity: { delay: DRAW_START + DRAW_HALF, duration: 0.15 },
        }}
      />
      {/* travelling glint of light along the front of the orbit */}
      {!reduce && (
        <m.path
          d={FRONT_ARC}
          pathLength="100"
          fill="none"
          stroke="#ffe3f0"
          strokeWidth="2"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          strokeDasharray="5 95"
          className="orbit-glint"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.9 }}
          transition={{ delay: DRAW_START + DRAW_HALF * 2 + 0.2, duration: 0.8 }}
        />
      )}

      {/* sparkles placed as in the approved design */}
      <SparkleShape x={5.4} y={24} size={4.2} delay={1.0} twinkle={4.2} />
      <SparkleShape x={40.8} y={62.8} size={4.6} color="#fff2f8" delay={1.9} twinkle={3.2} glow />
      <SparkleShape x={108.5} y={31} size={1.9} delay={2.3} twinkle={3.8} />
      <SparkleShape x={-6.5} y={67} size={1.5} delay={2.5} twinkle={4.6} />
    </OrbitLayer>
  )
}
