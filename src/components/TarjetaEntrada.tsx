import { useState } from 'react';
import type { Entrada } from '../lib/bitacora';
import Lightbox from './Lightbox';

// Entrada de bitácora v3: chip de tipo, título Bricolage y — según el tipo —
// captura en "tinta del taller" (la original a color en el lightbox) o
// terminal con anotación manuscrita.
const TIPO_CLASE: Record<Entrada['tipo'], string> = {
  hito: 'tipo-hito',
  proceso: 'tipo-proceso',
  resultado: 'tipo-resultado',
};

function fechaCorta(fecha: string): string {
  const [, mes, dia] = fecha.split('-');
  return `${dia}/${mes}`;
}

export default function TarjetaEntrada({ entrada }: { entrada: Entrada }) {
  const [lightbox, setLightbox] = useState(false);
  const [primero, ...resto] = entrada.cuerpo;

  return (
    <article className="entrada reveal">
      <div className="entrada-meta">
        <span className={`tipo-chip ${TIPO_CLASE[entrada.tipo]}`}>{entrada.tipo}</span>
        <span>
          {fechaCorta(entrada.fecha)} · {entrada.proyecto}
        </span>
      </div>
      <h3 className="entrada-titulo">{entrada.titulo}</h3>

      {primero && <p>{primero}</p>}

      {entrada.tipo === 'resultado' && entrada.imagen && (
        <div className="ventana">
          <div className="ventana-dots" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <button
            type="button"
            className="ventana-cuerpo"
            onClick={() => setLightbox(true)}
            aria-label="ver la captura original en color"
          >
            <div className="ventana-tinta">
              <img src={entrada.imagen} alt={entrada.titulo} loading="lazy" />
            </div>
            <span className="ver-original">ver original ↗</span>
          </button>
        </div>
      )}

      {entrada.tipo === 'proceso' && entrada.terminal && (
        <div className="entrada-media">
          <pre className="term">{entrada.terminal}</pre>
          {entrada.anotacion && <span className="anotacion-caveat">{entrada.anotacion}</span>}
        </div>
      )}

      {resto.map((p, i) => (
        <p key={i}>{p}</p>
      ))}

      {lightbox && entrada.imagen && (
        <Lightbox
          src={entrada.imagen}
          alt={`${entrada.titulo} — captura original`}
          onCerrar={() => setLightbox(false)}
        />
      )}
    </article>
  );
}
