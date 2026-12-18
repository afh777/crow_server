import { useState } from 'react'

export default function Lights() {
    const [color, setColor] = useState('#ffffff')
    const [message, setMessage] = useState('')

    async function sendCommand(path) {
        setMessage('Sending…')

        try {
            const response = await fetch(path)

            if (!response.ok) {
                throw new Error(`HTTP ${response.status}`)
            }

            setMessage('Crow received the command.')
        } catch {
            setMessage('Could not send the command.')
        }
    }

    return (
        <main>
            <h1>Lights</h1>

            <button onClick={() => sendCommand('/api/led/on')}>
                On
            </button>

            <p>
                <label htmlFor="led-color">LED color </label>
                <input
                    id="led-color"
                    type="color"
                    value={color}
                    onChange={(event) => setColor(event.target.value)}
                />
                <button onClick={() => sendCommand(`/api/color/${color.slice(1)}`)}>
                    Set color
                </button>
            </p>

            <p role="status">{message}</p>
            <a href="/">Back to Home</a>
        </main>
    )
}