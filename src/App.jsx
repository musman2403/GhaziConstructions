import { useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Authority from './components/Authority';
import Services from './components/Services';
import Differentiation from './components/Differentiation';
import Projects from './components/Projects';
import Process from './components/Process';
import Proof from './components/Proof';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  // Robust scroll reveal system
  useEffect(() => {
    const selector = '.reveal, .reveal-left, .reveal-right';

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: '0px 0px -30px 0px' }
    );

    // Observe all current elements
    const observeAll = () => {
      document.querySelectorAll(selector).forEach(el => {
        if (!el.classList.contains('visible')) {
          observer.observe(el);
        }
      });
    };

    // Initial pass after paint
    requestAnimationFrame(() => {
      requestAnimationFrame(observeAll);
    });

    // Watch for new elements added to the DOM
    const mutationObserver = new MutationObserver(() => observeAll());
    mutationObserver.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
    };
  }, []);

  return (
    <>
      <Header />
      <main>
        <Hero />
        <div className="section-divider" />
        <Authority />
        <div className="section-divider" />
        <Services />
        <div className="section-divider" />
        <Differentiation />
        <div className="section-divider" />
        <Projects />
        <div className="section-divider" />
        <Process />
        <Proof />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
