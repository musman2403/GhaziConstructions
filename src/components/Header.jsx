import { useState, useEffect } from 'react';
import './Header.css';

export default function Header() {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 60);
        window.addEventListener('scroll', onScroll);
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    const handleNavClick = (e, id) => {
        e.preventDefault();
        setMenuOpen(false);
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
    };

    const links = [
        { label: 'Services', id: 'services' },
        { label: 'Projects', id: 'projects' },
        { label: 'Process', id: 'process' },
        { label: 'Contact', id: 'contact' },
    ];

    return (
        <header className={`header${scrolled ? ' scrolled' : ''}`}>
            <div className="header-inner">
                <a href="#" className="header-logo">
                    Ghazi<span> Construction</span>
                </a>

                <nav className="header-nav">
                    {links.map(l => (
                        <a key={l.id} href={`#${l.id}`} onClick={e => handleNavClick(e, l.id)}>
                            {l.label}
                        </a>
                    ))}
                </nav>

                <button
                    className={`header-menu-btn${menuOpen ? ' active' : ''}`}
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Toggle menu"
                >
                    <span /><span /><span />
                </button>
            </div>

            <nav className={`header-mobile-nav${menuOpen ? ' open' : ''}`}>
                {links.map(l => (
                    <a key={l.id} href={`#${l.id}`} onClick={e => handleNavClick(e, l.id)}>
                        {l.label}
                    </a>
                ))}
            </nav>
        </header>
    );
}
