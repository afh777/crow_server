import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Lights from './Lights.jsx'

createRoot(document.getElementById('root')).render(
    <StrictMode>
        {window.location.pathname === '/page2' ? <Lights /> : <App />}
    </StrictMode>,
)