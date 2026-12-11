import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import type { CSSProperties, PointerEvent } from 'react'
import './projects.css'

export type Project = {
  id: string
  title: string
  client?: string
  participation?: string
  previewBefore?: string
  image: string
  alt: string
  width: number
  height: number
}

const publishedProjects: Project[] = [
  {
    id: 'madeireira-dorigon',
    title: 'Sistema de Pedidos e Romaneios',
    client: 'Madeireira Dorigon',
    image: '/projetos/madereira-dorigon/madereira-dorigon.png',
    alt: 'Sistema de Pedidos e Romaneios da Madeireira Dorigon. Três notebooks mostram as telas do sistema para clientes, pedidos, romaneios e relatórios.',
    width: 1672,
    height: 941,
  },
  {
    id: 'bebidas-netto',
    title: 'Sistema de Pedidos e Orçamentos',
    client: 'Bebidas Netto',
    image: '/projetos/bebidas-netto/bebidas-netto.png',
    alt: 'Apresentação do sistema da Bebidas Netto, com telas de pesquisa de produtos, comparação de orçamentos e acompanhamento de notificações em notebooks e smartphone.',
    width: 1671,
    height: 941,
  },
  {
    id: 'pedidos-ageis-entregas-ageis',
    title: 'Pedidos, rotas e entregas em um só fluxo',
    client: 'Pedidos Ágeis + Entregas Ágeis',
    participation: 'Colaboração no desenvolvimento',
    image:
      '/projetos/participa%C3%A7%C3%A3o-app/Pedidos%20%C3%81geis_%20Solu%C3%A7%C3%A3o%20Mobile%20Integrada.png',
    alt: 'Apresentação de Pedidos Ágeis e Entregas Ágeis, com quatro smartphones exibindo telas reais de pedidos, seleção de produtos, carrinho e navegação do aplicativo.',
    width: 1672,
    height: 941,
  },
  {
    id: 'tuna-pagamentos',
    title: 'Plugin Android para Gateway de Pagamento',
    client: 'Tuna Pagamentos',
    participation: 'Desenvolvimento terceirizado e colaboração',
    image: '/projetos/tuna/tuna.png',
    alt: 'Arte ilustrativa com três smartphones. Colaboração terceirizada em telas, fluxos e design de interface de um plugin Android de pagamentos.',
    width: 1672,
    height: 941,
  },
  {
    id: 'papelaria-juliana',
    title: 'Vendas e fichas para eventos',
    client: 'Papelaria Juliana',
    participation: 'Ilustração conceitual, sem capturas do sistema',
    image: '/projetos/papelaria-juliana.svg',
    alt: 'Ilustração de tablet, impressora térmica e fichas. Sistema para cadastro de produtos e categorias no computador, vendas e seleção de quantidades no tablet, impressão e duas vias para a retirada de pedidos de churrasco. Não contém capturas reais.',
    width: 1672,
    height: 941,
  },
  {
    id: 'hotel-kretzer',
    title: 'Gestão de hospedagem, do check-in ao checkout',
    client: 'Hotel e Churrascaria Kretzer',
    participation: 'Ilustração conceitual, sem capturas do sistema',
    image: '/projetos/hotel-kretzer.svg',
    alt: 'Ilustração de hotel com módulos abstratos de quartos, ocupação e fechamento. Sistema desenvolvido para controle de quartos, hóspedes, veículos e placas, valores cobrados, consumação e total no checkout. Não contém capturas reais.',
    width: 1672,
    height: 941,
  },
  {
    id: 'gerenciador-financeiro',
    title: 'Gerenciador Financeiro Pessoal',
    participation: 'Projeto autoral em desenvolvimento',
    image: '/projetos/gestor-financeiro/gestor-financeiro.png',
    alt: 'Apresentação de um aplicativo financeiro em desenvolvimento, com telas de contas, cartões e fluxo de caixa em três smartphones.',
    width: 1752,
    height: 897,
  },
]

