import { useEffect, useRef } from 'react';
import Wordmark from './Wordmark';
import { proyectos } from '../content/proyectos';
import { entradas } from '../lib/bitacora';
import { useReducedMotion } from '../lib/useReducedMotion';

const enVivo = proyectos.filter((p) => p.estado === 'live').length;
const [, mes, dia] = entradas[0].fecha.split('-');

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const rm = useReducedMotion();

  // El wordmark rota en perspectiva siguiendo al cursor — el 3D CSS del taller.
  useEffect(() => {
    if (rm) return;
    const hero = heroRef.current;
    const wordmark = hero?.querySelector<HTMLElement>('.wordmark');
    if (!hero || !wordmark) return;
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        if (hero.getBoundingClientRect().bottom <= 0) return;
        const dx = e.clientX / window.innerWidth - 0.5;
        const dy = e.clientY / window.innerHeight - 0.5;
        wordmark.style.transform = `perspective(900px) rotateY(${(dx * 9).toFixed(2)}deg) rotateX(${(-dy * 7).toFixed(2)}deg)`;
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
      <div className="hero-texto">
        <div className="kicker">[ la bitácora de guille // hecho en argentina ]</div>
        <div
          className="wordmark"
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
        <p className="hero-bio">
          Creo mundos, sistemas, formas de contar — cultura y concepto que dan valor y potencian.
          Con un equipo agéntico de IA que prueba, se equivoca, arregla y verifica. Una y otra
          vez. Todo queda a la vista — demos, código y contratos verificados.
        </p>
        <div className="acciones">
          <a className="boton" href="#latiendo">
            mirá los proyectos ↓
          </a>
          <a className="link-mono" href="#bitacora">
            leé la bitácora →
          </a>
        </div>
        <div className="tagline-manual">se construye en voz alta</div>
      </div>
      <dl className="lectura hero-lectura">
        <div>
          <dt>Proyectos</dt>
          <dd>{proyectos.length}</dd>
        </div>
        <div>
          <dt>Última entrada</dt>
          <dd>
            {dia}/{mes}
          </dd>
        </div>
        <div className="lectura-final">
          <dt>En vivo</dt>
          <dd>{enVivo}</dd>
        </div>
      </dl>
    </header>
  );
}
