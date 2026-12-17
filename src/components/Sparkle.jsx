import { m } from 'framer-motion'

/* Four-point sparkle with concave sides (pure SVG, no emoji). */
export const SPARKLE_PATH = 'M0 -1C0.1 -0.22 0.22 -0.1 1 0C0.22 0.1 0.1 0.22 0 1C-0.1 0.22 -0.22 0.1 -1 0C-0.22 -0.1 -0.1 -0.22 0 -1Z'

/**
 * Inline sparkle for use inside an <svg>.
 * x, y: centre · size: radius · delay: entrance delay · glow: soft halo
 */
export function SparkleShape({ x, y, size = 3, color = 'var(--magenta)', delay = 0, twinkle = 3.6, glow = false }) {
  return (
    <m.g
      initial={{ opacity: 0, scale: 0.2 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay, type: 'spring', stiffness: 160, damping: 14 }}
      style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
    >
      <g transform={`translate(${x} ${y}) scale(${size})`}>
        {glow && <circle r="1.1" fill="#ffffff" opacity="0.55" style={{ filter: 'blur(0.6px)' }} />}
        <path
          d={SPARKLE_PATH}
          fill={color}
          className="twinkle"
          style={{ '--tw-dur': `${twinkle}s`, '--tw-delay': `${delay + 1}s` }}
        />
      </g>
    </m.g>
  )
}

/* Standalone sparkle (HTML context). */
export default function Sparkle({ size = 18, color = 'var(--magenta)', delay = 0, twinkle = 3.8, className = '', style }) {
  return (
    <m.svg
      viewBox="-1.1 -1.1 2.2 2.2"
      width={size}
      height={size}
      className={className}
      style={style}
      aria-hidden="true"
      initial={{ opacity: 0, scale: 0, rotate: -45 }}
      animate={{ opacity: 1, scale: 1, rotate: 0 }}
      transition={{ delay, type: 'spring', stiffness: 140, damping: 12 }}
    >
      <path
        d={SPARKLE_PATH}
        fill={color}
        className="twinkle"
        style={{ '--tw-dur': `${twinkle}s`, '--tw-delay': `${delay + 0.8}s` }}
      />
    </m.svg>
  )
}
