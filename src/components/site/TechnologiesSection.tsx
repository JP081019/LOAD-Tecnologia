import { technologies } from '../../data/loadSite'

// Agrupa as tecnologias por tipo de trabalho, sem repetir seus dados no JSX.
export function TechnologiesSection() {
  return <section id="tecnologias" className="load-block load-technologies" aria-labelledby="technology-title">
    <div className="container load-split">
      <div><p className="load-label">02 / Tecnologias</p><h2 id="technology-title">Tecnologia certa para transformar ideias em soluções.</h2>
        <p className="load-lead">Selecionamos ferramentas e arquiteturas conforme as necessidades de cada projeto, buscando soluções eficientes, organizadas e preparadas para evoluir.</p>
      </div>
      <dl>{technologies.map(group => <div key={group.title}><dt>{group.title}</dt><dd>{group.items.join(' · ')}</dd></div>)}</dl>
    </div>
  </section>
}
