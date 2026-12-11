import { useEffect, useRef, useState } from 'react'
import type { MouseEvent } from 'react'
import { goToSection } from '../../lib/sectionNavigation'
import './site-nav.css'

const sections = [
  { id: 'inicio', label: 'Início', marker: 'Início' },
  { id: 'servicos', label: 'Serviços', marker: '01 / Serviços' },
  { id: 'tecnologias', label: 'Tecnologias', marker: '02 / Tecnologias' },
  { id: 'projetos', label: 'Projetos', marker: '03 / Projetos' },
  { id: 'faq', label: 'Dúvidas', marker: '04 / Dúvidas' },
  { id: 'sobre', label: 'Sobre', marker: '05 / Sobre a LOAD' },
  { id: 'contato', label: 'Contato', marker: '06 / Contato' },
] as const

const desktop = '(min-width: 66rem)'

export function SiteNav() {
  const header = useRef<HTMLElement>(null)
  const nav = useRef<HTMLElement>(null)
  const toggle = useRef<HTMLButtonElement>(null)
  const isCompact = useRef(false)
  const [compact, setCompact] = useState(false)
  const [wide, setWide] = useState(() => window.matchMedia(desktop).matches)
  const [open, setOpen] = useState(false)
  const [panelMotion, setPanelMotion] = useState(false)
  const [current, setCurrent] =
    useState<(typeof sections)[number]['id']>('inicio')
  const inline = wide && !compact
  const expanded = open && !inline
  const selected = sections.find(({ id }) => id === current) ?? sections[0]

  useEffect(() => {
    const media = window.matchMedia(desktop)
    const hero = document.querySelector<HTMLElement>('main > .hero')
    if (!hero) return
    const roots = sections.map(({ id }) =>
      id === 'inicio' ? hero : document.getElementById(id),
    )
    let observers: IntersectionObserver[] = []
    let frame = 0

    const read = () => {
      const height = window.innerHeight
      const heroBottom = hero.getBoundingClientRect().bottom
      const next = heroBottom < height * (isCompact.current ? 0.5 : 0.36)
      if (next !== isCompact.current) {
        if (next && nav.current?.contains(document.activeElement)) setOpen(true)
        if (!next && media.matches) setPanelMotion(false)
        isCompact.current = next
        setCompact(next)
      }
      const index = roots.findLastIndex(
        (node) => node && node.getBoundingClientRect().top <= height * 0.31 + 1,
      )
      setCurrent(sections[Math.max(0, index)].id)
    }

    const readNextFrame = () => {
      if (frame) return
      frame = window.requestAnimationFrame(() => {
        frame = 0
        read()
      })
    }

    const onResize = () => {
      readNextFrame()
      observers.forEach((observer) => observer.disconnect())
      if (typeof window.IntersectionObserver !== 'function') return
      const height = Math.max(4, window.innerHeight)
      const lane = Math.round(height * 0.31)
      const active = new IntersectionObserver(readNextFrame, {
        rootMargin: `-${lane}px 0px -${height - lane - 3}px 0px`,
      })
      roots.forEach((root) => root && active.observe(root))
      observers = [
        active,
        ...[0.36, 0.5].map((ratio) => {
          const observer = new IntersectionObserver(readNextFrame, {
            rootMargin: `-${Math.round(height * ratio)}px 0px 0px 0px`,
          })
          observer.observe(hero)
          return observer
        }),
      ]
    }

    const onMedia = () => {
      if (!media.matches && nav.current?.contains(document.activeElement))
        setOpen(true)
      if (media.matches && !isCompact.current) setPanelMotion(false)
      setWide(media.matches)
    }

    onResize()
    media.addEventListener('change', onMedia)
    window.addEventListener('resize', onResize)
    window.addEventListener('hashchange', readNextFrame)
    if (typeof window.IntersectionObserver !== 'function')
      window.addEventListener('scroll', readNextFrame, { passive: true })
    return () => {
      observers.forEach((observer) => observer.disconnect())
      window.cancelAnimationFrame(frame)
      media.removeEventListener('change', onMedia)
      window.removeEventListener('resize', onResize)
      window.removeEventListener('hashchange', readNextFrame)
      window.removeEventListener('scroll', readNextFrame)
    }
  }, [])

  useEffect(() => {
    if (!expanded) return
    const escape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      event.preventDefault()
      setOpen(false)
      toggle.current?.focus({ preventScroll: true })
    }
    const outside = (event: PointerEvent) => {
      if (
        !(event.target instanceof Node) ||
        header.current?.contains(event.target)
      )
        return
      if (nav.current?.contains(document.activeElement))
        toggle.current?.focus({ preventScroll: true })
      setOpen(false)
    }
    document.addEventListener('keydown', escape)
    document.addEventListener('pointerdown', outside)
    return () => {
      document.removeEventListener('keydown', escape)
      document.removeEventListener('pointerdown', outside)
    }
  }, [expanded])

  function select(event: MouseEvent<HTMLAnchorElement>) {
    if (goToSection(event)) setOpen(false)
  }

  return (
    <header
      ref={header}
      className="load-nav"
      data-compact={compact || undefined}
      data-expanded={expanded || undefined}
      data-inline={inline || undefined}
      data-panel-motion={
        (panelMotion || expanded) && !inline ? true : undefined
      }
      onBlur={(event) => {
        if (
          expanded &&
          event.relatedTarget instanceof Node &&
          !event.currentTarget.contains(event.relatedTarget)
        )
          setOpen(false)
      }}
    >
      <div className="load-nav__shell">
        <div className="load-nav__row">
          <a
            className="load-nav__brand"
            href="#inicio"
            aria-label="LOAD Tecnologia, início"
            onClick={select}
          >
            <img
              src="/Logo/load_nova_text.png"
              width="590"
              height="590"
              alt=""
              decoding="async"
            />
          </a>
          <p className="load-nav__position" aria-hidden="true">
            {selected.marker}
          </p>
          <div className="load-nav__actions">
            <button
              ref={toggle}
              type="button"
              className="load-nav__toggle"
              aria-expanded={expanded}
              aria-controls="load-nav-links"
              onClick={() => {
                setPanelMotion(true)
                setOpen(!expanded)
              }}
              inert={inline}
            >
              Menu
              <span className="load-nav__bars" aria-hidden="true" />
            </button>
            <a
              className="load-nav__cta load-nav__cta--row"
              href="#contato"
              onClick={select}
            >
              <span className="load-nav__cta-full">Conte sua ideia</span>
              <span className="load-nav__cta-short">Contato</span>
            </a>
          </div>
        </div>
        <div className="load-nav__panel" inert={!inline && !expanded}>
          <nav id="load-nav-links" ref={nav} aria-label="Navegação principal">
            <ul>
              {sections.map(({ id, label }) => (
                <li key={id}>
                  <a
                    href={'#' + id}
                    aria-current={current === id ? 'location' : undefined}
                    onClick={select}
                  >
                    <span>{label}</span>
                  </a>
                </li>
              ))}
            </ul>
            <a
              className="load-nav__cta load-nav__cta--panel"
              href="#contato"
              onClick={select}
            >
              Conte sua ideia{' '}
              <span className="load-nav__arrow" aria-hidden="true" />
            </a>
          </nav>
        </div>
      </div>
    </header>
  )
}
