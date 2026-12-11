import { useEffect, useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { Ii } from './components/Icon';
import WhatsAppIcon from './components/WhatsAppIcon';
import { Services, Portfolio, Tools, Process, Testimonials } from './components/Sections';
import { SITE } from './config';

export default function App() {
  const [theme, setTheme] = useState('dark');
  useEffect(() => { document.documentElement.dataset.theme = theme; }, [theme]);
  useEffect(() => { // scroll-reveal for every .rv element
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.12 });
    document.querySelectorAll('.rv').forEach((el, i) => { el.style.transitionDelay = (i % 3) * 90 + 'ms'; io.observe(el); });
    return () => io.disconnect();
  }, []);
  return (<>
    <Header theme={theme} onTheme={() => setTheme(t => (t === 'dark' ? 'light' : 'dark'))} />
    <main><Hero /><Services /><Portfolio /><Tools /><Process /><Testimonials /><Contact /></main>
    <a className="wa" href={`https://wa.me/${SITE.whatsapp}`} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp"><WhatsAppIcon /></a>
    <Footer />
  </>);
}
