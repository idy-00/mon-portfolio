import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './styles/tokens.css'
import './styles/base.css'
import './styles/pages.css'
import './styles/projects.css'
import './styles/services.css'
import './styles/service-detail.css'
import './styles/services-design.css'
import './styles/about.css'
import './styles/contact.css'
import './styles/insights.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
