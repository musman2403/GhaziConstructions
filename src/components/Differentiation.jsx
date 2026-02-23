import './Differentiation.css';

const items = [
    {
        num: '01',
        title: 'Strict Site Supervision & Quality Control',
        desc: 'Our senior engineers maintain daily on-site presence. Every phase is verified against structural specifications before progressing — no shortcuts, no assumptions.'
    },
    {
        num: '02',
        title: 'Premium Material Standards',
        desc: 'We source construction-grade materials from verified suppliers. Every batch is tested for compliance with strength, durability, and safety requirements.'
    },
    {
        num: '03',
        title: 'Milestone-Based Execution Control',
        desc: 'Projects are broken into clear milestones with checkpoint approvals. Clients receive transparent reporting at every stage — from foundation to finishing.'
    }
];

export default function Differentiation() {
    return (
        <section className="differentiation" id="differentiation">
            <div className="differentiation-header reveal">
                <h2>What Sets Our Execution Apart</h2>
                <p>Operational discipline that moves the conversation from cost to confidence.</p>
            </div>

            <div className="differentiation-grid">
                {items.map((item, i) => (
                    <div className="diff-box reveal" key={i} style={{ transitionDelay: `${i * 0.15}s` }}>
                        <div className="diff-box-number">{item.num}</div>
                        <h3>{item.title}</h3>
                        <p>{item.desc}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}
