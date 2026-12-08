import { agendaProDevices } from '../../data/stages'

// A malha mantém as proporções da imagem original até a revelação do notebook.
export function Workbench({ stage }: { stage: 0 | 1 | 2 }) {
  return <figure className={'bench phase-'+stage} aria-label="Construção da interface AgendaPro em um notebook">
    <div className="draft-label"><i/> AgendaPro <span>/ {['Esboço','Wireframe','Interface'][stage]}</span></div>
    <div className="laptop"><div className="screen"><svg viewBox="0 0 480 316" aria-hidden="true">
    <rect className="surface" width="480" height="316" rx="4"/>
    <g className="wire" stroke="currentColor" strokeWidth="1.4" fill="none">
      <path pathLength="1" className="ink-line" d="M109 3L111 312 M12 49L98 48 M126 48L463 48"/>
      <text className="brand-ink" x="12" y="29">AgendaPro</text><text className="heading-ink" x="128" y="31">Agenda do dia</text>
      {[0,1,2,3,4,5].map(i=><g key={i}><rect x="16" y={64+i*30} width="7" height="7" rx="1"/><path d={`M30 ${68+i*30}h47`}/></g>)}
      {[0,1,2,3].map(i=><g key={i} className="metric"><rect x={126+i*86} y="58" width="77" height="40" rx="5"/><text className="finished-ink" x={136+i*86} y="83">{['12','28','+18%','96%'][i]}</text></g>)}
      <rect className="panel" x="126" y="116" width="168" height="171" rx="7"/><rect className="panel" x="304" y="116" width="164" height="171" rx="7"/>
      {[0,1,2,3].map(i=><g key={i}><rect x="134" y={143+i*31} width="151" height="25" rx="3"/><path className="appointment" d={`M147 ${155+i*31}h23m12 0h66`}/></g>)}
      <text x="318" y="139">Calendário</text>{Array.from({length:35},(_,i)=><rect className={i===17?"chosen-date":undefined} key={i} x={318+i%7*20} y={155+Math.floor(i/7)*24} width="9" height="8" rx="1"/>)}
    </g></svg>{stage===2 && <img className="reveal" src={agendaProDevices[0].source} alt="AgendaPro com agenda diária e calendário" loading="lazy" decoding="async"/>}</div></div>
    <figcaption>{'AgendaPro · Projeto fictício demonstrativo'}</figcaption>
  </figure>
}
