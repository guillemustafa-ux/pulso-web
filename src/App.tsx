import { useEffect } from 'react';
import Hero from './components/Hero';
import Manifiesto from './components/Manifiesto';
import Proyectos from './components/Proyectos';
import Bitacora from './components/Bitacora';
import Muro from './components/Muro';
import Footer from './components/Footer';
import UniversoFondo from './components/UniversoFondo';
import NavSuperior from './components/NavSuperior';
import LineaDeVida from './components/LineaDeVida';
import ChispasCursor from './components/ChispasCursor';
import LienzoModal from './components/LienzoModal';
import { PincelProvider } from './lib/pincel';

export default function App() {
  // reveal al scrollear, one-shot: la sección aparece al entrar al viewport y se queda
  useEffect(() => {
    const elementos = document.querySelectorAll('.reveal');
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      elementos.forEach((el) => el.classList.add('visible'));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('visible');
            observer.unobserve(e.target);
          }
        }),
      { threshold: 0.1 },
    );
    elementos.forEach((el) => {
      if (el.getBoundingClientRect().top > window.innerHeight * 0.88) {
        observer.observe(el);
      } else {
        el.classList.add('visible');
      }
    });
    return () => observer.disconnect();
  }, []);

  return (
    <PincelProvider>
      <UniversoFondo />
      <NavSuperior />
      <LineaDeVida />
      <ChispasCursor />
      <LienzoModal />
      <Hero />
      <div className="wrap">
        <main>
          <Manifiesto />
          <Proyectos />
          <Bitacora />
          <Muro />
        </main>
      </div>
      <Footer />
    </PincelProvider>
  );
}
