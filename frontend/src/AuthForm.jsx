import { useState } from 'react'

export default function AuthForm({ mode }) {
    const registering = mode === 'register'
    const title = registering ? 'Register' : 'Log in'
    const [message, setMessage] = useState('')
    const [submitting, setSubmitting] = useState(false)

    async function handleSubmit(event) {
        event.preventDefault()

        const fields = new FormData(event.currentTarget)
        const username = fields.get('username')
        const password = fields.get('password')

        setSubmitting(true)
        setMessage('')

        try {
            const response = await fetch(`/api/${mode}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, password }),
            })

            if (!response.ok) {
                setMessage(registering
                    ? 'Could not create the account.'
                    : 'Could not log in. Check your username and password.')
                return
            }

            setMessage(registering ? 'Account created. You can log in now.' : 'Login successful.')
        } catch {
            setMessage('Could not reach Crow. Is the server running?')
        } finally {
            setSubmitting(false)
        }
    }

    return (
        <main>
            <h1>{title}</h1>

            <form onSubmit={handleSubmit}>
                <p>
                    <label htmlFor="username">Username </label>
                    <input id="username" name="username" autoComplete="username" required />
                </p>

                <p>
                    <label htmlFor="password">Password </label>
                    <input
                        id="password"
                        name="password"
                        type="password"
                        autoComplete={registering ? 'new-password' : 'current-password'}
                        required
                    />
                </p>

                <button type="submit" disabled={submitting}>{title}</button>
            </form>

            <p role="status">{message}</p>
            <p>
                {registering
                    ? <a href="/login">Go to login</a>
                    : <a href="/register">Create an account</a>}
            </p>
            <a href="/">Back to Home</a>
        </main>
    )
}