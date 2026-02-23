import { useState } from 'react';
import './Services.css';

const services = [
    {
        num: '01 — Service',
        title: 'Architecture & Planning',
        desc: 'Professional architectural design with full regulatory compliance. We translate your vision into precise blueprints — managing permits, site analysis, and structural planning before a single brick is laid.',
        img: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&q=80',
        alt: 'Architectural blueprints and planning',
        detail: [
            'Complete site analysis and feasibility study before design begins',
            'Government approvals, NOC processing, and building permit management',
            'Structural and architectural drawings prepared by licensed engineers',
            'Soil testing, load calculations, and foundation planning',
            'Budget estimation and material specification documentation',
            'Compliance with local building codes and safety regulations'
        ]
    },
    {
        num: '02 — Service',
        title: 'Interior & Exterior Design',
        desc: 'End-to-end design execution combining durability with aesthetics. From facade engineering to interior space optimization — every element is designed for lasting impact and daily functionality.',
        img: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800&q=80',
        alt: 'Modern interior design',
        detail: [
            'Custom interior layouts optimized for space utilization and flow',
            'Facade design with weather-resistant and aesthetic materials',
            'Kitchen, bathroom, and living area finish selection and installation',
            'Flooring, ceiling, and wall treatment consultation',
            'Lighting design for ambiance and energy efficiency',
            'Landscape and outdoor living area planning'
        ]
    },
    {
        num: '03 — Service',
        title: 'Complete Construction Solutions',
        desc: 'Full project ownership from foundation to finish. We handle material procurement, contractor management, structural work, MEP systems, and final handover — under one disciplined workflow.',
        img: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800&q=80',
        alt: 'Construction site in progress',
        detail: [
            'Foundation to finishing — complete turnkey project execution',
            'Mechanical, Electrical, and Plumbing (MEP) system installation',
            'Verified material procurement from trusted suppliers',
            'Daily site supervision with milestone-based progress reporting',
            'Contractor coordination and workforce management',
            'Quality assurance inspections at every construction phase',
            'Final walkthrough, punch list resolution, and project handover'
        ]
    }
];

export default function Services() {
    const [modal, setModal] = useState(null);

    return (
        <section className="services" id="services">
            <div className="services-header container reveal">
                <div className="section-number">03</div>
                <h2>Our Capabilities</h2>
                <p>Strategic construction services positioned for complete project delivery — not fragmented tasks.</p>
            </div>

            <div className="services-panels">
                {services.map((s, i) => (
                    <div className="service-panel reveal" key={i} style={{ transitionDelay: `${i * 0.15}s` }}>
                        <div className="service-panel-content">
                            <span className="service-panel-number">{s.num}</span>
                            <h3>{s.title}</h3>
                            <p>{s.desc}</p>
                            <button className="service-panel-link" onClick={() => setModal(i)}>
                                Learn More
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M5 12h14M12 5l7 7-7 7" />
                                </svg>
                            </button>
                        </div>
                        <div className="service-panel-image">
                            <img src={s.img} alt={s.alt} loading="lazy" />
                        </div>
                    </div>
                ))}
            </div>

            {/* Modal Popup */}
            {modal !== null && (
                <div className="service-modal-overlay" onClick={() => setModal(null)}>
                    <div className="service-modal" onClick={e => e.stopPropagation()}>
                        <button className="service-modal-close" onClick={() => setModal(null)} aria-label="Close">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M18 6L6 18M6 6l12 12" />
                            </svg>
                        </button>

                        <span className="service-modal-number">{services[modal].num}</span>
                        <h3>{services[modal].title}</h3>
                        <p className="service-modal-desc">{services[modal].desc}</p>

                        <div className="service-modal-divider" />

                        <h4>What This Includes</h4>
                        <ul className="service-modal-list">
                            {services[modal].detail.map((item, idx) => (
                                <li key={idx}>
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M20 6L9 17l-5-5" />
                                    </svg>
                                    {item}
                                </li>
                            ))}
                        </ul>

                        <button className="btn-primary service-modal-cta" onClick={() => {
                            setModal(null);
                            document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                        }}>
                            Discuss This Service
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M5 12h14M12 5l7 7-7 7" />
                            </svg>
                        </button>
                    </div>
                </div>
            )}
        </section>
    );
}
