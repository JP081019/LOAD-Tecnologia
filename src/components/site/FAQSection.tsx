import { useState } from 'react'
import { questions, whatsappUrl } from '../../data/loadSite'
import { Icon } from '../Icon'

// Mantém no máximo uma resposta aberta e deixa as demais fora da navegação.
export function FAQSection() {
  const [openQuestion, setOpenQuestion] = useState<number | null>(null)
  return <section id="faq" className="load-block load-faq" aria-labelledby="faq-title">
    <div className="container load-split">
      <div><p className="load-label">04 / Perguntas frequentes</p><h2 id="faq-title">Talvez a sua dúvida seja o começo do próximo projeto.</h2>
        <p className="load-lead">Não encontrou sua resposta?</p>
        <a className="load-link" href={whatsappUrl} target="_blank" rel="noreferrer">Converse com a LOAD <Icon name="diagonal"/></a>
      </div>
      <div className="load-faq-list">
        {questions.map(([question, answer], index) => {
          const expanded = openQuestion === index
          const triggerId = 'load-faq-question-' + index
          const answerId = 'load-faq-answer-' + index
          return <div className="load-faq-item" key={question}>
            <h3><button id={triggerId} className="load-faq-trigger" type="button"
              aria-expanded={expanded} aria-controls={answerId}
              onClick={() => setOpenQuestion(current => current === index ? null : index)}>
              {question}<span className="load-faq-indicator" aria-hidden="true"><Icon name="add"/><Icon name="minus"/></span>
            </button></h3>
            <div id={answerId} className="load-faq-answer" data-open={expanded}
              role="region" aria-labelledby={triggerId} aria-hidden={!expanded} inert={!expanded}>
              <div className="load-faq-answer-inner"><p>{answer}</p></div>
            </div>
          </div>
        })}
      </div>
    </div>
  </section>
}
