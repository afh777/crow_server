import { useEffect, useState } from 'react'
import './App.css'

export default function App() {
  const [status, setStatus] = useState('Checking connection…')

  useEffect(() => {
    const controller = new AbortController()

    async function checkStatus() {
      try {
        const response = await fetch('/api/status', {
          signal: controller.signal,
        })

        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`)
        }

        const data = await response.json()
        setStatus(data.online ? 'Pi online' : 'Pi reports offline')
      } catch {
        if (!controller.signal.aborted) {
          setStatus('Could not reach Crow')
        }
      }
    }

    checkStatus()
    return () => controller.abort()
  }, [])

  return (
      <main>
        <h1>Melia's World</h1>
        <nav className="home-nav" aria-label="Home">
          <a href="/page2">Lights</a>
          <a href="/fellowship">Fellowship of the Unhinged</a>
          <a href="/login">Log in</a>
          <a href="/register">Register</a>
          <a href="/neopixel">Dinning Room</a>
        </nav>
      </main>
  )
}