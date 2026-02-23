import { useState } from 'react';
import './Projects.css';

const allProjects = [
    { title: 'Modern Family Residence', category: 'Residential', img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80' },
    { title: 'Corporate Office Complex', category: 'Commercial', img: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&q=80' },
    { title: 'Luxury Apartment Tower', category: 'Multi-Story', img: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=600&q=80' },
    { title: 'Contemporary Villa', category: 'Residential', img: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&q=80' },
    { title: 'Retail & Shopping Center', category: 'Commercial', img: 'https://images.unsplash.com/photo-1567521464027-f127ff144326?w=600&q=80' },
    { title: 'Residential Heights', category: 'Multi-Story', img: 'https://images.unsplash.com/photo-1574362848149-11496d93a7c7?w=600&q=80' },
];

const tabs = ['All', 'Residential', 'Commercial', 'Multi-Story'];

export default function Projects() {
    const [active, setActive] = useState('All');

    const filtered = active === 'All' ? allProjects : allProjects.filter(p => p.category === active);

    return (
        <section className="projects" id="projects">
            <div className="projects-header reveal">
                <div className="section-number">05</div>
                <h2>Our Projects</h2>
                <p>A selection of completed constructions across residential, commercial, and multi-story categories.</p>
            </div>

            <div className="projects-tabs reveal">
                {tabs.map(tab => (
                    <button
                        key={tab}
                        className={`projects-tab${active === tab ? ' active' : ''}`}
                        onClick={() => setActive(tab)}
                    >
                        {tab}
                    </button>
                ))}
            </div>

            <div className="projects-grid">
                {filtered.map((p, i) => (
                    <div className="project-card reveal" key={i} style={{ transitionDelay: `${i * 0.1}s` }}>
                        <img src={p.img} alt={p.title} loading="lazy" />
                        <div className="project-overlay">
                            <h4>{p.title}</h4>
                            <span>{p.category}</span>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
