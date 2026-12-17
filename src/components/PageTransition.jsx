import { m, useReducedMotion } from 'framer-motion'

const variants = {
  initial: (dir) => ({ opacity: 0, x: dir * 48, scale: 0.985 }),
  enter: { opacity: 1, x: 0, scale: 1 },
  exit: (dir) => ({ opacity: 0, x: dir * -48, scale: 0.985 }),
}

/* Route wrapper: fade + horizontal glide + light scale. The silk background stays put. */
export default function PageTransition({ children, direction = 1 }) {
  const reduce = useReducedMotion()
  return (
    <m.div
      className="page-shell"
      custom={direction}
      variants={reduce ? { initial: { opacity: 0 }, enter: { opacity: 1 }, exit: { opacity: 0 } } : variants}
      initial="initial"
      animate="enter"
      exit="exit"
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </m.div>
  )
}
