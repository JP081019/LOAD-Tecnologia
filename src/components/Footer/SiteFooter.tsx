import { useEffect, useRef } from 'react'
import type { MouseEvent } from 'react'
import './footer.css'

const navigation = [
  ['Início', '#inicio'],
  ['Serviços', '#servicos'],
  ['Tecnologias', '#tecnologias'],
  ['Projetos', '#projetos'],
  ['Perguntas Frequentes', '#faq'],
  ['Sobre a LOAD', '#sobre'],
  ['Contato', '#contato'],
] as const

function returnToStart(event: MouseEvent<HTMLAnchorElement>) {
  if (
    event.button !== 0 ||
    event.metaKey ||
    event.ctrlKey ||
    event.altKey ||
    event.shiftKey
  )
    return
  const target = document.getElementById('inicio')
  if (!target) return
  event.preventDefault()
  if (window.location.hash !== '#inicio')
    window.history.pushState(null, '', '#inicio')
  target.focus({ preventScroll: true })
  target.scrollIntoView({
    behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? 'auto'
      : 'smooth',
    block: 'start',
  })
}

export function SiteFooter() {
  const footer = useRef<HTMLElement>(null)

  useEffect(() => {
    const root = footer.current
    if (!root || !('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches)
          root.dataset.entered = ''
        observer.disconnect()
      },
      { threshold: 0.12 },
    )
    observer.observe(root)
    return () => observer.disconnect()
  }, [])

  return (
    <footer className="load-footer" ref={footer}>
      <div className="load-footer__inner">
        <div className="load-footer__columns">
          <div className="load-footer__brand">
            <img
              src="/Logo/load_nova_text.png"
              alt="LOAD Tecnologia"
              width="590"
              height="590"
              loading="lazy"
              decoding="async"
            />
            <p>Soluções digitais que transformam ideias em realidade.</p>
          </div>
          <nav
            aria-labelledby="load-footer-explore"
            className="load-footer__nav"
          >
            <h2 id="load-footer-explore">Explore</h2>
            <ul>
              {navigation.map(([label, href]) => (
                <li key={href}>
                  <a href={href} className="load-footer__link">
                    <span>{label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="load-footer__contact">
            <h2>Contato</h2>
            <address>
              <a
                className="load-footer__link"
                href="https://wa.me/5548991491615"
              >
                <span
                  className="load-footer__icon load-footer__icon--whatsapp"
                  aria-hidden="true"
                />
                <span>
                  <b>WhatsApp:</b> (48) 99149-1615
                </span>
              </a>
              <a className="load-footer__link" href="mailto:luiz@load.tec.br">
                <span
                  className="load-footer__icon load-footer__icon--mail"
                  aria-hidden="true"
                />
                <span>
                  <b>E-mail:</b> luiz@load.tec.br
                </span>
              </a>
            </address>
            <ul className="load-footer__socials" aria-label="Redes sociais">
              <li>
                <a
                  href="https://instagram.com/dorigonluiz"
                  aria-label="Instagram de Luiz Dorigon"
                >
                  <span
                    className="load-footer__icon load-footer__icon--instagram"
                    aria-hidden="true"
                  />
                </a>
              </li>
              <li>
                <a
                  href="https://linkedin.com/in/luizotaviodorigon"
                  aria-label="LinkedIn de Luiz Otávio Dorigon"
                >
                  <span
                    className="load-footer__icon load-footer__icon--linkedin"
                    aria-hidden="true"
                  />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="load-footer__legal">
          <p>
            <strong>LOAD Tecnologia LTDA</strong>{' '}
            <span>CNPJ: 63.824.248/0001-97</span>
          </p>
          <address>
            Rua Vitório Ropelato, 111 — AP 204, Bloco A — Taboão — Rio do Sul/SC
            — CEP 89160-362
          </address>
        </div>

        <div className="load-footer__last">
          <p>
            © {new Date().getFullYear()} LOAD Tecnologia. Todos os direitos
            reservados.
          </p>
          <a
            href="#inicio"
            className="load-footer__top"
            aria-label="Voltar ao início da página"
            onClick={returnToStart}
          >
            <span
              className="load-footer__icon load-footer__icon--top"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </footer>
  )
}
