import './Authority.css';

const pillars = [
    {
        icon: (
            <svg viewBox="0 0 24 24"><path d="M3 21h18M5 21V7l7-4 7 4v14M9 21v-6h6v6" strokeLinecap="round" strokeLinejoin="round" /></svg>
        ),
        title: 'Residential & Commercial Expertise',
        desc: 'Experienced across diverse project types — from single-unit homes to multi-story commercial developments.'
    },
    {
        icon: (
            <svg viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" strokeLinecap="round" strokeLinejoin="round" /></svg>
        ),
        title: 'Structural Integrity Focus',
        desc: 'Every project is built with an engineering-first mindset, prioritizing load-bearing precision and material strength.'
    },
    {
        icon: (
            <svg viewBox="0 0 24 24"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" strokeLinecap="round" strokeLinejoin="round" /><circle cx="12" cy="12" r="3" /></svg>
        ),
        title: 'Transparent Workflow',
        desc: 'Clients receive clear timelines, documented milestones, and consistent project updates at every phase.'
    },
    {
        icon: (
            <svg viewBox="0 0 24 24"><path d="M16 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" strokeLinecap="round" strokeLinejoin="round" /><circle cx="8.5" cy="7" r="4" /><path d="M20 8v6M23 11h-6" strokeLinecap="round" strokeLinejoin="round" /></svg>
        ),
        title: 'Active Site Supervision',
        desc: 'Our senior team maintains daily presence on-site to oversee quality, safety, and schedule adherence.'
    }
];

export default function Authority() {
    return (
        <section className="authority" id="authority">
            <div className="authority-grid">
                {pillars.map((p, i) => (
                    <div className="authority-pillar reveal" key={i} style={{ transitionDelay: `${i * 0.12}s` }}>
                        <div className="authority-icon">{p.icon}</div>
                        <h4>{p.title}</h4>
                        <p>{p.desc}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}
