import { useEffect, useRef } from 'react';
import Wordmark from './Wordmark';
import { useReducedMotion } from '../lib/useReducedMotion';

// Brasas que suben desde el banco de trabajo (posición, tamaño, timing del prototipo).
const BRASAS = [
  { left: '18%', bottom: '12%', size: 4, color: 'var(--ember)', dur: 7, delay: 0 },
  { left: '34%', bottom: '8%', size: 3, color: 'var(--ember-claro)', dur: 9, delay: 2 },
  { left: '52%', bottom: '14%', size: 2.5, color: 'var(--mostaza)', dur: 11, delay: 4 },
  { left: '68%', bottom: '10%', size: 4, color: 'var(--ember)', dur: 8, delay: 1 },
  { left: '82%', bottom: '16%', size: 3, color: 'var(--ember-claro)', dur: 10, delay: 5.5 },
  { left: '44%', bottom: '6%', size: 2, color: 'var(--ember)', dur: 12, delay: 7 },
];

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const rm = useReducedMotion();

  // Parallax: las capas [data-depth] siguen al cursor; la de depth 1 (el
  // wordmark) además rota en perspectiva — el 3D CSS del taller.
  useEffect(() => {
    if (rm) return;
    const hero = heroRef.current;
    if (!hero) return;
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const rect = hero.getBoundingClientRect();
        if (rect.bottom <= 0) return;
        const dx = e.clientX / window.innerWidth - 0.5;
        const dy = e.clientY / window.innerHeight - 0.5;
        hero.querySelectorAll<HTMLElement>('[data-depth]').forEach((el) => {
          const d = parseFloat(el.dataset.depth ?? '0');
          let t = `translate(${(dx * 18 * d).toFixed(1)}px, ${(dy * 10 * d).toFixed(1)}px)`;
          if (d === 1) {
            t = `perspective(700px) rotateY(${(dx * 9).toFixed(2)}deg) rotateX(${(-dy * 7).toFixed(2)}deg) ${t}`;
          }
          el.style.transform = t;
        });
      });
    };
    window.addEventListener('pointermove', onMove);
    return () => {
      window.removeEventListener('pointermove', onMove);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [rm]);

  // Click en el wordmark: el latido se vuelve a dibujar y saltan chispas.
  const beatAgain = (e: React.MouseEvent | React.KeyboardEvent) => {
    const svg = e.currentTarget.querySelector('svg');
    svg?.querySelectorAll('path').forEach((p) => {
      const el = p as SVGPathElement;
      const anim = getComputedStyle(el).animation;
      el.style.animation = 'none';
      void el.getBoundingClientRect().width;
      el.style.animation = anim;
    });
    const rect = e.currentTarget.getBoundingClientRect();
    window.dispatchEvent(new CustomEvent('pulso:chispas', { detail: rect }));
  };

  return (
    <header className="hero" ref={heroRef}>
      <div className="hero-brasas" aria-hidden="true">
        {BRASAS.map((b, i) => (
          <span
            key={i}
            className="brasa"
            style={{
              left: b.left,
              bottom: b.bottom,
              width: b.size,
              height: b.size,
              background: b.color,
              boxShadow: `0 0 6px ${b.color}`,
              animation: `emberrise ${b.dur}s linear ${b.delay}s infinite`,
            }}
          />
        ))}
      </div>
      <div className="meta-mono hero-meta" data-depth="0.5">
        <span>la bitácora de guille</span>
        <span>#buildinpublic · hecho en argentina</span>
      </div>
      <div
        className="wordmark"
        data-depth="1"
        role="button"
        tabIndex={0}
        aria-label="volver a dibujar el latido"
        onClick={beatAgain}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            beatAgain(e);
          }
        }}
      >
        <Wordmark />
      </div>
      <p className="hero-bio" data-depth="0.7">
        Creo mundos, sistemas, formas de contar — cultura y concepto que dan valor y potencian.
        Con un equipo agéntico de IA que prueba, se equivoca, arregla y verifica. Una y otra
        vez. Todo queda a la vista — demos, código y contratos verificados.
      </p>
      <div className="tagline-manual" data-depth="0.6">
        <span className="tagline-sway">se construye en voz alta</span>
      </div>
      <div className="piso-red" aria-hidden="true" />
    </header>
  );
}
