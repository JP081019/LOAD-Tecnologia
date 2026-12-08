import {useEffect,useRef,useState} from 'react'
import {stages} from '../../data/stages'
import {Icon} from '../Icon'
import {Workbench} from './Workbench'
import {DeviceGallery} from './DeviceGallery'

// O progresso usa as posições reais dos marcadores. Só a mudança de etapa atualiza o React.
export function Journey() {
  const root=useRef<HTMLElement>(null)
  const shared=useRef<HTMLDivElement>(null)
  const [active,activate]=useState(0)
  useEffect(()=>{
    const element=root.current
    if (!element) return
    const section: HTMLElement=element
    const marks=Array.from(section.querySelectorAll<HTMLAnchorElement>('.mark'))
    const compact = window.matchMedia('(max-width: 760px)')
    let frame=0
    function update(){
      frame=0
      const top=section.getBoundingClientRect().top
      const centers=marks.map(m=>m.offsetHeight/2+m.getBoundingClientRect().top)
      const middle=window.innerHeight*(compact.matches ? .28 : .5)
      // A mesma janela de revelação é usada no notebook fixo e nas etapas.
      const progressForStage = (center: number) => Math.min(1, Math.max(0, (window.innerHeight - center) / (window.innerHeight * .47)))
      const length=centers[centers.length - 1]-centers[0]
      if (length<=0) return
      const progress=Math.min(1,Math.max(0,(middle-centers[0])/length))
      section.style.setProperty('--start',(centers[0]-top)+'px')
      section.style.setProperty('--length',length+'px')
      section.style.setProperty('--progress',String(progress))
      const buildEnd=marks[3].closest('article')?.getBoundingClientRect().top ?? top
      section.style.setProperty('--build-height', (buildEnd-top)+'px')
      if (shared.current) {
        section.style.setProperty('--bench-half-height', (shared.current.offsetHeight / 2)+'px')
        const amount = progressForStage(centers[2])
        shared.current.style.setProperty('--stage-progress', String(amount))
      }
      activate(centers.reduce((nearest,y,i)=>Math.abs(y-middle)<Math.abs(centers[nearest]-middle)?i:nearest,0))
      marks.forEach((mark, i)=>{
        const step = mark.closest('article')
        if (!step) return
        const amount = progressForStage(centers[i])
        step.style.setProperty('--stage-progress', String(amount))
      })
    }
    function schedule(){if(!frame)frame=requestAnimationFrame(update)}
    const observer=new IntersectionObserver(entries=>entries.forEach(entry=>entry.target.classList.toggle('visible',entry.isIntersecting)))
    section.querySelectorAll('article').forEach(el=>observer.observe(el))
    const sizes=new ResizeObserver(schedule)
    sizes.observe(section)
    if (shared.current) sizes.observe(shared.current)
    update()
    window.addEventListener('scroll',schedule,{passive:true})
    window.addEventListener('resize',schedule)
    return ()=>{observer.disconnect();sizes.disconnect();cancelAnimationFrame(frame);window.removeEventListener('scroll',schedule);window.removeEventListener('resize',schedule)}
  },[])
  return <section id="processo" className={'journey at-'+active} aria-label="Da ideia ao produto" ref={root}><div className="track" aria-hidden="true"/>
    <div className="shared-rail" aria-hidden="true"><div className="shared-bench" ref={shared}>
      <Workbench stage={active===1?1:active>=2?2:0}/>
    </div></div>
    {stages.map((s,i)=><article key={s.id} className={'step step-'+i}><div className="copy"><span className="stage-label">{s.name}</span><h2>{s.title}</h2><p>{s.description}</p></div>
      <a id={s.id} className="mark" href={'#'+s.id} aria-label={'Ir para '+s.name} aria-current={active===i?'step':undefined}><Icon name={s.icon}/></a>
      <div className="illustration">{i===3?<DeviceGallery/>:<Workbench stage={i===1?1:i===2?2:0}/>}</div></article>)}</section>
}