const pad = (value: number) => String(value).padStart(2, '0')

export function ProjectsSection() {
  const [localProjects, setLocalProjects] = useState<Project[]>([])

  useEffect(() => {
    if (!import.meta.env.DEV) return
    if (!['localhost', '127.0.0.1', '[::1]'].includes(window.location.hostname))
      return
    if (
      new URLSearchParams(window.location.search).get('previa-projetos') !== '1'
    )
      return

    // Os arquivos privados não fazem parte do bundle de produção.
    const preview = import.meta.glob<{ previewProjects: Project[] }>(
      './preview.local/projects.ts',
    )
    const load = preview['./preview.local/projects.ts']
    let cancelled = false
    if (load)
      void load()
        .then(({ previewProjects }) => {
          if (!cancelled) setLocalProjects(previewProjects)
        })
        .catch(() => undefined)
    return () => {
      cancelled = true
    }
  }, [])

  const projects = [...publishedProjects]
  for (const project of localProjects) {
    const before = projects.findIndex(({ id }) => id === project.previewBefore)
    projects.splice(before === -1 ? projects.length : before, 0, project)
  }
  return <ProjectsCarousel key={projects.length} projects={projects} />
}

function ProjectsCarousel({ projects }: { projects: Project[] }) {
  const total = projects.length
  const multiple = total > 1
  const wrapsTrack = total > 2
  // Os extremos permitem atravessar a emenda antes de centralizar o trilho.
  const slides = wrapsTrack ? [...projects, ...projects, ...projects] : projects

  const section = useRef<HTMLElement>(null)
  const viewport = useRef<HTMLDivElement>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const opener = useRef<HTMLButtonElement>(null)
  const dialogScroll = useRef<HTMLDivElement>(null)
  const gesture = useRef<{
    id: number
    x: number
    y: number
    horizontal: boolean
  } | null>(null)
  const suppressClick = useRef(false)
  const [entered, setEntered] = useState(false)
  const [position, setPosition] = useState({
    index: wrapsTrack ? total : 0,
    instant: true,
  })
  const [viewer, setViewer] = useState<Project | null>(null)
  const [zoomed, setZoomed] = useState(false)
  const active = position.index % total

  useEffect(() => {
    if (!section.current || !('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setEntered(true)
        observer.disconnect()
      },
      { threshold: 0.12 },
    )
    observer.observe(section.current)
    return () => observer.disconnect()
  }, [])

  function move(direction: number) {
    const rail = viewport.current
    if (
      rail?.querySelector('[data-active]')?.contains(document.activeElement)
    ) {
      rail.focus({ preventScroll: true })
    }
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    setPosition(({ index }) => {
      // Em uma dupla, as duas direções levam à única peça vizinha.
      // Cada arte ocupa uma única posição no trilho, sem clonar a prévia.
      if (total === 2) return { index: 1 - index, instant: reduce }
      const next = index + direction
      if (reduce)
        return {
          index: total + (((next % total) + total) % total),
          instant: true,
        }
      if (next < 1 || next >= slides.length - 1)
        return { index, instant: false }
      return { index: next, instant: false }
    })
  }

  function settle() {
    setPosition((current) =>
      current.index >= total && current.index < total * 2
        ? current
        : { index: total + (current.index % total), instant: true },
    )
  }

  function beginDrag(event: PointerEvent<HTMLDivElement>) {
    suppressClick.current = false
    if (!multiple || !event.isPrimary || event.button !== 0) return
    gesture.current = {
      id: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      horizontal: false,
    }
  }

  function drag(event: PointerEvent<HTMLDivElement>) {
    const start = gesture.current
    if (!start || start.id !== event.pointerId) return
    const dx = event.clientX - start.x
    const dy = event.clientY - start.y
    if (!start.horizontal) {
      if (Math.abs(dy) > 10 && Math.abs(dy) > Math.abs(dx)) {
        gesture.current = null
        return
      }
      if (Math.abs(dx) < 9 || Math.abs(dx) <= Math.abs(dy)) return
      event.currentTarget.setPointerCapture(event.pointerId)
      start.horizontal = true
      suppressClick.current = true
    }
    const limit = Math.min(event.currentTarget.clientWidth * 0.24, 200)
    const bounded = Math.max(-limit, Math.min(dx, limit))
    // Só há uma prévia na dupla; resistir ao arraste para o lado vazio.
    const canRevealNeighbor = total !== 2 || (active === 0 ? dx < 0 : dx > 0)
    const offset = canRevealNeighbor ? bounded : 0
    event.currentTarget.dataset.dragging = ''
    event.currentTarget.style.setProperty('--drag', `${offset}px`)
  }

  function endDrag(event: PointerEvent<HTMLDivElement>) {
    const start = gesture.current
    if (!start || start.id !== event.pointerId) return
    gesture.current = null
    if (!start.horizontal) return
    const dx = event.clientX - start.x
    delete event.currentTarget.dataset.dragging
    event.currentTarget.style.removeProperty('--drag')
    if (event.type === 'pointerup' && Math.abs(dx) >= 42) move(dx < 0 ? 1 : -1)
    else setPosition(({ index }) => ({ index, instant: false }))
  }

  useLayoutEffect(() => {
    if (viewer && dialog.current && !dialog.current.open) {
      dialog.current.showModal()
      dialog.current
        .querySelector<HTMLButtonElement>('[aria-label="Fechar visualização"]')
        ?.focus()
    }
  }, [viewer])

  function openViewer(project: Project, button: HTMLButtonElement) {
    opener.current = button
    setViewer(project)
    setZoomed(false)
  }

  return (
    <section
      id="projetos"
      className="load-projects"
      aria-labelledby="projects-title"
      ref={section}
      data-entered={entered || undefined}
    >
      <header className="load-projects__intro">
        <p className="load-projects__index">03 / PROJETOS</p>
        <h2 id="projects-title">IDEIAS QUE VIRARAM SOLUÇÕES.</h2>
        <p className="load-projects__lead">
          Conheça projetos desenvolvidos para necessidades reais de diferentes
          negócios.
        </p>
      </header>

      <div
        className="load-projects__showcase"
        data-multiple={multiple || undefined}
      >
        <div
          ref={viewport}
          className="load-projects__viewport"
          tabIndex={multiple ? 0 : undefined}
          role={multiple ? 'group' : undefined}
          aria-label={
            multiple
              ? 'Carrossel de projetos. Use as setas esquerda e direita para navegar.'
              : undefined
          }
          onKeyDown={(event) => {
            if (
              !multiple ||
              (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight')
            )
              return
            event.preventDefault()
            viewport.current?.focus({ preventScroll: true })
            move(event.key === 'ArrowLeft' ? -1 : 1)
          }}
          onPointerDown={beginDrag}
          onPointerMove={drag}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onLostPointerCapture={(event) => {
            // O toque captura primeiro o elemento tocado; ignorar a perda desse filho.
            if (event.target === event.currentTarget) endDrag(event)
          }}
          onPointerLeave={(event) => {
            if (!gesture.current?.horizontal) endDrag(event)
          }}
          onClickCapture={(event) => {
            if (!suppressClick.current || event.detail === 0) return
            suppressClick.current = false
            event.preventDefault()
            event.stopPropagation()
          }}
        >
          <div
            className="load-projects__track"
            data-instant={position.instant || undefined}
            style={{ '--slide-index': position.index } as CSSProperties}
            onTransitionEnd={(event) => {
              if (
                event.target === event.currentTarget &&
                event.propertyName === 'transform' &&
                wrapsTrack
              )
                settle()
            }}
          >
            {slides.map((project, index) => {
              const distance = index - position.index
              const current = distance === 0
              const neighbor = Math.abs(distance) === 1
              return (
                <div
                  key={`${Math.floor(index / total)}-${project.id}`}
                  className="load-projects__slide"
                  data-active={current || undefined}
                  data-wide={project.width / project.height > 1.85 || undefined}
                  data-neighbor={neighbor || undefined}
                  aria-hidden={!current || undefined}
                  inert={!current && !neighbor}
                >
                  <button
                    className="load-projects__art"
                    type="button"
                    tabIndex={current ? 0 : -1}
                    aria-label={
                      current
                        ? 'Ampliar: ' +
                          [project.title, project.client, project.participation]
                            .filter(Boolean)
                            .join(' - ')
                        : undefined
                    }
                    onPointerDown={(event) => {
                      if (!current) event.preventDefault()
                    }}
                    onClick={(event) =>
                      current
                        ? openViewer(project, event.currentTarget)
                        : move(distance)
                    }
                  >
                    <img
                      src={project.image}
                      alt={project.alt}
                      width={project.width}
                      height={project.height}
                      draggable={false}
                      loading="lazy"
                      decoding="async"
                    />
                    {current && (
                      <span
                        className="load-projects__expand"
                        aria-hidden="true"
                      >
                        <span className="load-projects__icon load-projects__icon--zoom" />
                      </span>
                    )}
                  </button>
                </div>
              )
            })}
          </div>
        </div>
        {multiple && (
          <>
            <button
              type="button"
              className="load-projects__arrow load-projects__arrow--prev"
              aria-label="Projeto anterior"
              onClick={() => move(-1)}
            >
              <span
                className="load-projects__icon load-projects__icon--prev"
                aria-hidden="true"
              />
            </button>
            <button
              type="button"
              className="load-projects__arrow load-projects__arrow--next"
              aria-label="Próximo projeto"
              onClick={() => move(1)}
            >
              <span
                className="load-projects__icon load-projects__icon--next"
                aria-hidden="true"
              />
            </button>
            <p
              className="load-projects__progress"
              aria-live="polite"
              aria-atomic="true"
            >
              <span aria-hidden="true">
                <strong>{pad(active + 1)}</strong> / {pad(total)}
              </span>
              <span className="load-projects__sr">
                Projeto {active + 1} de {total}:{' '}
                {[
                  projects[active].title,
                  projects[active].client,
                  projects[active].participation,
                ]
                  .filter(Boolean)
                  .join(', ')}
              </span>
            </p>
          </>
        )}
      </div>

      <dialog
        className="load-projects__dialog"
        ref={dialog}
        aria-labelledby="projects-viewer-title"
        onClose={() => {
          setViewer(null)
          opener.current?.focus({ preventScroll: true })
        }}
      >
        {viewer && (
          <>
            <div className="load-projects__dialog-bar">
              <h3 id="projects-viewer-title">{viewer.title}</h3>
              <div className="load-projects__dialog-actions">
                <button
                  type="button"
                  aria-pressed={zoomed}
                  onClick={() => {
                    setZoomed(!zoomed)
                    dialogScroll.current?.scrollTo(0, 0)
                  }}
                >
                  <span
                    className="load-projects__icon load-projects__icon--zoom"
                    aria-hidden="true"
                  />
                  {zoomed ? 'Ajustar' : 'Ampliar'}
                </button>
                <button
                  type="button"
                  onClick={() => dialog.current?.close()}
                  aria-label="Fechar visualização"
                >
                  <span
                    className="load-projects__icon load-projects__icon--close"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </div>
            <div
              ref={dialogScroll}
              className="load-projects__dialog-image"
              data-zoomed={zoomed || undefined}
              tabIndex={0}
              role="region"
              aria-label="Arte do projeto"
            >
              <img
                src={viewer.image}
                alt={viewer.alt}
                width={viewer.width}
                height={viewer.height}
              />
            </div>
          </>
        )}
      </dialog>
    </section>
  )
}
