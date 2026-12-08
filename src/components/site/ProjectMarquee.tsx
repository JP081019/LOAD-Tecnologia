import { useState } from 'react'
import { projectNames } from '../../data/loadSite'
import { Icon } from '../Icon'

// A cópia visual fecha o loop do carrossel e é ignorada por leitores de tela.
export function ProjectMarquee() {
  const [paused, setPaused] = useState(false)
  return <section id="projetos" className="load-block load-projects" aria-labelledby="projects-title">
    <div className="container">
      <p className="load-label">03 / Projetos</p>
      <div className="load-project-heading"><h2 id="projects-title">Experiência construída em projetos reais.</h2>
        <div className="load-project-actions">
          <button type="button" className="load-marquee-control" aria-controls="load-project-strip" onClick={() => setPaused(!paused)}>
            <Icon name={paused ? 'play' : 'pause'}/>{paused ? 'Retomar faixa' : 'Pausar faixa'}
          </button>
        </div>
      </div>
      <p className="load-lead">Algumas empresas com projetos nos quais a LOAD trabalhou.</p>
    </div>
    <div id="load-project-strip" className="load-marquee" tabIndex={0} data-paused={paused} aria-label="Empresas dos projetos">
      <div className="load-marquee-track">
        {[0, 1].map(copy => <ul key={copy} aria-hidden={copy === 1 ? true : undefined}>
          {projectNames.map(name => <li key={name}>{name}</li>)}
        </ul>)}
      </div>
    </div>
  </section>
}
