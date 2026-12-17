import { m } from 'framer-motion'
import { Clock, MapPin, Navigation, Phone } from 'lucide-react'
import { WhatsAppIcon } from './CustomIcons'
import { buildDirectionsUrl } from '../data/branches'
import { buildWhatsAppUrl } from '../data/socialLinks'

const isDev = import.meta.env.DEV

const PENDING_LABELS = {
  address: 'dirección',
  coordinates: 'coordenadas',
  hours: 'horario',
  phone: 'teléfono',
  whatsapp: 'WhatsApp',
  facade: 'foto de fachada',
}

const branchItem = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 110, damping: 18 } },
}

export default function BranchCard({ branch, active, onSelect }) {
  const directions = buildDirectionsUrl(branch)
  const contact = buildWhatsAppUrl(branch.whatsapp, branch.whatsappMessage)
  const canLocate = Array.isArray(branch.coordinates)
  const pending = Object.keys(PENDING_LABELS).filter((k) => !branch[k] || (Array.isArray(branch[k]) && !branch[k].length))

  const Title = canLocate ? 'button' : 'div'

  return (
    <m.li variants={branchItem} className="list-none">
      <article
        className={`relative overflow-hidden rounded-[22px] border bg-white/75 p-[clamp(1rem,4.5vw,1.35rem)] transition-[box-shadow,border-color] duration-500 ${
          active
            ? 'border-[var(--magenta)]/50 shadow-[0_16px_34px_-18px_rgba(213,0,120,0.55)]'
            : 'border-white shadow-[0_12px_30px_-20px_rgba(32,25,29,0.35)]'
        }`}
        aria-labelledby={`branch-${branch.id}`}
      >
        {branch.facade && (
          <img
            src={branch.facade}
            alt={`Fachada de Angelus MX ${branch.name}`}
            loading="lazy"
            decoding="async"
            className="mb-4 aspect-[16/9] w-full rounded-[16px] object-cover"
          />
        )}

        <Title
          {...(canLocate
            ? { type: 'button', onClick: () => onSelect(branch.id), 'aria-pressed': active, 'aria-label': `Ver ${branch.name} en el mapa` }
            : {})}
          className="flex w-full items-start justify-between gap-3 border-0 bg-transparent p-0 text-left"
        >
          <span>
            <span className="eyebrow block text-[0.62rem] text-[var(--magenta)]">Sucursal {branch.number}</span>
            <span id={`branch-${branch.id}`} className="mt-1.5 block font-serif text-[clamp(1.35rem,6vw,1.6rem)] italic leading-tight text-[var(--dark-plum)]">
              {branch.name}
            </span>
            {branch.region && <span className="mt-1 block text-sm text-[var(--plum-muted)]">{branch.region}</span>}
          </span>
          <span
            className={`grid h-9 w-9 flex-none place-items-center rounded-full ${
              active ? 'bg-[var(--magenta)] text-white' : 'bg-[var(--soft-pink)] text-[var(--magenta)]'
            } transition-colors duration-500`}
            aria-hidden="true"
          >
            <MapPin size={17} strokeWidth={1.7} />
          </span>
        </Title>

        {(branch.address || branch.hours?.length || branch.phone) && (
          <dl className="mt-4 space-y-2.5 text-sm text-[var(--plum-soft)]">
            {branch.address && (
              <div className="flex gap-2.5">
                <dt className="sr-only">Dirección</dt>
                <MapPin size={16} strokeWidth={1.6} className="mt-0.5 flex-none text-[var(--magenta)]" aria-hidden="true" />
                <dd className="m-0">{branch.address}</dd>
              </div>
            )}
            {branch.hours?.length > 0 && (
              <div className="flex gap-2.5">
                <dt className="sr-only">Horario</dt>
                <Clock size={16} strokeWidth={1.6} className="mt-0.5 flex-none text-[var(--magenta)]" aria-hidden="true" />
                <dd className="m-0">
                  {branch.hours.map((h) => (
                    <span key={h} className="block">{h}</span>
                  ))}
                </dd>
              </div>
            )}
            {branch.phone && (
              <div className="flex gap-2.5">
                <dt className="sr-only">Teléfono</dt>
                <Phone size={16} strokeWidth={1.6} className="mt-0.5 flex-none text-[var(--magenta)]" aria-hidden="true" />
                <dd className="m-0">
                  <a href={`tel:${branch.phone.replace(/[^\d+]/g, '')}`} className="text-inherit underline decoration-[var(--magenta)]/40 underline-offset-4">
                    {branch.phone}
                  </a>
                </dd>
              </div>
            )}
          </dl>
        )}

        {(directions || contact) && (
          <div className="mt-4 flex flex-col gap-2.5">
            {directions && (
              <m.a
                href={directions}
                target="_blank"
                rel="noopener noreferrer"
                className="lux-btn lux-btn--magenta justify-center !min-h-12 !text-[0.95rem]"
                whileTap={{ scale: 0.97 }}
                whileHover={{ y: -2 }}
                transition={{ type: 'spring', stiffness: 420, damping: 22 }}
              >
                <Navigation size={17} strokeWidth={1.8} aria-hidden="true" />
                <span>Cómo llegar</span>
              </m.a>
            )}
            {contact && (
              <m.a
                href={contact}
                target="_blank"
                rel="noopener noreferrer"
                className="lux-btn lux-btn--outline justify-center !min-h-12 !text-[0.95rem]"
                whileTap={{ scale: 0.97 }}
                whileHover={{ y: -2 }}
                transition={{ type: 'spring', stiffness: 420, damping: 22 }}
              >
                <WhatsAppIcon width={18} height={18} />
                <span>Contactar sucursal</span>
              </m.a>
            )}
          </div>
        )}

        {isDev && pending.length > 0 && (
          <p className="dev-tag mt-4 inline-block !normal-case !tracking-normal text-[var(--magenta-dark)]">
            Pendiente: {pending.map((k) => PENDING_LABELS[k]).join(' · ')}
          </p>
        )}
      </article>
    </m.li>
  )
}
