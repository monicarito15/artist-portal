
interface HeaderProps {
    artistName: string;
}

function Header({ artistName }: HeaderProps) {
    return (
        <header>
            <h1>{artistName}</h1>
            <nav>
                <a href="/">Videoer</a>
            </nav>
        </header>
    );
}

export default Header;