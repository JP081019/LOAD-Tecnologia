import type { Service } from './services'

// A mesma interface é redesenhada nas proporções de cada dispositivo.
function Screen({
  x,
  y,
  w,
  h,
}: {
  x: number
  y: number
  w: number
  h: number
}) {
  return (
    <svg
      x={x}
      y={y}
      width={w}
      height={h}
      viewBox="0 0 100 72"
      preserveAspectRatio="none"
    >
      <rect width="100" height="72" rx="3" fill="#edf7fc" />
      <path d="M0 12h100" stroke="#8bb8cb" />
      <circle cx="8" cy="6" r="2" fill="#25627f" />
      <path d="M9 24h29M9 30h15" stroke="#547386" strokeWidth="2" />
      <path d="M9 60l17-10 13 4 18-17 13 6 21-19v38H9z" fill="#9cd5f1" />
      <path
        d="M9 60l17-10 13 4 18-17 13 6 21-19"
        fill="none"
        stroke="#25627f"
        strokeWidth="2.2"
      />
    </svg>
  )
}
function Devices() {
  return (
    <g>
      <rect x="57" y="58" width="259" height="162" rx="10" fill="#253742" />
      <Screen x={65} y={66} w={243} h={145} />
      <path d="M37 220h298l-10 9H47z" fill="#546d7b" />
      <rect x="281" y="113" width="95" height="128" rx="9" fill="#394a54" />
      <Screen x={287} y={121} w={83} h={110} />
      <rect x="257" y="173" width="44" height="81" rx="7" fill="#16232d" />
      <Screen x={261} y={180} w={36} h={64} />
    </g>
  )
}
function Sales() {
  const modules = [
    { label: 'Processos', y: 95, icon: 'M82 99h22m-22 6h14m-14 6h18' },
    { label: 'Gestão', y: 145, icon: 'M83 161v-9m8 9v-14m8 14v-6' },
    {
      label: 'Integrações',
      y: 195,
      icon: 'M84 203h10m3 0h7m-12-5-5 5 5 5m4-10 5 5-5 5',
    },
  ]
  return (
    <g>
      <rect
        x="52"
        y="53"
        width="314"
        height="189"
        rx="12"
        className="sv-card"
      />
      <path d="M53 82h312" className="sv-line" />
      <circle cx="70" cy="68" r="3" fill="#25627f" />
      <text x="83" y="72" fontSize="12">
        Visão da operação
      </text>
      <path
        d="M180 105h30m-30 50h30m-30 50h30m0-100v100m0-50h23"
        fill="none"
        stroke="#548ba7"
        strokeWidth="2"
      />
      {modules.map(({ label, y, icon }) => (
        <g key={label}>
          <rect
            x="69"
            y={y - 6}
            width="111"
            height="35"
            rx="6"
            fill="#deedf4"
          />
          <path d={icon} fill="none" stroke="#25627f" strokeWidth="1.7" />
          <text x="110" y={y + 15} fontSize="10">
            {label}
          </text>
        </g>
      ))}
      <rect x="233" y="113" width="114" height="87" rx="9" fill="#16232d" />
      <text x="249" y="138" fill="#f5fafd" fontSize="10">
        Visão integrada
      </text>
      <path
        d="M248 180l19-10 16 5 16-17 18 5 14-10"
        fill="none"
        stroke="#9cd5f1"
        strokeWidth="2"
      />
      <circle cx="331" cy="153" r="3" fill="#9cd5f1" />
    </g>
  )
}
function Offline() {
  return (
    <g>
      <path
        d="M112 139c27-62 106-63 184-18"
        fill="none"
        stroke="#9cd5f1"
        strokeWidth="2"
        strokeDasharray="5 5"
      />
      <path
        d="m284 111 12 10-15 2"
        fill="none"
        stroke="#9cd5f1"
        strokeWidth="2"
      />
      <rect x="56" y="90" width="88" height="119" rx="12" className="sv-card" />
      <path d="M80 131h40m-40 13h26m-26 13h32" className="sv-line" />
      <circle cx="100" cy="191" r="4" fill="#25627f" />
      <path
        d="M269 171a22 22 0 0 1-1-44 32 32 0 0 1 62-5 25 25 0 1 1 4 49z"
        fill="#9cd5f1"
      />
      <path
        d="m290 148 9 8 16-18"
        stroke="#16232d"
        fill="none"
        strokeWidth="4"
      />
      <text x="100" y="238" textAnchor="middle" fill="#f5fafd">
        Salvo localmente
      </text>
      <text x="302" y="203" textAnchor="middle" fill="#f5fafd">
        Sincronizado
      </text>
    </g>
  )
}
function Backend() {
  const nodes = [
    ['Flutter', 158, 46],
    ['SQLite', 44, 180],
    ['Firebase', 158, 204],
    ['API', 273, 180],
  ] as const
  return (
    <g>
      <path
        d="M210 87v134m0-84-111 59m111-59 113 59"
        stroke="#548ba7"
        strokeWidth="2"
        fill="none"
      />
      {nodes.map(([label, x, y]) => (
        <g key={label}>
          <rect
            x={x}
            y={y}
            width="104"
            height="41"
            rx="7"
            className="sv-card"
          />
          <text x={x + 52} y={y + 26} textAnchor="middle">
            {label}
          </text>
        </g>
      ))}
      <circle cx="210" cy="136" r="25" fill="#16232d" />
      <path
        d="m197 133 13-7 13 7-13 7z m0 7 13 7 13-7"
        stroke="#9cd5f1"
        fill="none"
        strokeWidth="2"
      />
    </g>
  )
}
// Pranchas vetoriais responsivas; a descrição acessível resume a relação ilustrada.
export function ServiceVisual({ service }: { service: Service }) {
  const Drawing = {
    apps: Devices,
    sales: Sales,
    offline: Offline,
    backend: Backend,
  }[service.id]
  return (
    <svg
      className={'service-art art-' + service.id}
      viewBox="0 0 420 290"
      role="img"
      aria-label={service.alt}
    >
      <g
        fill="none"
        stroke="currentColor"
        opacity=".24"
        transform="rotate(-22 210 145)"
      >
        <ellipse cx="210" cy="145" rx="209" ry="88" />
        <path d="M4 166a209 88 0 0 0 383 20" />
      </g>
      <Drawing />
    </svg>
  )
}
