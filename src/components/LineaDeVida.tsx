import { useEffect, useRef } from 'react';
import { useReducedMotion } from '../lib/useReducedMotion';

// La línea de vida: rail fijo a la derecha que se llena de ember con el
// scroll. Seis nodos = el recorrido del taller; el activo late. Reemplaza
// al guía (v3). Oculta en pantallas angostas (CSS).
const NODOS = [
  { label: 'el latido', id: '' },
  { label: 'manifiesto', id: 'manifiesto' },
  { label: 'lo que está latiendo', id: 'latiendo' },
  { label: 'bitácora', id: 'bitacora' },
  { label: 'muro de huellas', id: 'muro' },
  { label: 'se completa el ciclo', id: '__fin' },
];

const IDS_SECCION = ['manifiesto', 'latiendo', 'bitacora', 'muro'];

export default function LineaDeVida() {
  const railRef = useRef<HTMLElement>(null);
  const rm = useReducedMotion();

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const d = document.documentElement;
        const p =
          d.scrollHeight > d.clientHeight
            ? (d.scrollTop / (d.scrollHeight - d.clientHeight)) * 100
            : 0;
        const fill = rail.querySelector<HTMLElement>('.lv-fill');
        if (fill) fill.style.height = `${p.toFixed(2)}%`;

        const mitad = window.scrollY + window.innerHeight * 0.45;
        let activo = 0;
        IDS_SECCION.forEach((id, k) => {
          const el = document.getElementById(id);
          if (el && el.offsetTop < mitad) activo = k + 1;
        });
        if (p > 97) activo = 5;

        rail.querySelectorAll<HTMLElement>('.lv-nodo').forEach((btn, k) => {
          btn.classList.toggle('pasado', k <= activo);
          btn.classList.toggle('activo', k === activo);
        });
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    const inicial = setTimeout(onScroll, 400);
    return () => {
      window.removeEventListener('scroll', onScroll);
      clearTimeout(inicial);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  // scrollTo, no scrollIntoView: el smooth global no pisa el destino con offset
  const ir = (id: string) => {
    let top = 0;
    if (id === '__fin') {
      top = document.documentElement.scrollHeight;
    } else if (id) {
      const el = document.getElementById(id);
      if (el) top = el.getBoundingClientRect().top + window.scrollY - 80;
    }
    window.scrollTo({ top, behavior: rm ? 'auto' : 'smooth' });
  };

  return (
    <nav className="linea-vida" aria-label="Recorrido del taller" ref={railRef}>
      <div className="lv-linea" aria-hidden="true" />
      <div className="lv-fill" aria-hidden="true" />
      {NODOS.map((n) => (
        <button key={n.label} className="lv-nodo" onClick={() => ir(n.id)} aria-label={n.label}>
          <span className="lv-dot" aria-hidden="true" />
          <span className="lv-label">{n.label}</span>
        </button>
      ))}
    </nav>
  );
}
