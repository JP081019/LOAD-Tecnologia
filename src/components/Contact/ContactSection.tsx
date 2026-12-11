import { useEffect, useRef } from 'react'
import './contact.css'

const email = 'luiz@load.tec.br'
const whatsapp =
  'https://wa.me/5548991491615?text=' +
  encodeURIComponent('Olá! Gostaria de conversar sobre uma ideia de projeto.')

export function ContactSection() {
  const section = useRef<HTMLElement>(null)
  const word = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const root = section.current
    const brand = word.current
    if (!root || !brand) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)')
    const observer =
      'IntersectionObserver' in window
        ? new IntersectionObserver(
            ([entry]) => {
              if (!entry.isIntersecting) return
              if (!reduced.matches) root.dataset.entered = ''
              observer?.disconnect()
            },
            { threshold: 0.2 },
          )
        : null
    observer?.observe(root)

    let frame = 0
    let point = { x: 0, y: 0 }
    const move = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' || !fine.matches || reduced.matches)
        return
      point = { x: event.clientX, y: event.clientY }
      if (frame) return
      frame = window.requestAnimationFrame(() => {
        frame = 0
        const rect = root.getBoundingClientRect()
        brand.style.setProperty('--contact-x', `${point.x - rect.left}px`)
        brand.style.setProperty('--contact-y', `${point.y - rect.top}px`)
        root.dataset.pointer = ''
      })
    }
    const leave = () => {
      if (frame) window.cancelAnimationFrame(frame)
      frame = 0
      delete root.dataset.pointer
    }
    const onPreference = () => {
      leave()
      if (reduced.matches) {
        delete root.dataset.entered
        observer?.disconnect()
      }
    }

    root.addEventListener('pointermove', move, { passive: true })
    root.addEventListener('pointerleave', leave)
    root.addEventListener('pointercancel', leave)
    fine.addEventListener('change', onPreference)
    reduced.addEventListener('change', onPreference)
    return () => {
      leave()
      observer?.disconnect()
      root.removeEventListener('pointermove', move)
      root.removeEventListener('pointerleave', leave)
      root.removeEventListener('pointercancel', leave)
      fine.removeEventListener('change', onPreference)
      reduced.removeEventListener('change', onPreference)
    }
  }, [])

  return (
    <section
      id="contato"
      className="load-contact"
      aria-labelledby="load-contact-title"
      ref={section}
    >
      <div className="load-contact__word" aria-hidden="true" ref={word}>
        LOAD
      </div>
      <div className="load-contact__inner">
        <p className="load-contact__index">
          <span>06</span> / VAMOS CONVERSAR
        </p>
        <h2 id="load-contact-title">
          <span>A PRÓXIMA GRANDE</span> <span>IDEIA PODE SER</span>{' '}
          <em>A SUA.</em>
        </h2>
        <p className="load-contact__lead">
          De uma necessidade simples a um sistema completo. Conte o que você
          imagina e vamos explorar as possibilidades.
        </p>
        <div className="load-contact__actions">
          <a className="load-contact__cta" href={whatsapp}>
            <span className="load-contact__cta-face">
              Conte sua ideia{' '}
              <span className="load-contact__arrow" aria-hidden="true" />
            </span>
            <span
              className="load-contact__cta-face load-contact__cta-fill"
              aria-hidden="true"
            >
              Conte sua ideia <span className="load-contact__arrow" />
            </span>
          </a>
          <p className="load-contact__email">
            ou escreva para <a href={`mailto:${email}`}>{email}</a>
          </p>
        </div>
      </div>
    </section>
  )
}
