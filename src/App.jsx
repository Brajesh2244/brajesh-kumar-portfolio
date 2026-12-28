import { Analytics } from '@vercel/analytics/react'
import SplashCursor from './components/SplashCursor'
import Preloader from './components/Preloader'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import IntroVideo from './components/IntroVideo'
import TechnicalSkills from './components/TechnicalSkills'
import Services from './components/Services'
import Projects from './components/Projects'
import Internships from './components/Internships'
import Leadership from './components/Leadership'
import SoftSkills from './components/SoftSkills'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { internshipsList, leadershipList } from './data/portfolioData'

function App() {
  return (
    <>
      <SplashCursor
        VELOCITY_DISSIPATION={3}
        SPLAT_FORCE={3500}
        COLOR_UPDATE_SPEED={18}
        COLOR="#ffffff"
        RAINBOW_MODE={false}
      />
      <Preloader />
      <Navbar />
      <main>
        <Hero />
        <About />
        <IntroVideo />
        <TechnicalSkills />
        <Services />
        <Projects />
        {internshipsList && internshipsList.length > 0 && <Internships />}
        {leadershipList && leadershipList.length > 0 && <Leadership />}
        <SoftSkills />
        <Contact />
      </main>
      <Footer />
      <Analytics />
    </>
  )
}

export default App
