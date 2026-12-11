import { SiteNav } from './components/Header/SiteNav'
import { SiteFooter } from './components/Footer/SiteFooter'
import { ContactSection } from './components/Contact/ContactSection'
import { AboutSection } from './components/About/AboutSection'
import { ProjectsSection } from './components/Projects/ProjectsSection'
import { FaqSection } from './components/FAQ/FaqSection'
import { TechnologiesSection } from './components/Technologies/TechnologiesSection'
import { ServicesSection } from './components/Services/ServicesSection'
// Organiza as seções da página inicial.
import { Hero } from './components/Hero/Hero'
import { PartnershipSection } from './components/Partnership/PartnershipSection'
export default function App() {
  return (
    <>
      <SiteNav />
      <main id="inicio" tabIndex={-1}>
        <Hero />
        <ServicesSection />
        <TechnologiesSection />
        <ProjectsSection />
        <PartnershipSection />
        <FaqSection />
        <AboutSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  )
}
