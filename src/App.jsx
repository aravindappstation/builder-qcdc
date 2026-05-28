import { useState, useEffect, useRef } from 'react'
import Loader from './pages/Loader'
import Home from './pages/Home'
import AboutUs from './pages/AboutUs'
import Events from './pages/Events'
import CareerGuidance from './pages/CareerGuidance'
import Publications from './pages/Publications'
import News from './pages/News'
import Footer from './components/Footer'
import NavBar from './components/NavBar'

function App() {
  const [loading, setLoading] = useState(true)
  const [navVariant, setNavVariant] = useState('dark')
  const homeRef = useRef(null)

  // Loader timer
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false)
    }, 3000)
    return () => clearTimeout(timer)
  }, [])

  // Scroll-based NavBar variant switching
  useEffect(() => {
    if (loading) return

    const handleScroll = () => {
      const homeSection = homeRef.current
      if (!homeSection) return

      const homeBottom = homeSection.offsetTop + homeSection.offsetHeight
      const scrollY = window.scrollY

      // Switch to light variant once scrolled past the Home section
      if (scrollY >= homeBottom - 100) {
        setNavVariant('light')
      } else {
        setNavVariant('dark')
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [loading])

  if (loading) {
    return <Loader />
  }

  return (
    <div className="relative">
      {/* Fixed NavBar */}
      <header className="fixed top-0 left-0 right-0 z-50">
        <NavBar variant={navVariant} />
      </header>

      {/* Scrollable Sections */}
      <main>
        <section id="home" ref={homeRef}>
          <Home />
        </section>

        <section id="about-us">
          <AboutUs />
        </section>

        <section id="events" className="min-h-screen">
          <Events />
        </section>

        <section id="career-guidance" className="min-h-screen">
          <CareerGuidance />
        </section>

        <section id="publications" className="min-h-screen">
          <Publications />
        </section>

        <section id="news" className="min-h-screen">
          <News />
        </section>
      </main>

      <footer id="footer">
        <Footer />
      </footer>
    </div>
  )
}

export default App
