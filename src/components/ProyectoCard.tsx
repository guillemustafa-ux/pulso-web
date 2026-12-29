import { useState } from 'react';
import type { Proyecto } from '../content/proyectos';
import Lightbox from './Lightbox';

// Imagen en "tinta del taller" (a color al pasar el mouse y en el lightbox), kicker + estado, título, badge/lockup, chips, link honesto.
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
  const estado = ESTADOS[proyecto.estado];

  const clases = [
    'proyecto-card',
    proyecto.estado === 'en construcción' ? 'en-obra' : '',
    proyecto.estado === 'privado' ? 'apagada' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <article className={clases}>
      {proyecto.imagen && (
        <button
          type="button"
          className="card-img"
          onClick={() => setLightbox(true)}
          aria-label={`ver ${proyecto.nombre} en color`}
        >
          <img src={proyecto.imagen} alt="" loading="lazy" />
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
          {proyecto.accion ?? (proyecto.url.includes('github.com') ? 'ver el código →' : 'probar en vivo →')}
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
