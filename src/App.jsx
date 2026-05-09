import AgencySection from "./components/AgencySection"
import FeaturedWork from "./components/FeaturedWork"
import Footer from "./components/Footer"
import Hero from "./components/Hero"
import Legacy from "./components/Legacy"
import Navbar from "./components/Navbar"
import News from "./components/News"
import PlatformsRow from "./components/PlatformsRow"
import Services from "./components/Services"
import TickerBand from "./components/TickerBand"

function App() {
  return (
    <main className="min-h-screen bg-[#f8f7f4] text-black">
      {/* Navbar */}
      <Navbar />

      {/* Hero */}
      <Hero />

      {/* Platform row */}
      <PlatformsRow />

      {/* Agency section */}
      <AgencySection />

      {/* Featured work */}
      <FeaturedWork />

      {/* Services */}
      <Services />

      {/* Ticker band */}
      <TickerBand />

      {/* Legacy */}
      <Legacy />

      {/* News */}
      <News />

      {/* Footer */}
      <Footer />
    </main>
  )
}

export default App
