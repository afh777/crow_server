import { useState } from 'react'

const SERVICE_ID = 'f2e8a0d1-04b3-4b47-a8be-d63ca0fca20a'
const COLOR_ID = 'f2e8a0d2-04b3-4b47-a8be-d63ca0fca20a'

export default function NeoPixel() {
    const [control, setControl] = useState(null)
    const [color, setColor] = useState(null)
    const [busy, setBusy] = useState(false)
    const [message, setMessage] = useState('')

    async function connect() {
        setBusy(true)
        setMessage('')
        let device

        function handleDisconnect() {
            setControl(null)
            setColor(null)
            setMessage('Disconnected. Click Connect QT Py to reconnect.')
        }

        try {
            device = await navigator.bluetooth.requestDevice({
                filters: [{ services: [SERVICE_ID] }],
            })
            device.addEventListener('gattserverdisconnected', handleDisconnect, { once: true })

            const server = await device.gatt.connect()
            const service = await server.getPrimaryService(SERVICE_ID)
            const characteristic = await service.getCharacteristic(COLOR_ID)
            const value = await characteristic.readValue()

            setColor(value.getUint8(0))
            setControl(characteristic)
        } catch {
            device?.removeEventListener('gattserverdisconnected', handleDisconnect)
            device?.gatt?.disconnect()
            setMessage('Could not connect. Check that the QT Py is powered on and try again.')
        } finally {
            setBusy(false)
        }
    }

    async function toggleColor() {
        const next = color === 0 ? 1 : 0
        setBusy(true)
        setMessage('')

        try {
            await control.writeValueWithResponse(Uint8Array.of(next))
            setColor(next)
        } catch {
            setMessage('Could not change the color. Try again.')
        } finally {
            setBusy(false)
        }
    }

    return (
        <main>
            <h1>NeoPixel</h1>

            {control ? (
                <>
                    <p>Current color: {color === 0 ? 'Red' : 'Blue'}</p>
                    <button type="button" onClick={toggleColor} disabled={busy}>
                        Switch to {color === 0 ? 'blue' : 'red'}
                    </button>
                </>
            ) : (
                <button type="button" onClick={connect} disabled={busy || !navigator.bluetooth}>
                    {busy ? 'Connecting…' : 'Connect QT Py'}
                </button>
            )}

            <p role="status">
                {navigator.bluetooth ? message : 'Use Chrome or Edge on localhost or HTTPS.'}
            </p>
            <a href="/">Back to Home</a>
        </main>
    )
}