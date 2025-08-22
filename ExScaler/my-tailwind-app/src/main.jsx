import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import tailwindConfig from '../tailwind.config.js'
import tailwindcss from '@tailwindcss/vite'
import App from './App.jsx'
import tailwindConfig from '../tailwind.config.js'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
