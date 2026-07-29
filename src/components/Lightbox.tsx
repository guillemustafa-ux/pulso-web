import { useEffect, useRef } from 'react';

// La original, con sus propios colores — en la página todo se muestra en
// "tinta del taller"; el color verdadero aparece solo acá, al click.
type Props = {
  src: string;
  alt: string;
  onCerrar: () => void;
};

export default function Lightbox({ src, alt, onCerrar }: Props) {
  const cerrarRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    cerrarRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCerrar();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onCerrar]);

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-label={alt}
      onClick={(e) => e.target === e.currentTarget && onCerrar()}
    >
      <div className="lightbox-caja">
        <div className="lightbox-img">
          <img src={src} alt={alt} />
        </div>
        <div className="lightbox-pie">
          <span>la original, con sus propios colores — en la página se muestra en tinta del taller</span>
          <button ref={cerrarRef} className="boton-ember" onClick={onCerrar}>
            cerrar ✕
          </button>
        </div>
      </div>
    </div>
  );
}
