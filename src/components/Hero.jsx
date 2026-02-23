import './Hero.css';

export default function Hero() {
    return (
        <section className="hero" id="hero">
            <div className="hero-content">
                <div className="hero-bg-text">
                    BUILD WITH<br />CERTAINTY
                </div>

                <span className="hero-label reveal">Ghazi Construction</span>

                <h1 className="reveal">
                    Trusted Construction<br />
                    Solutions for Residential<br />
                    &amp; Commercial Projects
                </h1>

                <p className="hero-subtitle reveal">
                    From planning to execution — built to last. We deliver disciplined
                    construction with structural integrity, transparent processes, and
                    active site supervision.
                </p>

                <a href="#contact" className="btn-primary reveal" onClick={e => {
                    e.preventDefault();
                    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                }}>
                    Discuss Your Project
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                </a>

                <div className="hero-stats reveal">
                    <div className="hero-stat">
                        <h3>12<span>+</span></h3>
                        <p>Years Experience</p>
                    </div>
                    <div className="hero-stat">
                        <h3>150<span>+</span></h3>
                        <p>Projects Completed</p>
                    </div>
                    <div className="hero-stat">
                        <h3>100<span>%</span></h3>
                        <p>Client Satisfaction</p>
                    </div>
                </div>
            </div>

            <div className="hero-image">
                <img
                    src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=900&q=80"
                    alt="Modern construction site with steel structure"
                    loading="eager"
                />
            </div>
        </section>
    );
}
