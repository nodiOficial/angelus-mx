import { useEffect } from 'react'
import { m, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion'
import satinLarge from '../assets/textures/satin-magenta.webp'
import satinSmall from '../assets/textures/satin-magenta-sm.webp'

/*
  Magenta satin draped over a warm ivory surface.
  Built from a real satin photograph masked into two organic "ribbons"
  (top-right and bottom-left), like the approved design.
  Motion is transform-only: slow CSS "breathing" + a light pointer parallax on desktop.
  It lives outside the routes, so it never reloads between pages.
*/

const satin =
  typeof window !== 'undefined' && window.matchMedia('(min-width: 720px)').matches ? satinLarge : satinSmall

// Ribbon outlines in a 1000×1000 box. `edge` is the visible fold line (for the highlight).
const RIBBONS = {
  topRight: {
    under: 'M230 0 C330 90 450 170 560 300 C670 430 790 560 1000 600 L1000 0 Z',
    over: 'M320 0 C410 100 500 160 600 270 C710 390 820 480 1000 500 L1000 0 Z',
    edge: 'M320 0 C410 100 500 160 600 270 C710 390 820 480 1000 500',
    fold: 'M540 0 C620 90 760 170 1000 200',
  },
  bottomLeft: {
    under: 'M0 330 C140 380 250 470 340 600 C430 730 500 860 640 1000 L0 1000 Z',
    over: 'M0 420 C120 450 220 540 290 650 C370 780 420 890 540 1000 L0 1000 Z',
    edge: 'M0 420 C120 450 220 540 290 650 C370 780 420 890 540 1000',
    fold: 'M0 640 C90 680 160 760 220 1000',
  },
}

function Ribbon({ id, shape, imageTransforms, className, style, parallax }) {
  return (
    <m.div className="silk-layer" style={{ ...style, x: parallax?.x, y: parallax?.y }} aria-hidden="true">
      <div className={className} style={{ width: '100%', height: '100%' }}>
        <svg
          viewBox="0 0 1000 1000"
          width="100%"
          height="100%"
          preserveAspectRatio="none"
          style={{ display: 'block', overflow: 'visible', filter: 'drop-shadow(0 18px 26px rgba(120,0,62,0.22))' }}
        >
          <defs>
            <clipPath id={`${id}-under`}>
              <path d={shape.under} />
            </clipPath>
            <clipPath id={`${id}-over`}>
              <path d={shape.over} />
            </clipPath>
            <filter id={`${id}-soft`} x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="9" />
            </filter>
            <linearGradient id={`${id}-shade`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#5c0030" stopOpacity="0.35" />
              <stop offset="1" stopColor="#5c0030" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Back layer: the deeper fold, slightly darker */}
          <g clipPath={`url(#${id}-under)`}>
            <image
              href={satin}
              width="1300"
              height="1300"
              x="-150"
              y="-150"
              preserveAspectRatio="xMidYMid slice"
              transform={imageTransforms[0]}
            />
            <rect width="1000" height="1000" fill={`url(#${id}-shade)`} />
            <path d={shape.edge} fill="none" stroke="#3d0020" strokeOpacity="0.55" strokeWidth="34" filter={`url(#${id}-soft)`} transform="translate(0 14)" />
          </g>

          {/* Front layer: the satin that catches the light */}
          <g clipPath={`url(#${id}-over)`}>
            <image
              href={satin}
              width="1300"
              height="1300"
              x="-150"
              y="-150"
              preserveAspectRatio="xMidYMid slice"
              transform={imageTransforms[1]}
            />
            {/* thin light on the hem + a broad soft highlight on the inner fold */}
            <path d={shape.edge} fill="none" stroke="#ffc4e2" strokeOpacity="0.45" strokeWidth="1.6" />
            <path d={shape.fold} fill="none" stroke="#ff7dbe" strokeOpacity="0.2" strokeWidth="34" filter={`url(#${id}-soft)`} />
          </g>
        </svg>
      </div>
    </m.div>
  )
}

export default function SilkBackground() {
  const reduce = useReducedMotion()
  const px = useMotionValue(0)
  const py = useMotionValue(0)
  const sx = useSpring(px, { stiffness: 40, damping: 20, mass: 1 })
  const sy = useSpring(py, { stiffness: 40, damping: 20, mass: 1 })
  const ax = useTransform(sx, (v) => v * -14)
  const ay = useTransform(sy, (v) => v * -10)
  const bx = useTransform(sx, (v) => v * 18)
  const by = useTransform(sy, (v) => v * 12)

  useEffect(() => {
    if (reduce || !window.matchMedia('(pointer: fine)').matches) return
    const onMove = (e) => {
      px.set(e.clientX / window.innerWidth - 0.5)
      py.set(e.clientY / window.innerHeight - 0.5)
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [reduce, px, py])

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      {/* warm ivory surface */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(70% 55% at 85% 10%, #f6dde6 0%, rgba(246,221,230,0) 60%),' +
            'radial-gradient(60% 50% at 10% 90%, #f4d9e3 0%, rgba(244,217,227,0) 60%),' +
            'linear-gradient(160deg, #f9f4ef 0%, #f3e8e5 55%, #f1e3e1 100%)',
        }}
      />

      <Ribbon
        id="silk-tr"
        shape={RIBBONS.topRight}
        className="silk-breathe-a"
        imageTransforms={['rotate(-18 500 500) scale(1.15)', 'rotate(8 500 500) translate(40 -60)']}
        parallax={{ x: ax, y: ay }}
        style={{
          top: '-4%',
          right: '-4%',
          width: 'clamp(360px, 74vw, 1180px)',
          height: 'clamp(440px, 70vh, 880px)',
          '--origin': '100% 0%',
        }}
      />

      <Ribbon
        id="silk-bl"
        shape={RIBBONS.bottomLeft}
        className="silk-breathe-b"
        imageTransforms={['rotate(160 500 500) scale(1.2)', 'rotate(-150 500 500) translate(-30 40)']}
        parallax={{ x: bx, y: by }}
        style={{
          bottom: '-4%',
          left: '-4%',
          width: 'clamp(360px, 66vw, 1060px)',
          height: 'clamp(420px, 78vh, 980px)',
          '--origin': '0% 100%',
        }}
      />

      {/* soft light drifting over the scene */}
      <div
        className="silk-sheen absolute inset-[-10%]"
        style={{
          background:
            'radial-gradient(40% 30% at 70% 20%, rgba(255,240,247,0.35), rgba(255,240,247,0) 70%),' +
            'radial-gradient(35% 28% at 20% 80%, rgba(255,235,245,0.25), rgba(255,235,245,0) 70%)',
        }}
      />
    </div>
  )
}
