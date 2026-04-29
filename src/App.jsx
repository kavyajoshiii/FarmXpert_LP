import { ThemeProvider } from './ThemeContext'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Problem from './components/Problem'
import Innovation from './components/Innovation'
import SolutionJourney from './components/SolutionJourney'
import Features from './components/Features'
import Hardware from './components/Hardware'
import AIIntelligence from './components/AIIntelligence'
import DashboardPreview from './components/DashboardPreview'
import Stats from './components/Stats'
import Team from './components/Team'
import Footer from './components/Footer'

export default function App() {
  return (
    <ThemeProvider>
      <Navbar />
      <main>
        <Hero />
        <hr className="section-divider" />
        <section id="about">
          <Problem />
        </section>
        <hr className="section-divider" />
        <Innovation />
        <hr className="section-divider" />
        <SolutionJourney />
        <hr className="section-divider" />
        <Features />
        <hr className="section-divider" />
        <Hardware />
        <hr className="section-divider" />
        <AIIntelligence />
        <hr className="section-divider" />
        <DashboardPreview />
        <hr className="section-divider" />
        <Stats />
        <hr className="section-divider" />
        <Team />
        <hr className="section-divider" />
        <Footer />
      </main>
    </ThemeProvider>
  )
}
