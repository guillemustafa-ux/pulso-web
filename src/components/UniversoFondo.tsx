import { useEffect, useMemo, useRef } from 'react';
import { LATIDO_PATH, LATIDO_DASH } from './Latido';
import { useReducedMotion } from '../lib/useReducedMotion';

// El universo de fondo del taller nocturno: grilla milimetrada, la luz cálida
// que respira, el grano del carbón, un campo de motas/estrellas que viajan y
// titilan, dos brasas fugaces y los "latidos perdidos" que se dibujan solos.
type Mota = {
  left: string;
  top: string;
  size: string;
  color: string;
  glow: string;
  style: React.CSSProperties;
};

const COLORES_MOTA = ['#F3ECDD', '#FFE9A8', '#F2B705'];

export default function UniversoFondo() {
  const rm = useReducedMotion();
  const perdidosRef = useRef<HTMLDivElement>(null);

  const motas = useMemo<Mota[]>(
    () =>
      Array.from({ length: 14 }, (_, i) => {
        const brasa = i < 7;
        const color = COLORES_MOTA[i % 3];
        const o = brasa ? (0.35 + Math.random() * 0.3).toFixed(2) : '0.22';
        const blur = Math.random() < 0.45 ? (0.4 + Math.random() * 0.9).toFixed(1) : '0';
        return {
          left: `${(Math.random() * 100).toFixed(1)}%`,
          top: `${(Math.random() * 100).toFixed(1)}%`,
          size: brasa
            ? `${(1.2 + Math.random() * 1.6).toFixed(1)}px`
            : `${(0.8 + Math.random()).toFixed(1)}px`,
          color,
          glow: brasa ? `0 0 4px ${color}` : 'none',
          style: {
            ['--o' as string]: o,
            ['--tx' as string]: `${(Math.random() * 80 - 40).toFixed(0)}vw`,
            ['--ty' as string]: `${((Math.random() < 0.7 ? -1 : 1) * (50 + Math.random() * 70)).toFixed(0)}vh`,
            filter: blur === '0' ? undefined : `blur(${blur}px)`,
            animation: brasa
              ? `motadrift ${(12 + Math.random() * 16).toFixed(0)}s linear ${(-Math.random() * 28).toFixed(0)}s infinite, motaflicker ${(4 + Math.random() * 6).toFixed(1)}s steps(1) ${(-Math.random() * 9).toFixed(1)}s infinite`
              : `twinkle ${(3 + Math.random() * 5).toFixed(1)}s ease-in-out ${(-Math.random() * 8).toFixed(1)}s infinite`,
          },
        };
      }),
    [],
  );

  // Latidos perdidos: cada ~22s un mini-ECG se dibuja en un lugar al azar y se apaga.
  useEffect(() => {
    if (rm) return;
    const intervalo = setInterval(() => {
      const cont = perdidosRef.current;
      if (!cont || document.hidden) return;
      const w = document.createElement('div');
      w.className = 'latido-perdido';
      w.style.left = `${(5 + Math.random() * 75).toFixed(1)}vw`;
      w.style.top = `${(12 + Math.random() * 70).toFixed(1)}vh`;
      w.innerHTML = `<svg viewBox="0 0 150 50" style="width:100%;overflow:visible"><path d="${LATIDO_PATH}" fill="none" stroke="#FF5B35" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="${LATIDO_DASH}" stroke-dashoffset="${LATIDO_DASH}"></path></svg>`;
      cont.appendChild(w);
      setTimeout(() => {
        w.style.opacity = '0';
      }, 50);
      setTimeout(() => w.remove(), 4500);
    }, 22000);
    return () => clearInterval(intervalo);
  }, [rm]);

  return (
    <>
      <div className="uni-capa uni-grilla" aria-hidden="true" />
      <div className="uni-capa uni-luz" aria-hidden="true" />
      <div className="uni-capa uni-grano" aria-hidden="true" />
      <div className="uni-capa uni-motas" aria-hidden="true">
        {motas.map((m, i) => (
          <span
            key={i}
            className="uni-mota"
            style={{
              left: m.left,
              top: m.top,
              width: m.size,
              height: m.size,
              background: m.color,
              boxShadow: m.glow,
              ...m.style,
            }}
          />
        ))}
        <span className="uni-fugaz uni-fugaz-ember" />
        <span className="uni-fugaz uni-fugaz-mostaza" />
      </div>
      <div className="uni-capa" ref={perdidosRef} aria-hidden="true" />
    </>
  );
}
