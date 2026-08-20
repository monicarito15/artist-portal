import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'

function Login() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)
    const navigate = useNavigate()

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault()
        setError('')
        setLoading(true)

        const { error } = await supabase.auth.signInWithPassword({ email, password })

        if (error) {
            setError('Feil e-post eller passord. Prøv igjen.')
        } else {
            navigate('/')
        }

        setLoading(false)
    }

    return (
        <div className="auth-page">
            <div className="auth-card">
                <img src="/signature.png" alt="Åge Aleksandersen" className="auth-logo" />
                <h1>Logg inn</h1>
                <p className="auth-subtitle">Velkommen tilbake til VIP-portalen</p>

                <form onSubmit={handleLogin}>
                    <div className="form-group">
                        <label>E-post</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="din@epost.no"
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label>Passord</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="••••••••"
                            required
                        />
                    </div>

                    {error && <p className="auth-error">{error}</p>}

                    <button type="submit" className="auth-btn" disabled={loading}>
                        {loading ? 'Logger inn...' : 'Logg inn'}
                    </button>
                </form>

                <p className="auth-link">
                    Ikke medlem ennå? <Link to="/registrer">Opprett konto</Link>
                </p>
            </div>
        </div>
    )
}

export default Login
