import { useState } from 'react'
import type { FormEvent } from 'react'
import { ideaMessage, loadContact, loadWhatsApp, whatsappUrl } from '../../data/loadSite'
import { Icon } from '../Icon'

const solutionTypes = ['Aplicativo', 'Sistema empresarial', 'Vendas e estoque', 'Web/desktop', 'Ainda não sei'] as const

// Valida a mensagem e abre o WhatsApp para revisão, sem enviar automaticamente.
export function ContactSection() {
  const [error, setError] = useState('')
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const fields = new FormData(form)
    const name = String(fields.get('nome') ?? '').trim()
    const idea = String(fields.get('ideia') ?? '').trim()
    const type = String(fields.get('tipo') ?? '')
    if (!name || !idea) {
      const field = form.elements.namedItem(name ? 'ideia' : 'nome')
      if (field instanceof HTMLElement) field.focus()
      setError(!name ? 'Informe seu nome para continuar.' : 'Conte um pouco sobre sua ideia para continuar.')
      return
    }
    setError('')
    window.open(loadWhatsApp(ideaMessage(name, type, idea)), '_blank', 'noopener,noreferrer')
  }

  return <section id="contato" className="load-block load-contact" aria-labelledby="contact-title">
    <div className="container load-split">
      <div><p className="load-label">06 / Contato e orçamento</p><h2 id="contact-title">Tem uma ideia? Vamos descobrir o que podemos construir.</h2>
        <p className="load-lead">Conte um pouco sobre o que você precisa. A LOAD pode ajudar a avaliar o melhor caminho para transformar sua ideia em uma solução digital.</p>
      </div>
      <form className="load-contact-form" onSubmit={submit} onChange={() => { if (error) setError('') }} noValidate>
        <div><h3>Conte um pouco sobre seu projeto</h3><p>Você poderá revisar a mensagem no WhatsApp antes de enviar.</p></div>
        <label htmlFor="load-name">Nome <small>Obrigatório</small></label>
        <input id="load-name" name="nome" autoComplete="name" maxLength={100} required />
        <label htmlFor="load-type">Tipo de solução <small>Opcional</small></label>
        <select id="load-type" name="tipo" defaultValue=""><option value="">Selecione uma opção</option>{solutionTypes.map(type => <option key={type}>{type}</option>)}</select>
        <label htmlFor="load-idea">Sua ideia <small>Obrigatório</small></label>
        <textarea id="load-idea" name="ideia" rows={4} maxLength={1000} required />
        {error && <p className="load-form-error" role="alert">{error}</p>}
        <button className="cta load-submit" type="submit">Conversar pelo WhatsApp <Icon name="diagonal"/></button>
      </form>
      <div className="load-direct">
        <a className="load-link" href={whatsappUrl} target="_blank" rel="noreferrer"><Icon name="whatsapp"/> Prefiro conversar diretamente</a>
        <a className="load-link" href={'mailto:' + loadContact.email}><Icon name="envelope"/>{loadContact.email}</a>
      </div>
    </div>
  </section>
}
