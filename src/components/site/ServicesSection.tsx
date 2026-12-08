import { Fragment, useState, useSyncExternalStore } from 'react'
import type { CSSProperties } from 'react'
import { loadWhatsApp, serviceData } from '../../data/loadSite'
import { Icon } from '../Icon'
import '../../styles/services.css'

type Service = (typeof serviceData)[number]

// Cada cena ilustra um fluxo fictício; nenhuma informação é de clientes.
function ServiceIllustration({ service }: { service: Service }) {
  const scenes = {
    apps: <div className="svc-device-scene">
      <div className="svc-display svc-display-wide"><span>Painel da equipe</span><b>Atividades</b><i/><i/><i/></div>
      <div className="svc-display svc-display-tablet"><span>Tablet</span><b>Projetos</b><i/><i/></div>
      <div className="svc-display svc-display-phone"><span>Celular</span><b>Tarefas</b><i/><i/></div>
    </div>,
    stock: <div className="svc-stock">
      <div className="svc-mock-title"><Icon name="boxes" /> Estoque <span>Movimentações</span></div>
      <div className="svc-stock-row"><span>Kit de escritório</span><b>Entrada</b><i style={{width:'82%'}}/></div>
      <div className="svc-stock-row"><span>Caixa organizadora</span><b>Saída</b><i style={{width:'47%'}}/></div>
      <div className="svc-stock-row"><span>Suporte de mesa</span><b>Conferência</b><i style={{width:'64%'}}/></div>
    </div>,
    systems: <div className="svc-console">
      <div><strong>Operação</strong><span>Visão geral</span><span>Registros</span><span>Relatórios</span></div>
      <div><b>Solicitações</b><p>Novos pedidos <i/></p><p>Em andamento <i/></p><p>Concluídos <i/></p></div>
    </div>,
    offline: <div className="svc-sync">
      <div><Icon name="mobile"/><b>Dispositivo</b><span>Registro salvo localmente</span></div>
      <div><Icon name="sync"/><span>Quando a conexão voltar</span></div>
      <div><Icon name="screen"/><b>Sistema</b><span>Pronto para sincronizar</span></div>
    </div>,
  }
  return <figure className="svc-visual" aria-hidden="true">
    <figcaption><span/> Demonstração conceitual</figcaption>
    {scenes[service.id]}
  </figure>
}

// Usa a mesma informação e o mesmo link nas duas composições responsivas.
function ServiceDetail({ service }: { service: Service }) {
  return <div className="svc-detail">
    <div>
      <p className="svc-question">{service.question}</p>
      <h4>{service.title}</h4>
      <p className="svc-description">{service.description}</p>
    </div>
    <ServiceIllustration service={service}/>
    <a className="cta svc-cta" href={loadWhatsApp('Olá! Conheci a LOAD pelo site e ' + service.pitch)} target="_blank" rel="noreferrer">
      {service.cta} <Icon name="diagonal"/>
    </a>
  </div>
}

const compactCatalog = '(max-width: 790px)'
function watchCatalogLayout(update: () => void) {
  const query = window.matchMedia(compactCatalog)
  query.addEventListener('change', update)
  return () => query.removeEventListener('change', update)
}
function isCompactCatalog() { return window.matchMedia(compactCatalog).matches }

// O mesmo catálogo alimenta o painel de desktop e o acordeão móvel.
export function ServicesSection() {
  const [active, setActive] = useState<Service['id'] | null>(null)

  const accordion = useSyncExternalStore(watchCatalogLayout, isCompactCatalog)

  // Desktop mantém uma seleção; no celular a mesma opção também pode recolher.
  function selectService(id: Service['id']) {
    setActive(current => accordion && current === id ? null : id)
  }

  return <section id="servicos" className="load-block load-services" aria-labelledby="services-title">
    <div className="container">
      <p className="load-label">01 / Serviços e soluções</p>
      <h2 id="services-title">Tecnologia feita para os desafios do seu negócio.</h2>
      <p className="load-lead">Identifique o que sua operação precisa resolver e explore como a LOAD pode ajudar.</p>
      <div className="svc-catalog">
        {serviceData.map((service, index) => {
          const open = service.id === (accordion ? active : active ?? serviceData[0].id)
          const trigger = 'svc-trigger-' + service.id
          const panel = 'svc-panel-' + service.id
          return <Fragment key={service.id}>
            <h3 className="svc-heading" style={{ '--svc-row': index + 1 } as CSSProperties}>
              <button type="button" id={trigger} className="svc-trigger" aria-expanded={open} aria-controls={panel} onClick={() => selectService(service.id)}>
                <span className="svc-index" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                <Icon name={service.icon}/>
                <span>{service.label}</span>
                <span className="svc-arrow"><Icon name="diagonal"/></span>
                <span className="svc-expander"><Icon name="add"/><Icon name="minus"/></span>
              </button>
            </h3>
            <div className="svc-panel" id={panel} role="region" aria-labelledby={trigger} inert={!open} data-open={open}>
              <div className="svc-panel-inner"><ServiceDetail service={service}/></div>
            </div>
          </Fragment>
        })}
      </div>
    </div>
  </section>
}
