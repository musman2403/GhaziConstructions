import { useState } from 'react';
import './Contact.css';

export default function Contact() {
    const [form, setForm] = useState({ name: '', phone: '', message: '' });

    const handleSubmit = (e) => {
        e.preventDefault();
        const text = `Name: ${form.name}%0APhone: ${form.phone}%0AMessage: ${form.message}`;
        window.open(`https://wa.me/923001234567?text=${text}`, '_blank');
    };

    return (
        <section className="contact" id="contact">
            <div className="contact-inner">
                <div className="contact-content reveal-left">
                    <h2>Start Your<br />Construction Planning</h2>
                    <p>
                        Discuss your project requirements directly with our team.
                        We respond within 24 hours with a structured consultation plan.
                    </p>

                    <div className="contact-info">
                        <div className="contact-info-item">
                            <div className="contact-info-icon">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" strokeLinecap="round" strokeLinejoin="round" /></svg>
                            </div>
                            <div>
                                <small>Direct Call</small>
                                <span>+92 300 123 4567</span>
                            </div>
                        </div>

                        <div className="contact-info-item">
                            <div className="contact-info-icon" style={{ backgroundColor: '#25D366' }}>
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z" strokeLinecap="round" strokeLinejoin="round" /></svg>
                            </div>
                            <div>
                                <small>WhatsApp</small>
                                <span>+92 300 123 4567</span>
                            </div>
                        </div>

                        <div className="contact-info-item">
                            <div className="contact-info-icon">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" strokeLinecap="round" strokeLinejoin="round" /><circle cx="12" cy="10" r="3" /></svg>
                            </div>
                            <div>
                                <small>Office</small>
                                <span>Lahore, Pakistan</span>
                            </div>
                        </div>
                    </div>
                </div>

                <form className="contact-form reveal-right" onSubmit={handleSubmit}>
                    <input
                        type="text"
                        placeholder="Your Name"
                        value={form.name}
                        onChange={e => setForm({ ...form, name: e.target.value })}
                        required
                    />
                    <input
                        type="tel"
                        placeholder="Phone Number"
                        value={form.phone}
                        onChange={e => setForm({ ...form, phone: e.target.value })}
                        required
                    />
                    <textarea
                        placeholder="Tell us about your project"
                        value={form.message}
                        onChange={e => setForm({ ...form, message: e.target.value })}
                        required
                    />
                    <button type="submit" className="btn-primary">
                        Discuss Your Project
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M5 12h14M12 5l7 7-7 7" />
                        </svg>
                    </button>
                </form>
            </div>
        </section>
    );
}
