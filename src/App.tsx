import { Header, Contact } from './components/layout/Header'
import { SiteFooter } from './components/layout/SiteFooter'
import { Icon } from './components/Icon'
import { Journey } from './components/hero/Journey'
import { Workbench } from './components/hero/Workbench'
import { ServicesSection } from './components/site/ServicesSection'
import { TechnologiesSection } from './components/site/TechnologiesSection'
import { ProjectMarquee } from './components/site/ProjectMarquee'
import { FAQSection } from './components/site/FAQSection'
import { AboutSection } from './components/site/AboutSection'
import { ContactSection } from './components/site/ContactSection'
import './styles/site-sections.css'

// Mantém a ordem da página; cada seção cuida das próprias interações.
export function App() {
  return (
    <>
      <div id="inicio"/>
      <a className="skip" href="#conteudo">Ir para o conteúdo</a>
      <Header/>
      <main id="conteudo">
        <div className="container">
          <section className="intro">
            <div className="intro-copy">
              <p className="kicker"><span/>Da ideia ao produto</p>
              <h1>Toda grande solução começa com uma <em>ideia.</em></h1>
              <p className="lead">Transformamos ideias em aplicativos e sistemas sob medida para diferentes negócios e plataformas.</p>
              <div className="actions"><Contact/><a href="#ideia">Veja como criamos</a></div>
            </div>
            <Workbench stage={0}/>
          </section>
          <a className="invite" href="#ideia">Acompanhe uma ideia ganhar vida <Icon name="arrow"/></a>
          <Journey/>
        </div>
        <ServicesSection/>
        <TechnologiesSection/>
        <ProjectMarquee/>
        <FAQSection/>
        <AboutSection/>
        <ContactSection/>
      </main>
      <SiteFooter/>
    </>
  )
}
