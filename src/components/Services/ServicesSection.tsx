import { useEffect, useRef } from 'react'
import arrow from 'bootstrap-icons/icons/arrow-up-right.svg?url'
import { services, type Service } from './services'
import { ServiceVisual } from './ServiceVisual'
import './services.css'

// Cada CTA leva a conversa ao WhatsApp comercial com o assunto já identificado.
function ServiceBlock({ service }: { service: Service }) {
  const text =
    'Olá! Conheci a LOAD pelo site e gostaria de conversar sobre ' +
    service.topic +
    '.'
  return (
    <article className="service-block">
      <div className="service-copy">
        <span className="service-category">{service.category}</span>
        <h3>{service.title}</h3>
        <p>{service.body}</p>
        <a
          href={'https://wa.me/5548991491615?text=' + encodeURIComponent(text)}
          target="_blank"
          rel="noreferrer"
        >
          {service.cta}
          <img src={arrow} alt="" />
        </a>
      </div>
      <ServiceVisual service={service} />
    </article>
  )
}
// O conteúdo fica visível por padrão; a entrada suave só ocorre na primeira visita ao bloco.
export function ServicesSection() {
  const root = useRef<HTMLElement>(null)
  useEffect(() => {
    if (!root.current || !('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach(({ target, isIntersecting }) => {
          if (isIntersecting) {
            target.classList.add('in-view')
            observer.unobserve(target)
          }
        }),
      { threshold: 0.12 },
    )
    root.current
      .querySelectorAll('.service-block')
      .forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])
  return (
    <section
      className="services"
      id="servicos"
      aria-labelledby="services-title"
      ref={root}
    >
      <div className="services-inner">
        <div className="services-heading">
          <span className="service-category">Serviços e soluções</span>
          <h2 id="services-title">
            SOLUÇÕES PARA IDEIAS QUE MERECEM SAIR DO PAPEL
          </h2>
          <p>
            Da estratégia ao desenvolvimento, a LOAD cria aplicativos, sistemas
            e soluções digitais sob medida para empresas que precisam de
            tecnologia funcional, escalável e bem pensada.
          </p>
        </div>
        {services.map((service) => (
          <ServiceBlock key={service.id} service={service} />
        ))}
      </div>
    </section>
  )
}
