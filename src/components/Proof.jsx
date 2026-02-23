import { useEffect, useRef, useState } from 'react';
import './Proof.css';

const metrics = [
    { value: 150, suffix: '+', label: 'Projects Delivered' },
    { value: 100, suffix: '%', label: 'Quality Commitment' },
    { value: 12, suffix: '+', label: 'Years of Execution' },
];

function AnimatedCounter({ target, suffix, started }) {
    const [count, setCount] = useState(0);

    useEffect(() => {
        if (!started) return;
        let current = 0;
        const step = Math.max(1, Math.floor(target / 40));
        const interval = setInterval(() => {
            current += step;
            if (current >= target) {
                setCount(target);
                clearInterval(interval);
            } else {
                setCount(current);
            }
        }, 30);
        return () => clearInterval(interval);
    }, [started, target]);

    return <>{count}<span>{suffix}</span></>;
}

export default function Proof() {
    const ref = useRef(null);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            entries => {
                if (entries[0].isIntersecting) setVisible(true);
            },
            { threshold: 0.4 }
        );
        if (ref.current) observer.observe(ref.current);
        return () => observer.disconnect();
    }, []);

    return (
        <section className="proof" ref={ref}>
            <div className="proof-inner">
                {metrics.map((m, i) => (
                    <div className={`proof-item${visible ? ' visible' : ''}`} key={i}>
                        <h3><AnimatedCounter target={m.value} suffix={m.suffix} started={visible} /></h3>
                        <span className="proof-label">{m.label}</span>
                    </div>
                ))}
            </div>
        </section>
    );
}
