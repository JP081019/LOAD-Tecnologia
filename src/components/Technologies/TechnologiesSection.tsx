import { useEffect, useRef, type CSSProperties } from 'react'
import './technologies.css'

const technologies = [
  { name: 'Flutter', asset: 'flutter', x: 24, y: 12, scale: 77 },
  { name: 'Dart', asset: 'dart', x: 14, y: 25, scale: 79 },
  { name: 'Firebase', asset: 'firebase', x: 76, y: 12, scale: 80 },
  { name: 'SQLite', asset: 'sqlite', x: 9, y: 48, scale: 81 },
  { name: 'Java', asset: 'java', x: 86, y: 24, scale: 86 },
  { name: 'NestJS', asset: 'nestjs', x: 92, y: 45, scale: 76 },
  { name: 'Angular', asset: 'angular', x: 87, y: 66, scale: 76 },
  { name: 'Git', asset: 'git', x: 15, y: 72, scale: 75 },
  { name: 'PostgreSQL', asset: 'postgresql', x: 24, y: 87, scale: 79 },
  { name: 'AWS', asset: 'amazonwebservices-dark', x: 76, y: 87, scale: 80 },
  { name: 'Google Cloud', asset: 'googlecloud', x: 50, y: 94, scale: 78 },
] as const

export function TechnologiesSection() {
  const root = useRef<HTMLElement>(null)

  useEffect(() => {
    const section = root.current
    if (!section || !('IntersectionObserver' in window)) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        const visible = entry.isIntersecting && entry.intersectionRatio >= 0.12
        section.dataset.inView = String(visible)
        if (visible) section.dataset.revealed = 'true'
      },
      { threshold: 0.12 },
    )

    observer.observe(section)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      className="load-tech"
      id="tecnologias"
      aria-labelledby="load-tech-title"
      ref={root}
    >
      <div className="load-tech__frame">
        <div className="load-tech__orbits" aria-hidden="true" />
        <div className="load-tech__copy">
          <p className="load-tech__index">
            <span>02</span> / Tecnologias
          </p>
          <h2 id="load-tech-title">
            A tecnologia por trás de <span>cada solução.</span>
          </h2>
          <p className="load-tech__description">
            Combinamos ferramentas e arquiteturas para criar aplicativos e
            sistemas sob medida, preparados para diferentes necessidades,
            plataformas e cenários de negócio.
          </p>
        </div>
        <ul
          className="load-tech__list"
          role="list"
          aria-label="Tecnologias utilizadas"
        >
          {technologies.map(({ name, asset, x, y, scale }, index) => (
            <li
              key={asset}
              className="tech-node"
              data-tech={asset}
              style={
                {
                  '--x': x + '%',
                  '--y': y + '%',
                  '--mark': scale + '%',
                  '--delay': index * 55 + 'ms',
                } as CSSProperties
              }
            >
              <span className="tech-node__arrival">
                <span className="tech-node__float">
                  <span className="tech-node__disc">
                    <img
                      className="tech-node__image"
                      src={
                        import.meta.env.BASE_URL +
                        'technologies/' +
                        asset +
                        '-original.svg'
                      }
                      alt={name}
                      width="128"
                      height="128"
                      loading="lazy"
                      decoding="async"
                    />
                  </span>
                </span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
