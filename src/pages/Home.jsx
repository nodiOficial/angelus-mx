import { m } from 'framer-motion'
import { brand } from '../data/brand'
import { mainLinks } from '../data/socialLinks'
import LuxuryCard from '../components/LuxuryCard'
import BrandHeader from '../components/BrandHeader'
import FashionPortrait from '../components/FashionPortrait'
import KineticHeadline from '../components/KineticHeadline'
import SocialButton from '../components/SocialButton'
import Signature from '../components/Signature'
import NodiFooter from '../components/NodiFooter'

const list = {
  hidden: {},
  show: { transition: { delayChildren: 0.75, staggerChildren: 0.08 } },
}

export default function Home() {
  return (
    <LuxuryCard className="px-[clamp(0.9rem,5.6vw,2.4rem)] pt-[clamp(1.9rem,8vw,2.6rem)] pb-[max(1.5rem,env(safe-area-inset-bottom))]">
      <BrandHeader logo={brand.logo} slogan={brand.slogan} />

      <div className="mt-[clamp(1.4rem,6vw,2rem)]">
        <FashionPortrait {...brand.portrait} />
      </div>

      <div className="mt-[clamp(1.1rem,5vw,1.5rem)]">
        <KineticHeadline {...brand.headline} />
      </div>

      <nav aria-label="Redes sociales y contacto" className="mt-[clamp(1.35rem,6vw,1.9rem)]">
        <m.ul
          className="m-0 flex flex-col gap-[clamp(0.7rem,3vw,0.9rem)] p-0"
          variants={list}
          initial="hidden"
          animate="show"
        >
          {mainLinks.map((link) => (
            <SocialButton key={link.id} {...link} />
          ))}
        </m.ul>
      </nav>

      <div className="mt-8">
        <Signature text={brand.signature} />
      </div>

      <NodiFooter {...brand.poweredBy} />
    </LuxuryCard>
  )
}
