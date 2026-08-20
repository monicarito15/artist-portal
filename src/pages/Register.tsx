import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'

function Register() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [confirm, setConfirm] = useState('')
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)
    const [success, setSuccess] = useState(false)
    const navigate = useNavigate()

    const handleRegister = async (e: React.FormEvent) => {
        e.preventDefault()
        setError('')

        if (password !== confirm) {
            setError('Passordene stemmer ikke overens.')
            return
        }
        if (password.length < 6) {
            setError('Passordet må være minst 6 tegn.')
            return
        }

        setLoading(true)

        const { error } = await supabase.auth.signUp({ email, password })

        if (error) {
            setError('Noe gikk galt. Prøv igjen.')
        } else {
            setSuccess(true)
            setTimeout(() => navigate('/logg-inn'), 3000)
        }

        setLoading(false)
    }

    if (success) {
        return (
            <div className="auth-page">
                <div className="auth-card">
                    <img src="/signature.png" alt="Åge Aleksandersen" className="auth-logo" />
                    <h1>Sjekk e-posten din!</h1>
                    <p className="auth-subtitle">
                        Vi har sendt en bekreftelseslenke til <strong>{email}</strong>.
                        Klikk på lenken for å aktivere kontoen din.
                    </p>
                    <p className="auth-link">Du sendes til innlogging om noen sekunder...</p>
                </div>
            </div>
        )
    }

    return (
        <div className="auth-page">
            <div className="auth-card">
                <img src="/signature.png" alt="Åge Aleksandersen" className="auth-logo" />
                <h1>Opprett konto</h1>
                <p className="auth-subtitle">Bli medlem av VIP-portalen for 99 NOK/mnd</p>

                <form onSubmit={handleRegister}>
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
                    <div className="form-group">
                        <label>Bekreft passord</label>
                        <input
                            type="password"
                            value={confirm}
                            onChange={(e) => setConfirm(e.target.value)}
                            placeholder="••••••••"
                            required
                        />
                    </div>

                    {error && <p className="auth-error">{error}</p>}

                    <button type="submit" className="auth-btn" disabled={loading}>
                        {loading ? 'Oppretter konto...' : 'Opprett konto'}
                    </button>
                </form>

                <p className="auth-link">
                    Har du allerede konto? <Link to="/logg-inn">Logg inn</Link>
                </p>
            </div>
        </div>
    )
}

export default Register
