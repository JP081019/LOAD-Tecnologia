import { loadContact, navigation, whatsappUrl } from '../../data/loadSite'
import { Icon } from '../Icon'

// Reaproveita os links e contatos da página; o ano acompanha o calendário.
export function SiteFooter() {
  return <footer className="load-footer">
    <div className="container">
      <div className="load-footer-grid">
        <div className="load-footer-identity">
          <a href="#inicio" className="brand" aria-label="LOAD Tecnologia, início"><strong>LOAD</strong><span>Tecnologia</span></a>
          <p>Desenvolvemos aplicativos e sistemas sob medida para transformar ideias em soluções digitais.</p>
        </div>
        <nav aria-labelledby="load-footer-nav"><h2 id="load-footer-nav">Navegação</h2>
          <ul>{navigation.map(([id, label]) => <li key={id}><a href={'#' + id}>{label}</a></li>)}</ul>
        </nav>
        <div><h2>Contato</h2>
          <ul className="load-footer-links">
            <li><a href={whatsappUrl} target="_blank" rel="noreferrer"><Icon name="whatsapp"/><span><span>WhatsApp</span> {loadContact.phone}</span></a></li>
            <li><a href={'mailto:' + loadContact.email}><Icon name="envelope"/> {loadContact.email}</a></li>
            <li><a href={loadContact.instagram} target="_blank" rel="noreferrer"><Icon name="instagram"/> Instagram</a></li>
            <li><a href={loadContact.linkedin} target="_blank" rel="noreferrer"><Icon name="linkedin"/> LinkedIn</a></li>
          </ul>
        </div>
      </div>
      <div className="load-footer-legal">
        <div>
          <p><strong>LOAD Tecnologia LTDA</strong> <span>CNPJ: 63.824.248/0001-97</span></p>
          <address>Rua Vitório Ropelato, 111, AP 204, Bloco A, Taboão, Rio do Sul/SC, CEP 89160-362.</address>
          <p>© {new Date().getFullYear()} LOAD Tecnologia. Todos os direitos reservados.</p>
        </div>
        <span className="load-footer-signature" aria-hidden="true">LOAD</span>
      </div>
    </div>
  </footer>
}
