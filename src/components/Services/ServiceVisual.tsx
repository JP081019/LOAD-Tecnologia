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
  // Ícones Bootstrap na mesma grade SVG de 16 × 16.
  const modules = [
    {
      label: 'Processos',
      y: 105,
      icon: 'M2 2.5a.5.5 0 0 0-.5.5v1a.5.5 0 0 0 .5.5h1a.5.5 0 0 0 .5-.5V3a.5.5 0 0 0-.5-.5zM3 3H2v1h1z M5 3.5a.5.5 0 0 1 .5-.5h9a.5.5 0 0 1 0 1h-9a.5.5 0 0 1-.5-.5M5.5 7a.5.5 0 0 0 0 1h9a.5.5 0 0 0 0-1zm0 4a.5.5 0 0 0 0 1h9a.5.5 0 0 0 0-1z M1.5 7a.5.5 0 0 1 .5-.5h1a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5H2a.5.5 0 0 1-.5-.5zM2 7h1v1H2zm0 3.5a.5.5 0 0 0-.5.5v1a.5.5 0 0 0 .5.5h1a.5.5 0 0 0 .5-.5v-1a.5.5 0 0 0-.5-.5zm1 .5H2v1h1z',
    },
    {
      label: 'Gestão',
      y: 155,
      icon: 'M4 11H2v3h2zm5-4H7v7h2zm5-5v12h-2V2zm-2-1a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1V2a1 1 0 0 0-1-1zM6 7a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v7a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1zm-5 4a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1z',
    },
    {
      label: 'Integrações',
      y: 205,
      icon: 'M4.715 6.542 3.343 7.914a3 3 0 1 0 4.243 4.243l1.828-1.829A3 3 0 0 0 8.586 5.5L8 6.086a1 1 0 0 0-.154.199 2 2 0 0 1 .861 3.337L6.88 11.45a2 2 0 1 1-2.83-2.83l.793-.792a4 4 0 0 1-.128-1.287z M6.586 4.672A3 3 0 0 0 7.414 9.5l.775-.776a2 2 0 0 1-.896-3.346L9.12 3.55a2 2 0 1 1 2.83 2.83l-.793.792c.112.42.155.855.128 1.287l1.372-1.372a3 3 0 1 0-4.243-4.243z',
    },
  ]
  return (
    <g>
      <rect
        x="26"
        y="45"
        width="368"
        height="193"
        rx="12"
        className="sv-card"
      />
      <path d="M27 77h366" className="sv-line" />
      <circle cx="46" cy="61" r="3" fill="#25627f" />
      <text x="58" y="66">
        Visão da operação
      </text>
      <path
        d="M174 105h25m-25 50h25m-25 50h25m0-100v100m0-50h27"
        fill="none"
        stroke="#548ba7"
        strokeWidth="2"
      />
      {modules.map(({ label, y, icon }) => (
        <g key={label}>
          <rect
            x="44"
            y={y - 18}
            width="130"
            height="36"
            rx="6"
            fill="#deedf4"
          />
          <path
            d={icon}
            transform={`translate(56 ${y - 8})`}
            fill="#25627f"
            fillRule="evenodd"
          />
          <text x="82" y={y} dominantBaseline="central">
            {label}
          </text>
        </g>
      ))}
      <rect x="226" y="105" width="150" height="100" rx="9" fill="#16232d" />
      <text x="301" y="134" fill="#f5fafd" textAnchor="middle">
        Visão integrada
      </text>
      <path
        d="M247 183l24-11 21 5 21-17 22 5 20-10"
        fill="none"
        stroke="#9cd5f1"
        strokeWidth="2"
      />
      <circle cx="355" cy="155" r="3" fill="#9cd5f1" />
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
