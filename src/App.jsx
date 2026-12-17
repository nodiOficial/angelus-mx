import { lazy, Suspense, useState } from 'react'
import { AnimatePresence, LazyMotion, MotionConfig, domAnimation } from 'framer-motion'
import { Route, Routes, useLocation } from 'react-router-dom'
import SilkBackground from './components/SilkBackground'
import PageTransition from './components/PageTransition'
import Home from './pages/Home'

// The branches page (and Leaflet) is only downloaded when it's needed.
const Branches = lazy(() => import('./pages/Branches'))

const ORDER = { '/': 0, '/sucursales': 1 }

export default function App() {
  const location = useLocation()
  // Forward (→) when going deeper, backward (←) when returning home.
  const [nav, setNav] = useState({ path: location.pathname, direction: 1 })
  if (nav.path !== location.pathname) {
    const direction = (ORDER[location.pathname] ?? 0) >= (ORDER[nav.path] ?? 0) ? 1 : -1
    setNav({ path: location.pathname, direction })
  }
  const { direction } = nav

  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <SilkBackground />
        <AnimatePresence
          mode="wait"
          initial={false}
          custom={direction}
          onExitComplete={() => window.scrollTo({ top: 0, behavior: 'instant' })}
        >
          <Routes location={location} key={location.pathname}>
            <Route
              path="/"
              element={
                <PageTransition direction={direction}>
                  <Home />
                </PageTransition>
              }
            />
            <Route
              path="/sucursales"
              element={
                <PageTransition direction={direction}>
                  <Suspense fallback={null}>
                    <Branches />
                  </Suspense>
                </PageTransition>
              }
            />
            <Route
              path="*"
              element={
                <PageTransition direction={direction}>
                  <Home />
                </PageTransition>
              }
            />
          </Routes>
        </AnimatePresence>
      </MotionConfig>
    </LazyMotion>
  )
}
