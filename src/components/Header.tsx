function Header() {
    return (
        <header className="site-header">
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
