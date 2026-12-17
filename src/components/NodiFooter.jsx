import { m } from 'framer-motion'

/* Discreet NODI credit. Angelus MX is always the protagonist. */
export default function NodiFooter({ label, href, delay = 1.6 }) {
  return (
    <m.footer
      className="mt-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay, duration: 0.9 }}
    >
      {href ? (
        <a href={href} target="_blank" rel="noopener noreferrer" className="powered no-underline">
          {label}
        </a>
      ) : (
        <p className="powered m-0">{label}</p>
      )}
    </m.footer>
  )
}
