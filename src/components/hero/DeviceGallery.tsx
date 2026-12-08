import { useRef, useState } from 'react'
import { agendaProDevices } from '../../data/stages'
import { Icon } from '../Icon'

// O diálogo nativo isola o fundo, aceita Escape e devolve o foco ao botão de origem.
export function DeviceGallery() {
  const [selected, setSelected] = useState(0)
  const dialog = useRef<HTMLDialogElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const device = agendaProDevices[selected]

  function open(index: number, from: HTMLButtonElement) {
    trigger.current = from
    setSelected(index)
    dialog.current?.showModal()
  }

  return (
    <div className="gallery">
      <div className="device-set">
        {agendaProDevices.map(({ name, file, source }, index) => (
          <button key={file} className={'frame frame-' + index + (index === selected ? ' chosen' : '')}
            onClick={event => open(index, event.currentTarget)} aria-label={'Ampliar ' + name}>
            <img src={source} loading="lazy" decoding="async" alt={'Interface AgendaPro: ' + name}/>
          </button>
        ))}
      </div>
      <div className="thumbs" aria-label="Selecionar dispositivo">
        {agendaProDevices.map(({ name, file, source }, index) => (
          <button key={file} aria-pressed={selected === index} onClick={() => setSelected(index)}>
            <img src={source} alt="" loading="lazy"/>{name}
          </button>
        ))}
      </div>
      <p>AgendaPro · Projeto fictício demonstrativo</p>
      <dialog ref={dialog} onClose={() => trigger.current?.focus()} aria-label={'AgendaPro em ' + device.name}
        onClick={event => { if (event.target === dialog.current) dialog.current.close() }}>
        <div>
          <button autoFocus onClick={() => dialog.current?.close()}>Fechar <Icon name="close"/></button>
          <img src={device.source} alt={'Interface ampliada do AgendaPro em ' + device.name}/>
        </div>
      </dialog>
    </div>
  )
}
