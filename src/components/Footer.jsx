import './Footer.css';

export default function Footer() {
    const year = new Date().getFullYear();

    return (
        <footer className="footer">
            <div className="footer-inner">
                <div className="footer-logo">
                    Ghazi<span> Construction</span>
                </div>
                <nav className="footer-links">
                    <a href="#services">Services</a>
                    <a href="#projects">Projects</a>
                    <a href="#process">Process</a>
                    <a href="#contact">Contact</a>
                </nav>
            </div>
            <div className="footer-bottom">
                <p>&copy; {year} Ghazi Construction. All rights reserved.</p>
            </div>
        </footer>
    );
}
