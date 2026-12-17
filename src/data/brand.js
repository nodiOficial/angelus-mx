/**
 * Angelus MX — brand content.
 * Edit this file to change copy and brand assets without touching components.
 */
import logo from '../assets/brand/angelus-logo.svg'
import portrait from '../assets/images/portrait-placeholder.webp'

export const brand = {
  name: 'Angelus MX',
  slogan: 'La sensualidad de ser tú.',

  // Logo vectorized from the approved design.
  // TODO(NODI): replace with the official Angelus MX vector logo when the client sends it.
  logo: {
    src: logo,
    alt: 'Angelus MX',
    // Original proportion of the artwork (width / height). Prevents layout shift.
    ratio: 1801 / 513,
  },

  // Editorial portrait inside the arch.
  // PLACEHOLDER: cropped from the approved design mockup.
  // TODO(NODI): replace with a real Angelus MX campaign photo (portrait, ≥ 1000px wide, WebP/AVIF).
  portrait: {
    src: portrait,
    alt: 'Modelo con blazer magenta de Angelus MX',
    isPlaceholder: true,
    // Focal point for object-position (keeps the face centred on any crop).
    position: '50% 30%',
  },

  headline: {
    before: 'La',
    highlight: 'elegancia',
    after: 'comienza contigo.',
  },

  signature: 'Con amor, Angelus.',

  branchesPage: {
    eyebrow: 'Encuéntranos',
    // Rendered as: before + highlight (magenta) + after
    title: { before: 'Tu próximo', highlight: 'look', after: 'te espera.' },
    subtitle: 'Descubre nuestras boutiques.',
    closing: { before: 'Nos encantará', highlight: 'verte', after: '.' },
  },

  poweredBy: {
    label: 'Powered by NODI',
    // Optional link to NODI. Leave null to render plain text.
    href: null,
  },
}
