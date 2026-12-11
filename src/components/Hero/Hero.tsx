import { goToSection } from '../../lib/sectionNavigation'
import { useEffect, useState } from 'react'
import arrow from 'bootstrap-icons/icons/arrow-up-right.svg?url'
import poster from '../../assets/poster.webp'
import './Hero.css'

const film = '/Vídeo/hero.mp4'
const message =
  'Olá! Conheci a LOAD pelo site e tenho uma ideia de aplicativo ou sistema que gostaria de conversar com vocês.'
const whatsapp =
  'https://wa.me/5548991491615?text=' + encodeURIComponent(message)

function canPlayFilm() {
  const connection = (
    navigator as Navigator & { connection?: { saveData?: boolean } }
  ).connection
  return (
    !connection?.saveData &&
    !matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}

export function Hero() {
  const [loadFilm, setLoadFilm] = useState(canPlayFilm)

  useEffect(() => {
    const media = matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setLoadFilm(canPlayFilm())
    media.addEventListener('change', sync)
    return () => media.removeEventListener('change', sync)
  }, [])

  return (
    <section className="hero" aria-labelledby="hero-title">
      <video
        key={loadFilm ? film : poster}
        className="hero-film"
        src={loadFilm ? film : undefined}
        autoPlay={loadFilm}
        muted
        playsInline
        loop
        preload={loadFilm ? 'metadata' : 'none'}
        poster={poster}
        aria-hidden="true"
      />
      <div className="hero-copy">
        <p className="identity">
          <span aria-hidden="true" />
          LOAD TECNOLOGIA
        </p>
        <h1 id="hero-title">
          DA SUA IDEIA AO PRODUTO.
          <br />
          <em>TECNOLOGIA SOB MEDIDA.</em>
        </h1>
        <p className="description">
          Transformamos ideias em aplicativos e sistemas que ajudam a modernizar
          e automatizar sua empresa.
        </p>
        <div className="actions">
          <a
            className="primary"
            href={whatsapp}
            target="_blank"
            rel="noreferrer"
          >
            Conte sua ideia
            <img src={arrow} alt="" />
          </a>
          <a href="#servicos" className="secondary" onClick={goToSection}>
            Conheça nossas soluções
          </a>
        </div>
      </div>
    </section>
  )
}
