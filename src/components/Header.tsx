import { useEffect, useState } from 'react';

function Header() {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', onScroll);
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    return (
        <header className={`site-header${scrolled ? ' scrolled' : ''}`}>
            <div className="logo-block">
                <img src="/signature.png" alt="Åge Aleksandersen" />
                <span>Offisiell hjemmeside</span>
            </div>
            <nav className="site-nav">
                <a href="/" className="active">VIP Videoer</a>
                <a href="/admin">Admin</a>
                <a href="/logg-inn">Logg inn</a>
            </nav>
        </header>
    );
}

export default Header;
