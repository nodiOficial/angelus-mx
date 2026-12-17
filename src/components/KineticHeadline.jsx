import { m, useReducedMotion } from 'framer-motion'

const ease = [0.22, 1, 0.36, 1]

function Word({ children, delay, highlight = false, reduce }) {
  return (
    <span className="inline-block overflow-hidden pr-[0.08em] -mr-[0.08em] pb-[0.16em] -mb-[0.16em] align-bottom">
      <m.span
        className={`inline-block ${highlight ? 'headline-highlight' : ''}`}
        initial={reduce ? { opacity: 0 } : { y: '108%', rotate: highlight ? 4 : 2, opacity: 0 }}
        animate={{ y: '0%', rotate: 0, opacity: 1 }}
        transition={{ delay, duration: highlight ? 1.1 : 0.9, ease }}
      >
        {children}
      </m.span>
    </span>
  )
}

/* "La elegancia / comienza contigo." revealed word by word; «elegancia» gets its own shimmer. */
export default function KineticHeadline({ before, highlight, after, delay = 0.7 }) {
  const reduce = useReducedMotion()
  const afterWords = after.split(' ')
  return (
    <h1 className="headline m-0 text-center">
      <span className="block">
        <Word delay={delay} reduce={reduce}>{before}</Word>{' '}
        <Word delay={delay + 0.12} highlight reduce={reduce}>{highlight}</Word>
      </span>
      <span className="block">
        {afterWords.map((w, i) => (
          <span key={w + i}>
            <Word delay={delay + 0.26 + i * 0.1} reduce={reduce}>{w}</Word>
            {i < afterWords.length - 1 ? ' ' : ''}
          </span>
        ))}
      </span>
    </h1>
  )
}
