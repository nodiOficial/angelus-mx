import { m, useReducedMotion } from 'framer-motion'

/* Hand-drawn magenta stroke + signature, like the closing of a letter. */
export default function Signature({ text, delay = 1.1 }) {
  const reduce = useReducedMotion()
  return (
    <div className="flex flex-col items-center">
      <svg viewBox="0 0 172 28" className="h-auto w-[9.5rem]" aria-hidden="true">
        <m.path
          d="M4 23C26 15.5 52 10.5 78 10.2C88 10 80.5 21.5 89 20.6C108 18.4 138 9.6 168 7.4"
          fill="none"
          stroke="var(--magenta)"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: reduce ? 1 : 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.8 }}
          transition={{
            pathLength: { delay, duration: 1.3, ease: [0.45, 0, 0.2, 1] },
            opacity: { delay, duration: 0.1 },
          }}
        />
      </svg>
      <m.p
        className="mt-2 font-serif text-[clamp(1.2rem,5.4vw,1.45rem)] italic text-[var(--plum-soft)]"
        initial={{ opacity: 0, y: reduce ? 0 : 6 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.8 }}
        transition={{ delay: delay + 0.5, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        {text}
      </m.p>
    </div>
  )
}
