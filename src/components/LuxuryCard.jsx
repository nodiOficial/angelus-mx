import { m, useReducedMotion } from 'framer-motion'

/* Ivory editorial card that floats over the satin. */
export default function LuxuryCard({ as = 'main', className = '', children, ...rest }) {
  const reduce = useReducedMotion()
  const Tag = m[as]
  return (
    <Tag
      className={`luxury-card ${className}`}
      initial={reduce ? { opacity: 0 } : { opacity: 0, y: 28, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ type: 'spring', stiffness: 70, damping: 17, mass: 0.9 }}
      {...rest}
    >
      {children}
    </Tag>
  )
}
