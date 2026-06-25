import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

// Importação do Bootstrap.
// Esse CSS permite usar classes como container, row, col, card, badge e progress.
import 'bootstrap/dist/css/bootstrap.min.css'

// CSS global da aplicação.
import './index.css'

import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)