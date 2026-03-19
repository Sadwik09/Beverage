import { useState, useEffect, lazy, Suspense } from 'react'
import { useScrollProgress } from './hooks/useScrollProgress'
import { BEVERAGES, SECTION_SCROLL_MAP } from './data/beverages'
import { inverseLerp } from './utils/lerp'

import LoadingScreen from './components/ui/LoadingScreen'
import ScrollProgress from './components/ui/ScrollProgress'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import Hero from './components/sections/Hero'
import StatsBar from './components/sections/StatsBar'
import BeverageModal from './components/modals/BeverageModal'

const BeverageScene = lazy(() => import('./components/3D/BeverageScene'))
const BeverageMarquee = lazy(() => import('./components/sections/BeverageMarquee'))
const BeverageTypes = lazy(() => import('./components/sections/BeverageTypes'))
const FlavorWheel = lazy(() => import('./components/sections/FlavorWheel'))
const Ingredients = lazy(() => import('./components/sections/Ingredients'))
const MakingProcess = lazy(() => import('./components/sections/MakingProcess'))
const NutritionLab = lazy(() => import('./components/sections/NutritionLab'))
const SeasonalCalendar = lazy(() => import('./components/sections/SeasonalCalendar'))
const Specialties = lazy(() => import('./components/sections/Specialties'))
const FactsMarquee = lazy(() => import('./components/sections/FactsMarquee'))
const Contact = lazy(() => import('./components/sections/Contact'))

function getCurrentBev(progress) {
  const sections = SECTION_SCROLL_MAP
  let current = sections[0]
  for (let i = sections.length - 1; i >= 0; i--) {
    if (progress >= sections[i].progress) { current = sections[i]; break }
  }
  return BEVERAGES.find(b => b.id === current.id) || BEVERAGES[0]
}

export default function App() {
  const scrollProgress = useScrollProgress()
  const [currentBev, setCurrentBev] = useState(BEVERAGES[0])
  const [selectedBev, setSelectedBev] = useState(null)
  const [currentLabel, setCurrentLabel] = useState('Water')

  useEffect(() => {
    const bev = getCurrentBev(scrollProgress)
    setCurrentBev(bev)
    setCurrentLabel(bev.name)

    // Tint body background
    const tint = bev.color
    document.documentElement.style.setProperty('--accent', tint)
  }, [scrollProgress])

  return (
    <>
      {/* Skip to content link for accessibility */}
      <a href="#main-content" className="sr-only">
        Skip to main content
      </a>
      <LoadingScreen />
      <ScrollProgress />
      <Navbar currentBev={currentBev} />

      {/* Fixed 3D canvas */}
      <Suspense fallback={null}>
        <BeverageScene scrollProgress={scrollProgress} currentBev={currentBev} />
      </Suspense>

      {/* Live type counter */}
      <div style={{
        position: 'fixed', top: 24, right: 24, zIndex: 100,
        background: 'rgba(4,4,10,0.7)', backdropFilter: 'blur(12px)',
        border: '1px solid var(--border-subtle)', borderRadius: 8,
        padding: '6px 14px', fontSize: '0.75rem',
        color: 'var(--text-muted)', fontFamily: '"JetBrains Mono", monospace',
        display: 'none',
      }}
        id="type-counter"
      >
        Currently: {currentLabel}
      </div>

      {/* Page content */}
      <main id="main-content" style={{ position: 'relative', zIndex: 10 }}>
        <Hero currentBev={currentBev} />
        <StatsBar />

        <Suspense fallback={<SectionLoader />}>
          <BeverageMarquee />
          <BeverageTypes onSelect={setSelectedBev} />
          <FlavorWheel />
          <Ingredients />
          <MakingProcess />
          <NutritionLab />
          <SeasonalCalendar />
          <Specialties />
          <FactsMarquee />
          <Contact />
        </Suspense>
      </main>

      <Footer />

      <BeverageModal bev={selectedBev} onClose={() => setSelectedBev(null)} />
    </>
  )
}

function SectionLoader() {
  return (
    <div style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ color: 'var(--text-faint)', fontFamily: '"JetBrains Mono"', fontSize: '0.85rem' }}>
        Loading experience...
      </div>
    </div>
  )
}
