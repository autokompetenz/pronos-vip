import React from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import { AppShell } from './App.jsx'

/**
 * Rendu HTML d'une URL, utilisé uniquement au build par scripts/prerender.mjs.
 * StaticRouter fournit le même contexte de navigation que BrowserRouter.
 */
export function render(url) {
  return renderToString(
    <React.StrictMode>
      <StaticRouter location={url}>
        <AppShell />
      </StaticRouter>
    </React.StrictMode>
  )
}
