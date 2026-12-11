import { useState, type CSSProperties } from 'react'
import plus from 'bootstrap-icons/icons/plus-lg.svg?url'
import minus from 'bootstrap-icons/icons/dash-lg.svg?url'
import './faq.css'

const questions = [
  {
    id: 'processo',
    question: 'Como funciona o desenvolvimento de um projeto?',
    answer:
      'Começamos entendendo sua ideia, suas necessidades e os objetivos do negócio. A partir disso, avaliamos a melhor solução e elaboramos uma proposta.',
  },
  {
    id: 'plataformas',
    question: 'Vocês desenvolvem para celular e computador?',
    answer: 'Sim. O projeto pode contemplar plataformas mobile, web e desktop.',
  },
  {
    id: 'offline',
    question: 'O aplicativo pode funcionar sem internet?',
    answer:
      'Sim, quando essa funcionalidade faz parte dos requisitos. O aplicativo pode armazenar dados localmente e sincronizá-los quando houver conexão.',
  },
  {
    id: 'brasil',
    question: 'A LOAD atende clientes de todo o Brasil?',
    answer:
      'Sim. A LOAD está localizada em Rio do Sul, Santa Catarina, e pode atender clientes remotamente em todas as regiões do Brasil.',
  },
  {
    id: 'orcamento',
    question: 'Como posso solicitar um orçamento?',
    answer:
      'Entre em contato pelo WhatsApp para apresentar sua ideia e conversar sobre as necessidades do projeto.',
  },
  {
    id: 'desenvolvedor',
    question: 'Vou conversar diretamente com o desenvolvedor?',
    answer:
      'Sim. O atendimento direto com o desenvolvedor é um dos diferenciais da LOAD.',
  },
] as const

const toggleIcons = {
  '--faq-plus': 'url("' + plus + '")',
  '--faq-minus': 'url("' + minus + '")',
} as CSSProperties

export function FaqSection() {
  const [active, setActive] = useState<string | null>(null)

  return (
    <section className="load-faq" id="faq" aria-labelledby="load-faq-title">
      <div className="load-faq__inner">
        <header className="load-faq__intro">
          <p className="load-faq__index">
            <span>04</span> / Perguntas Frequentes
          </p>
          <h2 id="load-faq-title">
            <span>Tire suas</span>{' '}
            <span className="load-faq__accent">dúvidas!</span>
          </h2>
          <p className="load-faq__lead">
            Tudo o que você precisa saber para tirar sua ideia do papel.
          </p>
        </header>
        <div className="load-faq__content">
          <div className="load-faq__items" style={toggleIcons}>
            {questions.map(({ id, question, answer }) => {
              const open = active === id
              const trigger = 'load-faq-question-' + id
              const panel = 'load-faq-answer-' + id
              return (
                <div className="load-faq__item" key={id} data-open={open}>
                  <h3 className="load-faq__question">
                    <button
                      type="button"
                      id={trigger}
                      aria-expanded={open}
                      aria-controls={panel}
                      onClick={() =>
                        setActive((current) => (current === id ? null : id))
                      }
                    >
                      <span>{question}</span>
                      <span className="load-faq__toggle" aria-hidden="true" />
                    </button>
                  </h3>
                  <div
                    className="load-faq__panel"
                    id={panel}
                    role="region"
                    aria-labelledby={trigger}
                    inert={!open}
                    aria-hidden={!open}
                  >
                    <div className="load-faq__clip">
                      <p className="load-faq__answer">{answer}</p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
          <p className="load-faq__cta">
            Ainda tem alguma dúvida?{' '}
            <a
              href="https://wa.me/5548991491615"
              target="_blank"
              rel="noreferrer"
            >
              Converse com a LOAD
              <span className="load-faq__sr-only"> (abre em nova aba)</span>
            </a>
          </p>
        </div>
      </div>
    </section>
  )
}
