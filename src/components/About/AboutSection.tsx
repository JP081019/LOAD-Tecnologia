import { useLayoutEffect, useRef } from 'react'
import './about.css'

const metrics = [
  {
    value: 12,
    suffix: '+',
    label: 'Anos de experiência profissional em desenvolvimento',
  },
  { value: 10, suffix: '', label: 'Empresas atendidas' },
] as const

const differences = [
  {
    icon: 'code',
    title: 'Desenvolvimento sob medida',
    description:
      'Aplicativos e sistemas pensados para resolver problemas reais, sem depender de soluções genéricas.',
  },
  {
    icon: 'chat',
    title: 'Contato direto com o desenvolvedor',
    description:
      'Uma comunicação mais próxima durante a definição e o desenvolvimento de cada projeto.',
  },
] as const

export function AboutSection() {
  const section = useRef<HTMLElement>(null)
  const metricList = useRef<HTMLDListElement>(null)

  useLayoutEffect(() => {
    const root = section.current
    const list = metricList.current
    if (!root || !list || !('IntersectionObserver' in window)) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const values = Array.from(
      list.querySelectorAll<HTMLElement>('[data-about-value]'),
    )
    let frame = 0
    let started = false

    function displayFinalValues() {
      window.cancelAnimationFrame(frame)
      values.forEach((node, index) => {
        const metric = metrics[index]
        node.textContent = String(metric.value) + metric.suffix
      })
    }

    const reveal = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || !entry.rootBounds) return
        if (!reducedMotion.matches) root.dataset.revealed = ''
        reveal.disconnect()
      },
      { threshold: 0.08 },
    )
    reveal.observe(root)

    const count = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || started) return
        started = true
        count.disconnect()
        if (reducedMotion.matches) return

        list.dataset.counting = ''
        const start = performance.now()
        values.forEach((node) => {
          node.textContent = '0'
        })
        function advance(now: number) {
          const progress = Math.min(1, Math.max(0, (now - start) / 1250))
          if (progress === 1) {
            displayFinalValues()
            return
          }

          const eased = 1 - (1 - progress) ** 2
          values.forEach((node, index) => {
            const next = String(Math.floor(metrics[index].value * eased))
            if (node.textContent !== next) node.textContent = next
          })
          frame = window.requestAnimationFrame(advance)
        }
        frame = window.requestAnimationFrame(advance)
      },
      { threshold: 0.28 },
    )
    if (!reducedMotion.matches) {
      values.forEach((node) => {
        node.textContent = '0'
      })
      count.observe(list)
    }

    const respectPreference = (event: MediaQueryListEvent) => {
      if (!event.matches) return
      delete root.dataset.revealed
      delete list.dataset.counting
      started = true
      count.disconnect()
      displayFinalValues()
    }
    reducedMotion.addEventListener('change', respectPreference)

    return () => {
      reveal.disconnect()
      count.disconnect()
      window.cancelAnimationFrame(frame)
      reducedMotion.removeEventListener('change', respectPreference)
    }
  }, [])

  return (
    <section
      ref={section}
      className="load-about"
      id="sobre"
      aria-labelledby="load-about-title"
    >
      <div className="load-about__orbit" aria-hidden="true">
        <svg viewBox="0 0 920 610" fill="none" focusable="false">
          <g transform="rotate(-24 490 310)">
            <ellipse cx="490" cy="310" rx="426" ry="124" />
            <ellipse cx="490" cy="310" rx="385" ry="103" />
            <ellipse cx="490" cy="310" rx="341" ry="82" />
            <ellipse cx="490" cy="310" rx="298" ry="59" />
            <path
              d="M64 310h852M490 186v248"
              className="load-about__orbit-axis"
            />
            <circle
              cx="776"
              cy="341"
              r="4"
              className="load-about__orbit-node"
            />
            <circle
              cx="214"
              cy="383"
              r="5"
              className="load-about__orbit-node"
            />
          </g>
        </svg>
      </div>

      <div className="load-about__inner">
        <div className="load-about__editorial">
          <div className="load-about__intro">
            <p className="load-about__eyebrow">
              <span>05</span> / SOBRE A LOAD
            </p>
            <h2 id="load-about-title">
              POR TRÁS DE CADA SOLUÇÃO, EXISTE <em>EXPERIÊNCIA.</em>
            </h2>
            <p className="load-about__lead">
              Tecnologia construída com proximidade, conhecimento técnico e
              atenção às necessidades de cada negócio.
            </p>
          </div>

          <ul className="load-about__differences">
            {differences.map(({ icon, title, description }) => (
              <li className="load-about__difference" key={icon}>
                <span
                  className={'load-about__icon load-about__icon--' + icon}
                  aria-hidden="true"
                />
                <div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <dl className="load-about__metrics" ref={metricList}>
          {metrics.map(({ value, suffix, label }) => (
            <div className="load-about__metric" key={value}>
              <dt>{label}</dt>
              <dd>
                <span className="load-about__sr">
                  {value}
                  {suffix}
                </span>
                <span aria-hidden="true" data-about-value>
                  {value}
                  {suffix}
                </span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
