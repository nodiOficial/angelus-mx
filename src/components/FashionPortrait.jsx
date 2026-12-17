import { m, useReducedMotion } from 'framer-motion'
import FashionOrbit from './FashionOrbit'

const isDev = import.meta.env.DEV

/* Editorial portrait inside an arch frame, wrapped by the Fashion Orbit. */
export default function FashionPortrait({ src, alt, position = '50% 30%', isPlaceholder = false }) {
  const reduce = useReducedMotion()

  return (
    <div className="relative mx-auto w-[78%]">
      {/* orbit: half behind the photo… */}
      <div className="absolute inset-0 z-0">
        <FashionOrbit layer="back" />
      </div>

      <m.figure
        className="arch relative z-10 m-0"
        initial={reduce ? false : { clipPath: 'inset(100% 0% 0% 0%)', opacity: 0 }}
        animate={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
        transition={{ delay: 0.3, duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="portrait-drift absolute inset-0">
          <m.img
            src={src}
            alt={alt}
            width="746"
            height="643"
            decoding="async"
            fetchPriority="high"
            className="absolute inset-0 h-full w-full object-cover"
            style={{ objectPosition: position }}
            initial={reduce ? false : { scale: 1.14 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.3, duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
          />
        </div>
        {isDev && isPlaceholder && (
          <figcaption className="dev-tag whitespace-nowrap absolute bottom-2 left-1/2 -translate-x-1/2 bg-white/80 text-[var(--magenta-dark)]">
            Foto placeholder
          </figcaption>
        )}
      </m.figure>

      {/* …and half in front of it */}
      <div className="absolute inset-0 z-20">
        <FashionOrbit layer="front" />
      </div>
    </div>
  )
}
