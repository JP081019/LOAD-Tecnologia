import { useEffect, useRef, useState } from 'react'
import './partnership.css'

const paths = {
  horizontal: {
    box: '0 0 440 170',
    path: 'M12 85 C70 82 119 26 220 25 S379 62 428 85 C377 105 324 145 220 145 S58 108 12 85 Z',
    secondary: 'M12 85 C75 90 145 56 220 60 S370 91 428 85 C373 80 297 108 220 110 S74 81 12 85',
    axis: 'M12 85 H428',
    ends: [[12, 85], [428, 85]],
    nodes: [[220, 25], [220, 145], [220, 85]],
  },
  vertical: {
    box: '0 0 156 112',
    path: 'M78 5 C101 12 126 29 127 56 S102 95 78 107 C53 96 30 81 29 56 S52 17 78 5 Z',
    secondary: 'M78 5 C68 19 50 39 53 56 S87 89 78 107 C90 90 106 74 103 56 S69 21 78 5',
    axis: 'M78 5 V107',
    ends: [[78, 5], [78, 107]],
    nodes: [[29, 56], [127, 56], [78, 56]],
  },
} as const

function Orbit({ direction }: { direction: keyof typeof paths }) {
  const { box, path, secondary, axis, ends, nodes } = paths[direction]

  return (
    <svg
      className={`load-partnership__orbit load-partnership__orbit--${direction}`}
      viewBox={box}
      aria-hidden="true"
      focusable="false"
    >
      <path className="load-partnership__axis" d={axis} />
      <path className="load-partnership__route" d={path} pathLength="1" />
      <path className="load-partnership__echo" d={secondary} pathLength="1" />
      {nodes.map(([x, y]) => <circle className="load-partnership__node" key={`${x}-${y}`} cx={x} cy={y} r="2" />)}
      {ends.map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <circle className="load-partnership__terminal-ring" cx={x} cy={y} r="7" />
          <circle className="load-partnership__terminal" cx={x} cy={y} r="2.8" />
        </g>
      ))}
      <g className="load-partnership__signal">
        <circle className="load-partnership__signal-halo" r="8">
          <animate attributeName="opacity" dur="10s" values=".60;.77;1;.72;.60" keyTimes="0;.23;.48;.7;1" repeatCount="indefinite" />
        </circle>
        <circle className="load-partnership__signal-core" r="3.4" />
        <animateMotion path={path} dur="10s" begin="0s" repeatCount="indefinite" />
      </g>
    </svg>
  )
}

export function PartnershipSection() {
  const section = useRef<HTMLElement>(null)
  const [inView, setInView] = useState(false)
  const [entered, setEntered] = useState(false)

  useEffect(() => {
    const host = section.current
    if (!host || !('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(([entry]) => {
      setInView(entry.isIntersecting)
      if (entry.isIntersecting) setEntered(true)
    }, { threshold: 0.09 })
    observer.observe(host)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const orbits = section.current?.querySelectorAll<SVGSVGElement>('.load-partnership__orbit')
    if (!orbits?.length) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => {
      orbits.forEach(svg => {
        if (!inView || reduced.matches || document.hidden) svg.pauseAnimations()
        else svg.unpauseAnimations()
      })
    }
    sync()
    reduced.addEventListener('change', sync)
    document.addEventListener('visibilitychange', sync)
    return () => {
      reduced.removeEventListener('change', sync)
      document.removeEventListener('visibilitychange', sync)
    }
  }, [inView])

  return (
    <section ref={section} className="load-partnership" aria-labelledby="partnership-title" data-entered={entered || undefined}>
      <div className="load-partnership__inner">
        <header className="load-partnership__intro">
          <p className="load-partnership__eyebrow">Parceria tecnológica</p>
          <h2 id="partnership-title"><span>Conexões</span> que transformam ideias em soluções.</h2>
          <p>A LOAD Tecnologia e a Code Bloom unem experiências e conhecimentos em uma parceria voltada ao desenvolvimento de soluções digitais.</p>
        </header>
        <div className="load-partnership__network">
          <a className="load-partnership__brand load-partnership__brand--load" href="#inicio">
            <img src="/Logo/load_nova_text.png" alt="LOAD Tecnologia" width="590" height="590" loading="lazy" decoding="async" />
            <span>Início <span aria-hidden="true">↑</span></span>
          </a>
          <div className="load-partnership__connector" aria-hidden="true">
            <Orbit direction="horizontal" />
            <Orbit direction="vertical" />
          </div>
          <a className="load-partnership__brand load-partnership__brand--bloom" href="https://www.codebloom.com.br/" target="_blank" rel="noopener noreferrer" aria-label="Code Bloom, abre em nova aba">
            <img src="/Logo/Logo%20minimalista%20Code%20Bloom%20em%20preto%20e%20branco.png" alt="Code Bloom" width="1254" height="1254" loading="lazy" decoding="async" />
            <span>Visitar site <span aria-hidden="true">↗</span></span>
          </a>
        </div>
        <div className="load-partnership__caption">
          <p>LOAD Tecnologia <span aria-hidden="true">×</span><span className="load-partnership__sr"> e </span> Code Bloom</p>
          <p>Parceria tecnológica. Experiências que se conectam.</p>
        </div>
      </div>
    </section>
  )
}
