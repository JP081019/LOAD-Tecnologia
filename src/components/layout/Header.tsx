import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import type { KeyboardEvent, MouseEvent } from 'react'
import { navigation, whatsappUrl } from '../../data/loadSite'
import { Icon } from '../Icon'
import '../../styles/header.css'

type SectionId = typeof navigation[number][0]
const desktopLinks = navigation.filter(([id]) => id !== 'inicio' && id !== 'contato')
const mobileQuery = '(max-width: 939px)'

// A mensagem fica editável pelo visitante no WhatsApp.
export function Contact({ header = false }: { header?: boolean } = {}) {
  return <a className={header ? 'cta load-header-cta' : 'cta'} href={whatsappUrl} target="_blank" rel="noreferrer">Conte sua ideia <Icon name="diagonal"/></a>
}

// Coordena navegação, tema e menu móvel sem alterar a rolagem da Hero.
export function Header() {
  const [hidden, setHidden] = useState(false)
  const [dark, setDark] = useState(document.documentElement.dataset.theme === 'dark')
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState<SectionId>('inicio')
  const headerRef = useRef<HTMLElement>(null)
  const frameRef = useRef<HTMLDivElement>(null)
  const menuRef = useRef<HTMLElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)

  // Uma linha de leitura estável evita alternância quando duas seções aparecem juntas.
  useEffect(() => {
    const sections = navigation.map(([id]) => [id, document.getElementById(id)] as const)
    let previous = Math.max(0, window.scrollY)
    let distance = 0
    let frame = 0
    function update() {
      frame = 0
      const y = Math.max(0, window.scrollY)
      const delta = y - previous
      previous = y
      if (y < 60) {
        setHidden(false)
        distance = 0
      } else if (delta) {
        distance = Math.sign(delta) === Math.sign(distance) ? distance + delta : delta
        if (Math.abs(distance) >= 18) {
          setHidden(distance > 0)
          distance = 0
        }
      }
      const readingLine = (headerRef.current?.offsetHeight ?? 72) + 42
      let current: SectionId = 'inicio'
      for (const [id, element] of sections) {
        if (element && element.getBoundingClientRect().top <= readingLine) current = id
      }
      if (y + window.innerHeight >= document.documentElement.scrollHeight - 3) current = 'contato'
      setActive(current)
    }
    function queue() {
      if (!frame) frame = window.requestAnimationFrame(update)
    }
    queue()
    window.addEventListener('scroll', queue, { passive: true })
    window.addEventListener('resize', queue)
    const compact = window.matchMedia(mobileQuery)
    function resize() {
      if (!compact.matches) setOpen(false)
    }
    compact.addEventListener('change', resize)
    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('scroll', queue)
      window.removeEventListener('resize', queue)
      compact.removeEventListener('change', resize)
    }
  }, [])

  // O painel funciona como diálogo: fundo inativo e primeiro link pronto para teclado.
  useLayoutEffect(() => {
    if (!open) return
    const header = headerRef.current
    if (!header?.parentElement) return
    const background = Array.from(header.parentElement.children).filter(
      (element): element is HTMLElement => element instanceof HTMLElement && element !== header && !element.inert,
    )
    background.forEach(element => { element.inert = true })
    const frame = window.requestAnimationFrame(() => {
      const menu = menuRef.current
      const first = menu?.querySelector<HTMLElement>('a[aria-current]') ?? menu?.querySelector<HTMLElement>('a')
      first?.focus({ preventScroll: true })
    })
    return () => {
      window.cancelAnimationFrame(frame)
      background.forEach(element => { element.inert = false })
    }
  }, [open])

  function toggleTheme() {
    const theme = dark ? 'light' : 'dark'
    document.documentElement.dataset.theme = theme
    setDark(!dark)
    try { localStorage.setItem('load-theme', theme) } catch { /* Mantém a escolha nesta visita. */ }
  }

  function closeMenu() {
    setOpen(false)
    triggerRef.current?.focus({ preventScroll: true })
  }

  function handleMenuKey(event: KeyboardEvent<HTMLDivElement>) {
    if (!open) return
    if (event.key === 'Escape') {
      event.preventDefault()
      closeMenu()
    }
    if (event.key !== 'Tab') return
    const controls = Array.from(frameRef.current?.querySelectorAll<HTMLElement>('a[href], button:not([disabled])') ?? [])
      .filter(element => element.getClientRects().length && !element.closest('[inert]'))
    const first = controls[0]
    const last = controls[controls.length - 1]
    if (event.shiftKey && document.activeElement === first && last) {
      event.preventDefault()
      last.focus()
    } else if (!event.shiftKey && document.activeElement === last && first) {
      event.preventDefault()
      first.focus()
    }
  }

  // Libera o painel, move o foco e navega até o destino real.
  function goToSection(event: MouseEvent<HTMLAnchorElement>, id: SectionId) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    setOpen(false)
    window.requestAnimationFrame(() => {
      const target = document.getElementById(id)
      if (!target) return
      const focusTarget = id === 'inicio' ? document.querySelector<HTMLElement>('main h1') ?? target : target
      if (!focusTarget.hasAttribute('tabindex')) {
        focusTarget.tabIndex = -1
        focusTarget.addEventListener('blur', () => focusTarget.removeAttribute('tabindex'), { once: true })
      }
      focusTarget.focus({ preventScroll: true })
      if (location.hash !== '#' + id) window.history.pushState(null, '', '#' + id)
      target.scrollIntoView({ block: 'start' })
    })
  }

  return <>
    <header ref={headerRef} className={'load-header' + (hidden && !open ? ' away' : '')} data-menu-open={open}>
      <div ref={frameRef} role={open ? 'dialog' : undefined} aria-modal={open || undefined}
        aria-label={open ? 'Menu de navegação' : undefined} onKeyDown={handleMenuKey} className="load-header-frame">
        <div className="header-inner">
          <a className="brand" href="#inicio" aria-label="LOAD Tecnologia, início" onClick={event => goToSection(event, 'inicio')}><strong>LOAD</strong><span>Tecnologia</span></a>
          <nav className="load-header-desktop" aria-label="Principal">
            {desktopLinks.map(([id, label]) => <a key={id} href={'#' + id} aria-current={active === id ? 'location' : undefined} onClick={event => goToSection(event, id)}>{label}</a>)}
          </nav>
          <div className="load-header-actions">
            <button className="theme" type="button" onClick={toggleTheme} aria-label="Modo escuro" aria-pressed={dark}><Icon name={dark ? 'sun' : 'moon'}/></button>
            <span className="load-header-desktop-cta"><Contact header/></span>
            <button ref={triggerRef} className="load-header-menu-toggle" type="button" aria-expanded={open} aria-controls="load-header-menu"
              aria-label={open ? 'Fechar menu' : 'Abrir menu'} onClick={open ? closeMenu : () => setOpen(true)}>
              {open ? <Icon name="close"/> : <Icon name="menu"/>}
            </button>
          </div>
        </div>
        <div className="load-header-scrim" aria-hidden="true" onClick={closeMenu}/>
        <nav ref={menuRef} id="load-header-menu" className="load-header-mobile" aria-label="Principal" inert={!open}>
          <div className="load-header-menu-list">
            {navigation.map(([id, label]) => <a key={id} href={'#' + id} aria-current={active === id ? 'location' : undefined}
              onClick={event => goToSection(event, id)}>{label}<Icon name="diagonal"/></a>)}
          </div>
          <Contact header/>
        </nav>
      </div>
    </header>
    {hidden && !open && <a className="floating" aria-label="Conversar pelo WhatsApp" href={whatsappUrl} target="_blank" rel="noreferrer"><Icon name="whatsapp"/></a>}
  </>
}
