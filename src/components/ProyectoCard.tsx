import { useRef, useState } from 'react';
import type { Proyecto } from '../content/proyectos';
import Lightbox from './Lightbox';
import { useReducedMotion } from '../lib/useReducedMotion';

// Anatomía v3: imagen revelada en "tinta del taller" (la original a color solo
// en el lightbox), kicker + estado, título, badge/lockup, chips, link honesto.
const ESTADOS: Record<
  Proyecto['estado'],
  { texto: string; clase: string; dot: boolean }
> = {
  live: { texto: 'live', clase: 'estado-live', dot: true },
  'en construcción': { texto: 'en obra', clase: 'estado-obra', dot: true },
  privado: { texto: 'privado', clase: 'estado-privado', dot: false },
  código: { texto: '</> código', clase: 'estado-codigo', dot: false },
};

export default function ProyectoCard({ proyecto }: { proyecto: Proyecto }) {
  const [lightbox, setLightbox] = useState(false);
  const cardRef = useRef<HTMLElement>(null);
  const rm = useReducedMotion();
  const estado = ESTADOS[proyecto.estado];

  const clases = [
    'proyecto-card',
    'reveal',
    proyecto.estado === 'en construcción' ? 'en-obra' : '',
    proyecto.estado === 'privado' ? 'apagada' : '',
  ]
    .filter(Boolean)
    .join(' ');

  // Tilt 3D: la tarjeta se inclina siguiendo el cursor (solo puntero fino).
  const onPointerMove = (e: React.PointerEvent) => {
    if (rm || e.pointerType !== 'mouse') return;
    const card = cardRef.current;
    if (!card) return;
    const r = card.getBoundingClientRect();
    const rx = ((e.clientY - r.top) / r.height - 0.5) * -6;
    const ry = ((e.clientX - r.left) / r.width - 0.5) * 6;
    card.style.transform = `perspective(700px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-2px)`;
  };

  const onPointerLeave = () => {
    if (cardRef.current) cardRef.current.style.transform = '';
  };

  return (
    <article
      ref={cardRef}
      className={clases}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      {proyecto.imagen && (
        <button
          type="button"
          className="card-img"
          onClick={() => setLightbox(true)}
          aria-label={`ver ${proyecto.nombre} en color`}
        >
          <div
            className="card-img-tinta"
            role="img"
            aria-label={proyecto.nombre}
            style={{ backgroundImage: `url('${proyecto.imagen}')` }}
          />
        </button>
      )}

      <div className="card-cab">
        <span className="card-kicker">{proyecto.kicker}</span>
        <span className={`estado ${estado.clase}`}>
          {estado.dot && <span className="estado-dot" aria-hidden="true" />}
          {estado.texto}
        </span>
      </div>

      <div className="card-cuerpo">
        <h3 className="card-titulo">{proyecto.nombre}</h3>

        {proyecto.nacioEnPulso && <span className="badge-nacio">nació en pulso</span>}

        {proyecto.esPulsoDeX && <span className="lockup">PULSO · de {proyecto.esPulsoDeX}</span>}

        <p className="descripcion">{proyecto.descripcion}</p>
      </div>

      {proyecto.detalles && (
        <div className="chips">
          {proyecto.detalles.map((d) => (
            <span key={d} className="chip">
              {d}
            </span>
          ))}
        </div>
      )}

      {proyecto.url && (
        <a className="card-link" href={proyecto.url} target="_blank" rel="noopener noreferrer">
          {proyecto.url.includes('github.com') ? 'ver el código →' : 'probar en vivo →'}
        </a>
      )}

      {proyecto.footNote && <span className="card-foot">{proyecto.footNote}</span>}

      {lightbox && proyecto.imagen && (
        <Lightbox
          src={proyecto.imagen}
          alt={`${proyecto.nombre} — captura original`}
          onCerrar={() => setLightbox(false)}
        />
      )}
    </article>
  );
}
