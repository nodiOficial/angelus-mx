import { m, useReducedMotion } from 'framer-motion'
import Sparkle from './Sparkle'

const ease = [0.22, 1, 0.36, 1]

/* Original Angelus MX logo + slogan, revealed through a soft clip mask. */
export default function BrandHeader({ logo, slogan, compact = false }) {
  const reduce = useReducedMotion()
  return (
    <header className="relative flex flex-col items-center text-center">
      <div className={`relative ${compact ? 'w-[46%] max-w-[190px]' : 'w-[66%] max-w-[300px]'}`}>
        <m.img
          src={logo.src}
          alt={logo.alt}
          width="600"
          height={Math.round(600 / logo.ratio)}
          className="block h-auto w-full"
          style={{ aspectRatio: logo.ratio }}
          initial={reduce ? { opacity: 0 } : { clipPath: 'inset(0% 100% 0% 0%)', opacity: 0.2 }}
          animate={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
          transition={{ delay: 0.15, duration: 1.25, ease }}
        />
        {!compact && (
          <Sparkle
            size={22}
            delay={1.1}
            className="absolute"
            style={{ right: '-22%', top: '-6%' }}
          />
        )}
      </div>

      {slogan && (
        <m.p
          className="slogan mt-[0.9rem]"
          initial={reduce ? { opacity: 0 } : { opacity: 0, letterSpacing: '0.62em' }}
          animate={{ opacity: 1, letterSpacing: '0.42em' }}
          transition={{ delay: 0.55, duration: 1.2, ease }}
        >
          {slogan}
        </m.p>
      )}
    </header>
  )
}
