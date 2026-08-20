import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

function Header() {
    const [scrolled, setScrolled] = useState(false)
    const { user, signOut } = useAuth()
    const navigate = useNavigate()

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 20)
        window.addEventListener('scroll', onScroll)
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    const handleSignOut = async () => {
        await signOut()
        navigate('/logg-inn')
    }

    return (
        <header className={`site-header${scrolled ? ' scrolled' : ''}`}>
            <div className="logo-block">
                <img src="/signature.png" alt="Åge Aleksandersen" />
                <span>Offisiell hjemmeside</span>
            </div>
            <nav className="site-nav">
                <Link to="/">VIP Videoer</Link>
                {user && <Link to="/admin">Admin</Link>}
                {user ? (
                    <button className="nav-signout" onClick={handleSignOut}>
                        Logg ut
                    </button>
                ) : (
                    <Link to="/logg-inn">Logg inn</Link>
                )}
            </nav>
        </header>
    )
}

export default Header
