import Header from './components/Header'
import Hero from './components/Hero'
import Offers from './components/Offers'
import Services from './components/Services'
import Recycling from './components/Recycling'
import Highlights from './components/Highlights'
import HowItWorks from './components/HowItWorks'
import Testimonials from './components/Testimonials'
import Location from './components/Location'
import CTA from './components/CTA'
import FAQ from './components/FAQ'
import Footer from './components/Footer'
import StickyBar from './components/StickyBar'

function App() {
  return (
    <div className="min-h-screen bg-dark-900">
      <Header />
      <main>
        <Hero />
        <Offers />
        <Services />
        <Recycling />
        <Highlights />
        <Testimonials />
        <HowItWorks />
        <Location />
        <CTA />
        <FAQ />
      </main>
      <Footer />
      <StickyBar />
    </div>
  )
}

export default App
