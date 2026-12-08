import { createRoot } from 'react-dom/client'
import '@fontsource/dm-sans/latin-400.css'
import '@fontsource/dm-sans/latin-600.css'
import '@fontsource/dm-sans/latin-700.css'

import './styles/tokens.css'
import './styles/hero.css'
import { App } from './App'

// A aplicação inteira compartilha o mesmo ponto de entrada e as fontes locais.
createRoot(document.getElementById('root')!).render(<App />)

