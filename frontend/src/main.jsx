import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Lights from './Lights.jsx'
import AuthForm from './AuthForm.jsx'
import NeoPixel from './NeoPixel.jsx'

const path = window.location.pathname
let screen = <App />

if (path === '/page2') {
    screen = <Lights />
} else if (path === '/neopixel') {
    screen = <NeoPixel />
} else if (path === '/login') {
    screen = <AuthForm mode="login" />
} else if (path === '/register') {
    screen = <AuthForm mode="register" />
}

createRoot(document.getElementById('root')).render(
    <StrictMode>
        {screen}
    </StrictMode>,
)