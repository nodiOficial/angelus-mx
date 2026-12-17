/**
 * Angelus MX — boutiques.
 *
 * Only verified data goes here. Every field left as `null` is simply not shown
 * in production, and its action (map marker, "Cómo llegar", "Contactar") is hidden.
 *
 * coordinates: [latitude, longitude]  e.g. [19.29, -99.65]
 *   → Copy them from Google Maps (right click on the exact storefront → first row).
 * hours: array of lines, e.g. ['Lunes a sábado · 10:00 – 20:00', 'Domingo · 11:00 – 18:00']
 * whatsapp: branch number in international format, digits only, e.g. '52722XXXXXXX'
 * facade: imported image of the storefront (put files in src/assets/images/branches/)
 */

export const branches = [
  {
    id: 'toluca-centro',
    number: '01',
    name: 'Toluca Centro',
    region: 'Estado de México',
    address: 'Calle Benito Juárez Nte. 113-A, Centro, 50000 Toluca de Lerdo, Méx.',
    coordinates: [19.291496358935415, -99.65453553585917],
    hours: [
      'Lunes a sábado · 10:00 – 19:30',
      'Domingo · 11:00 – 17:00',
    ],
    phone: '+527226660998',
    whatsapp: null,
    whatsappMessage: '¡Hola! Me gustaría visitar Angelus MX Toluca Centro.',
    facade: null,
  },
  {
    id: 'san-mateo-atenco',
    number: '02',
    name: 'San Mateo Atenco',
    region: 'Estado de México',
    address: 'Av. Independencia 88-2, Barrio de la Concepción, 52104 San Mateo Atenco, Méx.',
    coordinates: [19.263937123849875, -99.53247856756651],
    hours: [
      'Lunes y martes · 11:30 – 19:00',
      'Miércole a viernes · 11:00 – 19:00',
      'Sábado y domingo · 10:00 – 19:00',
    ],
    phone: '+527225575474',
    whatsapp: null,
    whatsappMessage: '¡Hola! Me gustaría visitar Angelus MX San Mateo Atenco.',
    facade: null,
  },
]

/**
 * Initial map view while there are no verified coordinates:
 * a general view of the Toluca – San Mateo Atenco area (no markers).
 */
export const mapOverview = {
  center: [19.28, -99.6],
  zoom: 11,
}

/** Google Maps directions link from coordinates or address. null if neither exists. */
export function buildDirectionsUrl(branch) {
  const destination = branch.coordinates
    ? branch.coordinates.join(',')
    : branch.address
      ? `${branch.address}`
      : null
  if (!destination) return null
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(destination)}`
}
