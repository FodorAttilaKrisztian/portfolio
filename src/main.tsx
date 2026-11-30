import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import { reportContentCheck, site } from './content'
import { ACTIVE_PRESET, applyTheme } from './content/theme'
import './index.css'

/* ===========================================================================
   ENTRY POINT
   ---------------------------------------------------------------------------
   Runs once, before React renders. You should not need to edit this file.
   =========================================================================== */

// Apply the colours from src/content/theme.ts.
applyTheme(ACTIVE_PRESET)

// Set the tab title and the search description from src/content/profile.ts, so
// they are not duplicated in index.html.
document.title = site.title
const metaDescription = document.querySelector('meta[name="description"]')
if (metaDescription) metaDescription.setAttribute('content', site.description)

// Development only: prints the content self-check to the browser console.
reportContentCheck()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
