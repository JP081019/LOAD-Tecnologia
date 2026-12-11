import type { MouseEvent } from 'react'

export function goToSection(event: MouseEvent<HTMLAnchorElement>) {
  if (
    event.defaultPrevented ||
    event.button !== 0 ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey
  )
    return false
  const hash = event.currentTarget.hash
  const target = document.getElementById(hash.slice(1))
  if (!target) return false

  event.preventDefault()
  if (location.hash !== hash) history.pushState(null, '', hash)
  const focusTarget =
    hash === '#inicio' ? (target.querySelector('h1') ?? target) : target
  if (!focusTarget.hasAttribute('tabindex')) focusTarget.tabIndex = -1
  focusTarget.focus({ preventScroll: true })
  // scroll-padding no documento mantém a seção fora da cobertura da barra.
  target.scrollIntoView({
    block: 'start',
    behavior: matchMedia('(prefers-reduced-motion: reduce)').matches
      ? 'auto'
      : 'smooth',
  })
  return true
}
