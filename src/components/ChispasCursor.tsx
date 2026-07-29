import { useEffect, useRef } from 'react';
import { useReducedMotion } from '../lib/useReducedMotion';

// El estilete de luz: al transitar, el cursor suelta chispas de amolar que
// caen y se apagan. DOM imperativo (sin re-renders), cap de nodos vivos.
// El wordmark dispara una ráfaga vía el evento `pulso:chispas`.
const UMBRAL = 15;
const CAP_NODOS = 50;
const COLORES_RAFAGA = ['#FF5B35', '#FF8A5C', '#F2B705'];

function crearChispa(x: number, y: number, color: string, alto: number, dur: number) {
  const s = document.createElement('span');
  s.style.cssText =
    `position:fixed;left:${x}px;top:${y}px;width:2px;height:${alto}px;` +
    `border-radius:2px;background:linear-gradient(180deg,${color},transparent);` +
    `box-shadow:0 0 5px ${color};opacity:.9;pointer-events:none;` +
    `rotate:${(Math.random() * 44 - 22).toFixed(0)}deg;` +
    `animation:lightfade ${dur}s ease-out forwards`;
  return s;
}

export default function ChispasCursor() {
  const contRef = useRef<HTMLDivElement>(null);
  const rm = useReducedMotion();

  useEffect(() => {
    if (rm || !window.matchMedia('(pointer: fine)').matches) return;
    const cont = contRef.current;
    if (!cont) return;

    const agregar = (s: HTMLSpanElement, vida: number) => {
      cont.appendChild(s);
      setTimeout(() => s.remove(), vida);
      if (cont.childElementCount > CAP_NODOS) cont.firstChild?.remove();
    };

    let ultimo = { x: -99, y: -99 };
    const onMove = (e: PointerEvent) => {
      const dx = e.clientX - ultimo.x;
      const dy = e.clientY - ultimo.y;
      if (dx * dx + dy * dy < UMBRAL * UMBRAL) return;
      ultimo = { x: e.clientX, y: e.clientY };
      agregar(
        crearChispa(e.clientX, e.clientY, '#FF5B35', 8 + Math.random() * 8, 0.8),
        850,
      );
    };

    const onRafaga = (e: Event) => {
      const rect = (e as CustomEvent<DOMRect>).detail;
      if (!rect) return;
      for (let k = 0; k < 14; k++) {
        const chispa = crearChispa(
          rect.left + Math.random() * rect.width,
          rect.top + rect.height * 0.4,
          COLORES_RAFAGA[k % 3],
          8 + Math.random() * 10,
          0.6 + Math.random() * 0.5,
        );
        chispa.style.rotate = `${(Math.random() * 70 - 35).toFixed(0)}deg`;
        agregar(chispa, 1200);
      }
    };

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pulso:chispas', onRafaga);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pulso:chispas', onRafaga);
    };
  }, [rm]);

  return (
    <div
      ref={contRef}
      aria-hidden="true"
      style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 9000 }}
    />
  );
}
