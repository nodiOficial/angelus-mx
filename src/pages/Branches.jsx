import { lazy, Suspense, useState } from 'react'
import { m } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { brand } from '../data/brand'
import { branches, mapOverview } from '../data/branches'
import LuxuryCard from '../components/LuxuryCard'
import Sparkle from '../components/Sparkle'
import BranchCard from '../components/BranchCard'
import NodiFooter from '../components/NodiFooter'

// Leaflet is the heaviest piece: load it after the page is on screen.
const BranchMap = lazy(() => import('../components/BranchMap'))

const ease = [0.22, 1, 0.36, 1]

const list = {
  hidden: {},
  show: { transition: { delayChildren: 0.55, staggerChildren: 0.1 } },
}

function MapSkeleton() {
  return (
    <div className="lux-map grid place-items-center" aria-hidden="true">
      <Sparkle size={22} />
    </div>
  )
}

export default function Branches() {
  const [activeId, setActiveId] = useState(null)
  const { branchesPage: copy } = brand

  const select = (id) => {
    setActiveId(id)
    const map = document.getElementById('mapa-sucursales')
    const r = map?.getBoundingClientRect()
    if (r && (r.top < 0 || r.bottom > window.innerHeight)) {
      map.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }
  }

  return (
    <LuxuryCard className="px-[clamp(1rem,5vw,2rem)] pt-[clamp(1.1rem,4.5vw,1.5rem)] pb-[max(1.5rem,env(safe-area-inset-bottom))]">
      <header className="grid grid-cols-[2.75rem_1fr_2.75rem] items-center">
        <m.div whileTap={{ scale: 0.92 }} transition={{ type: 'spring', stiffness: 400, damping: 20 }}>
          <Link
            to="/"
            className="grid h-11 w-11 place-items-center rounded-full bg-white/70 text-[var(--magenta)] shadow-[0_6px_16px_-10px_rgba(213,0,120,0.6)] ring-1 ring-[var(--magenta)]/15 transition-colors hover:bg-[var(--soft-pink)]"
            aria-label="Regresar al inicio"
          >
            <ArrowLeft size={19} strokeWidth={1.7} />
          </Link>
        </m.div>
        <div className="flex justify-center">
          <m.img
            src={brand.logo.src}
            alt={brand.logo.alt}
            width="300"
            height={Math.round(300 / brand.logo.ratio)}
            className="h-auto w-[min(48vw,190px)]"
            style={{ aspectRatio: brand.logo.ratio }}
            initial={{ clipPath: 'inset(0% 100% 0% 0%)' }}
            animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
            transition={{ delay: 0.15, duration: 1, ease }}
          />
        </div>
        <div className="flex justify-center">
          <Sparkle size={18} delay={0.7} />
        </div>
      </header>

      <section className="mt-6 text-center" aria-labelledby="branches-title">
        <m.p
          className="eyebrow m-0 text-[var(--plum-muted)]"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8, ease }}
        >
          {copy.eyebrow}
        </m.p>
        <m.h1
          id="branches-title"
          className="headline mt-3 mb-0 !text-[clamp(1.75rem,8vw,2.35rem)]"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.9, ease }}
        >
          {copy.title.before} <span className="text-[var(--magenta)]">{copy.title.highlight}</span> {copy.title.after}
        </m.h1>
        <m.p
          className="mt-2 mb-0 text-[0.95rem] text-[var(--plum-muted)]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.45, duration: 0.8 }}
        >
          {copy.subtitle}
        </m.p>
      </section>

      <m.div
        id="mapa-sucursales"
        className="mt-6 scroll-mt-6"
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.9, ease }}
      >
        <Suspense fallback={<MapSkeleton />}>
          <BranchMap
            branches={branches}
            activeId={activeId}
            onSelect={setActiveId}
            overview={mapOverview}
          />
        </Suspense>
      </m.div>

      <m.ul className="m-0 mt-5 flex flex-col gap-3.5 p-0" variants={list} initial="hidden" animate="show">
        {branches.map((b) => (
          <BranchCard key={b.id} branch={b} active={b.id === activeId} onSelect={select} />
        ))}
      </m.ul>

      <m.p
        className="mt-9 mb-0 text-center font-serif text-[clamp(1.35rem,6vw,1.6rem)] italic text-[var(--dark-plum)]"
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, ease }}
      >
        {copy.closing.before} <span className="text-[var(--magenta)]">{copy.closing.highlight}</span>{copy.closing.after}
      </m.p>

      <NodiFooter {...brand.poweredBy} delay={0.8} />
    </LuxuryCard>
  )
}
