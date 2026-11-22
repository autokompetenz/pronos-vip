import React from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import App from './App.jsx'
import './index.css'

const container = document.getElementById('root')

const app = (
  <React.StrictMode>
    <App />
  </React.StrictMode>
)

// Le build pré-rend chaque route : on hydrate le HTML existant.
// En développement, #root est vide : on monte normalement.
if (container.hasChildNodes()) {
  hydrateRoot(container, app)
} else {
  createRoot(container).render(app)
}
