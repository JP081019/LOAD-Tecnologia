import idea from 'bootstrap-icons/icons/lightbulb.svg?url'
import grid from 'bootstrap-icons/icons/bounding-box.svg?url'
import code from 'bootstrap-icons/icons/code-slash.svg?url'
import devices from 'bootstrap-icons/icons/window-stack.svg?url'
import arrow from 'bootstrap-icons/icons/arrow-down.svg?url'
import diagonal from 'bootstrap-icons/icons/arrow-up-right.svg?url'
import whatsapp from 'bootstrap-icons/icons/whatsapp.svg?url'
import close from 'bootstrap-icons/icons/x-lg.svg?url'
import sun from 'bootstrap-icons/icons/sun.svg?url'
import moon from 'bootstrap-icons/icons/moon-stars.svg?url'
import mobile from 'bootstrap-icons/icons/phone.svg?url'
import boxes from 'bootstrap-icons/icons/boxes.svg?url'
import screen from 'bootstrap-icons/icons/pc-display.svg?url'
import sync from 'bootstrap-icons/icons/arrow-repeat.svg?url'
import envelope from 'bootstrap-icons/icons/envelope.svg?url'
import instagram from 'bootstrap-icons/icons/instagram.svg?url'
import linkedin from 'bootstrap-icons/icons/linkedin.svg?url'
import add from 'bootstrap-icons/icons/plus-lg.svg?url'
import minus from 'bootstrap-icons/icons/dash-lg.svg?url'
import pause from 'bootstrap-icons/icons/pause-fill.svg?url'
import play from 'bootstrap-icons/icons/play-fill.svg?url'
import menu from 'bootstrap-icons/icons/list.svg?url'

const icons = { idea, grid, code, devices, arrow, diagonal, whatsapp, sun, moon, close,
  mobile, boxes, screen, sync, envelope, instagram, linkedin, add, minus, pause, play, menu,
}
type IconName = keyof typeof icons

// A máscara preserva a cor do texto e inclui somente os ícones realmente usados.
export function Icon({ name }: { name: IconName }) {
  return <span className="icon" aria-hidden="true" style={{ maskImage: `url("${icons[name]}")` }} />
}
