// Punto de entrada de la aplicación.
// Carga los estilos globales y monta <App /> dentro del <div id="root"> de index.html.
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'

import '@fontsource/inter/400.css'
import '@fontsource/inter/600.css'
import '@fontsource/inter/700.css'

// 1º Bootstrap (estilos base) y 2º nuestros estilos Sass, para poder sobrescribirlo.
import 'bootstrap/dist/css/bootstrap.min.css'
import './styles/main.scss'

import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* BrowserRouter permite que React Router lea la URL del navegador */}
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
