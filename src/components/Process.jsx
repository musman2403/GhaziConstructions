import { useEffect, useRef, useState } from 'react';
import './Process.css';

const steps = [
    {
        num: '01',
        title: 'Consultation & Requirement Analysis',
        desc: 'We study your vision, site conditions, budget scope, and regulatory needs before drafting any plan.'
    },
    {
        num: '02',
        title: 'Design & Planning',
        desc: 'Architectural drawings, structural calculations, and material specifications — all finalized before breaking ground.'
    },
    {
        num: '03',
        title: 'Construction & Supervision',
        desc: 'Disciplined execution with daily site supervision, quality checks, and milestone-based progress tracking.'
    },
    {
        num: '04',
        title: 'Final Delivery',
        desc: 'Thorough inspection, finishing verification, and complete project handover with documentation.'
    }
];

export default function Process() {
    const sectionRef = useRef(null);
    const [lineWidth, setLineWidth] = useState(0);
    const [activeSteps, setActiveSteps] = useState(0);

    useEffect(() => {
        const observer = new IntersectionObserver(
            entries => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        let step = 0;
                        const interval = setInterval(() => {
                            step++;
                            setActiveSteps(step);
                            setLineWidth((step / 4) * 100);
                            if (step >= 4) clearInterval(interval);
                        }, 400);
                    }
                });
            },
            { threshold: 0.3 }
        );

        if (sectionRef.current) observer.observe(sectionRef.current);
        return () => observer.disconnect();
    }, []);

    return (
        <section className="process" id="process" ref={sectionRef}>
            <div className="process-header reveal">
                <h2>How We Deliver</h2>
                <p>A structured 4-step workflow that communicates control, discipline, and predictability.</p>
            </div>

            <div className="process-timeline">
                <div className="process-line" style={{ width: `${lineWidth}%` }} />
                {steps.map((s, i) => (
                    <div
                        className={`process-step${i < activeSteps ? ' active' : ''}`}
                        key={i}
                        style={{ transitionDelay: `${i * 0.12}s` }}
                    >
                        <div className="process-step-num">
                            <span>{s.num}</span>
                        </div>
                        <h4>{s.title}</h4>
                        <p>{s.desc}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}
