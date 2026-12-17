import { m } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { brandIcons } from './CustomIcons'

const isDev = import.meta.env.DEV
const MotionLink = m.create(Link)

const buttonItem = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 120, damping: 18 } },
}

const tactile = {
  whileTap: { scale: 0.97 },
  whileHover: { y: -2 },
  transition: { type: 'spring', stiffness: 420, damping: 22 },
}

/**
 * Capsule button. Renders:
 *  - <Link> for internal routes (`to`)
 *  - <a target="_blank"> for configured external links (`href`)
 *  - a disabled placeholder in development when the link is not configured
 *  - nothing in production when the link is not configured
 */
export default function SocialButton({ label, icon, variant = 'soft', href, to }) {
  const Icon = brandIcons[icon]
  const internal = Boolean(to)
  const Arrow = internal ? ArrowRight : ArrowUpRight
  const content = (
    <>
      <span className="lux-btn__icon">{Icon && <Icon width="100%" height="100%" />}</span>
      <span className="lux-btn__label">
        {label}
        {!internal && !href && isDev && <span className="lux-btn__pending">Enlace pendiente (solo en dev)</span>}
      </span>
      <Arrow
        className={`lux-btn__arrow ${internal ? 'lux-btn__arrow--right' : 'lux-btn__arrow--diag'}`}
        strokeWidth={1.6}
        aria-hidden="true"
      />
    </>
  )
  const cls = `lux-btn lux-btn--${variant}`

  if (internal) {
    return (
      <m.li variants={buttonItem} className="list-none">
        <MotionLink to={to} className={cls} {...tactile}>
          {content}
        </MotionLink>
      </m.li>
    )
  }

  if (href) {
    return (
      <m.li variants={buttonItem} className="list-none">
        <m.a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={cls}
          aria-label={`${label} (se abre en una pestaña nueva)`}
          {...tactile}
        >
          {content}
        </m.a>
      </m.li>
    )
  }

  if (!isDev) return null

  return (
    <m.li variants={buttonItem} className="list-none">
      <div className={cls} role="link" aria-disabled="true" title={`${label}: enlace pendiente de configurar en src/data/socialLinks.js`}>
        {content}
      </div>
    </m.li>
  )
}
