import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, HashRouter } from 'react-router-dom'
import App from './App'
import { FavoritesProvider } from './context/FavoritesContext'
import { initCms } from './lib/cms'
import './index.css'

// Clean, SEO-friendly URLs (/construction/house-construction) when served from a website.
// Falls back to #/ URLs when index.html is opened directly from disk.
const Router = window.location.protocol === 'file:' ? HashRouter : BrowserRouter

// Load admin-edited content first, then render the site.
initCms().finally(() => createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Router>
      <FavoritesProvider>
        <App />
      </FavoritesProvider>
    </Router>
  </StrictMode>
))
