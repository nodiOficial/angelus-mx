/**
 * Angelus MX — social & contact links.
 *
 * Fill in the values marked with `null`. A button whose link is not configured:
 *   - in development (`npm run dev`) is shown disabled with a "Pendiente" tag,
 *   - in production (`npm run build`) is hidden, so nothing pretends to work.
 *
 * NEVER guess handles or phone numbers: use the ones confirmed by Angelus MX.
 */

export const social = {
  // Full profile URL, e.g. 'https://www.instagram.com/<usuario>/'
  instagram: 'https://www.instagram.com/angelus_mx?utm_source=ig_web_button_share_sheet&lqvp=ZDNlZDc0MzIxNw==',
  // Full page URL, e.g. 'https://www.facebook.com/<pagina>'
  facebook: 'https://www.facebook.com/angeluslsdt/?ref=PRODASH_UPSELL_xav_ig_profile_page_web#',
  // Full profile URL, e.g. 'https://www.tiktok.com/@<usuario>'
  tiktok: 'https://www.tiktok.com/@angelusmx?_r=1&_t=ZS-9CJLMIhCJK0',
}

export const whatsapp = {
  // International format, digits only. Mexico: 52 + 10 digits, e.g. '52722XXXXXXX'
  phone: null,
  message: '¡Hola! Me gustaría conocer más sobre Angelus MX.',
}

/** Builds a wa.me link, or null when the phone is missing/invalid. */
export function buildWhatsAppUrl(phone, message) {
  const digits = String(phone ?? '').replace(/\D/g, '')
  if (digits.length < 10) return null
  const text = message ? `?text=${encodeURIComponent(message)}` : ''
  return `https://wa.me/${digits}${text}`
}

/**
 * Order and look of the main buttons (matches the approved design).
 * `variant` maps to a style in SocialButton.jsx.
 */
export const mainLinks = [
  { id: 'instagram', label: 'Instagram', icon: 'instagram', variant: 'soft', href: social.instagram },
  { id: 'facebook', label: 'Facebook', icon: 'facebook', variant: 'plum', href: social.facebook },
  { id: 'tiktok', label: 'TikTok', icon: 'tiktok', variant: 'soft', href: social.tiktok },
  {
    id: 'whatsapp',
    label: 'Hablemos por WhatsApp',
    icon: 'whatsapp',
    variant: 'magenta',
    href: 'https://wa.me/c/5217225310188',
  },
  { id: 'branches', label: 'Nuestras sucursales', icon: 'location', variant: 'outline', to: '/sucursales' },
]
