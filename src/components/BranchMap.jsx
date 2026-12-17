import { useEffect, useMemo, useRef } from 'react'
import { MapContainer, Marker, Popup, TileLayer, ZoomControl, useMap } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { mapPinSvg } from './CustomIcons'
import { buildDirectionsUrl } from '../data/branches'

const isDev = import.meta.env.DEV

const pin = (active) =>
  L.divIcon({
    html: mapPinSvg(active),
    className: `lux-pin${active ? ' lux-pin--active' : ''}`,
    iconSize: [34, 44],
    iconAnchor: [17, 43],
    popupAnchor: [0, -40],
  })

/* Smoothly follows the selected branch. */
function FlyToActive({ branches, activeId, markers }) {
  const map = useMap()
  useEffect(() => {
    const b = branches.find((x) => x.id === activeId)
    if (!b?.coordinates) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    map.flyTo(b.coordinates, Math.max(map.getZoom(), 16), { duration: reduce ? 0 : 1.2, easeLinearity: 0.2 })
    const open = () => markers.current[b.id]?.openPopup()
    if (reduce) open()
    else map.once('moveend', open)
  }, [activeId, branches, map, markers])
  return null
}

/* Fits all verified locations in view on first load. */
function FitBounds({ points }) {
  const map = useMap()
  useEffect(() => {
    if (points.length > 1) map.fitBounds(points, { padding: [48, 48], maxZoom: 15 })
  }, [map, points])
  return null
}

export default function BranchMap({ branches, activeId, onSelect, overview, className = '' }) {
  const markers = useRef({})
  const located = useMemo(() => branches.filter((b) => Array.isArray(b.coordinates)), [branches])
  const points = useMemo(() => located.map((b) => b.coordinates), [located])
  const center = located.length === 1 ? located[0].coordinates : overview.center
  const zoom = located.length === 1 ? 15 : overview.zoom

  return (
    <div className={`lux-map ${className}`}>
      <MapContainer
        center={center}
        zoom={zoom}
        zoomControl={false}
        scrollWheelZoom={false}
        attributionControl
        style={{ height: '100%', width: '100%' }}
      >
        <TileLayer
          url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          maxZoom={19}
        />
        <ZoomControl position="bottomright" />
        <FitBounds points={points} />
        <FlyToActive branches={branches} activeId={activeId} markers={markers} />

        {located.map((b) => {
          const directions = buildDirectionsUrl(b)
          return (
            <Marker
              key={b.id}
              position={b.coordinates}
              icon={pin(b.id === activeId)}
              title={`Angelus MX ${b.name}`}
              ref={(m) => {
                if (m) markers.current[b.id] = m
              }}
              eventHandlers={{ click: () => onSelect(b.id) }}
            >
              <Popup>
                <p className="eyebrow m-0 text-[0.6rem] text-[var(--magenta)]">Sucursal {b.number}</p>
                <p className="m-0 mt-1 font-serif text-lg italic text-[var(--dark-plum)]">{b.name}</p>
                {b.address && <p className="m-0 mt-1 text-xs text-[var(--plum-muted)]">{b.address}</p>}
                {directions && (
                  <a
                    href={directions}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-block text-xs font-bold text-[var(--magenta)]"
                  >
                    Cómo llegar →
                  </a>
                )}
              </Popup>
            </Marker>
          )
        })}
      </MapContainer>

      {isDev && located.length === 0 && (
        <div className="pointer-events-none absolute inset-x-3 top-3 z-[500] flex justify-center">
          <span className="dev-tag bg-white/90 text-[var(--magenta-dark)]">
            Coordenadas pendientes · src/data/branches.js
          </span>
        </div>
      )}
    </div>
  )
}
