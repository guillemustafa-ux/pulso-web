import { useEffect, useState, type CSSProperties, type FormEvent } from 'react';
import SeccionHeader from './SeccionHeader';

// El muro: la pared donde cada visitante deja su huella: una carta colgada
// de una soga (en el código, «postal»; en lo que se lee, «huella»). Es el espacio de
// ellos, separado de la voz del canal. La postal nueva la ve al instante quien la
// escribió; el resto, cuando Guille le da el visto bueno en Telegram (Worker
// `agente-consultas`, `/postcards`). Cada soga cruza la pared de lado a lado;
// cuando se llena, la siguiente sale más abajo.
type Postal = { id: number; name: string; createdAt: string; message?: string; imagen?: string };

const API: string = import.meta.env.VITE_ASSISTANT_API ?? 'https://agente-consultas.guille-mustafa.workers.dev';

// El único dibujo que quedó en el muro anterior, de julio de 2026.
const PRIMERA: Postal = {
  id: 0,
  name: 'Del primer muro',
  createdAt: '2026-07-17T17:56:27Z',
  imagen: 'https://niv63j6jrrse76x5.public.blob.vercel-storage.com/huellas/2026-07-17/huella-NcOdfoTfd6YBxgzuc6bZUKYeJIdEki.png',
};

const ERRORES: Record<string, string> = {
  no_links: 'La pared no acepta enlaces. Sacalo y colgala de nuevo.',
  rate_limited: 'Esperá un minuto y volvé a colgarla.',
  wall_full_today: 'Hoy ya no entran más huellas. Mañana hay lugar.',
};
const NO_SALIO = 'No se pudo colgar. Tu texto sigue acá: probá de nuevo.';

const LETRAS = 180;
const COMBA = 26; // cuánto cae la soga en el centro, en px
const ANCHOS: [string, number][] = [
  ['(min-width: 1180px)', 4],
  ['(min-width: 860px)', 3],
  ['(min-width: 600px)', 2],
];

const porSoga = () => ANCHOS.find(([q]) => window.matchMedia(q).matches)?.[1] ?? 1;
const fecha = (iso: string) =>
  new Date(iso).toLocaleDateString('es-AR', { day: '2-digit', month: '2-digit', year: '2-digit' });

function Sello({ dia }: { dia: string }) {
  return (
    <span className="postal-sello">
      <img src="/eslabon-oscuro.svg" alt="" width={44} height={30} />
      <span>{dia}</span>
    </span>
  );
}

export default function Muro() {
  const [postales, setPostales] = useState<Postal[]>([PRIMERA]);
  const [columnas, setColumnas] = useState(porSoga);
  const [mensaje, setMensaje] = useState('');
  const [nombre, setNombre] = useState('');
  const [estado, setEstado] = useState<'lista' | 'enviando' | 'colgada'>('lista');
  const [error, setError] = useState('');
  const [nueva, setNueva] = useState(-1);
  const [aLaVista, setALaVista] = useState(3); // sogas

  useEffect(() => {
    fetch(`${API}/postcards`)
      .then((r) => r.json())
      .then((d) => setPostales([...(d.postcards ?? []), PRIMERA]))
      .catch(() => {});
    const medir = () => setColumnas(porSoga());
    window.addEventListener('resize', medir);
    return () => window.removeEventListener('resize', medir);
  }, []);

  const colgar = async (e: FormEvent) => {
    e.preventDefault();
    if (estado === 'enviando') return;
    setEstado('enviando');
    setError('');
    try {
      const r = await fetch(`${API}/postcards`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: mensaje.trim(), name: nombre.trim() }),
      });
      const d = await r.json();
      if (!r.ok) {
        setError(ERRORES[d.error?.code] ?? NO_SALIO);
        setEstado('lista');
        return;
      }
      setPostales((p) => [d.postcard, ...p]);
      setNueva(d.postcard.id);
      setMensaje('');
      setEstado('colgada');
    } catch {
      setError(NO_SALIO);
      setEstado('lista');
    }
  };

  const sogas: Postal[][] = [];
  for (let i = 0; i < postales.length; i += columnas) sogas.push(postales.slice(i, i + columnas));

  return (
    <section id="muro" className="muro">
      <div className="muro-arriba">
        <div className="muro-texto">
          <SeccionHeader numero="04" nombre="el muro" titulo="Esta pared es tuya" />
          <p>
            Dejá tu huella: qué te trajo, qué opinás, en qué la pifiaste y qué aprendiste. Queda colgada acá, con tu
            nombre.
          </p>
        </div>
        <form className="postal postal-blanca" onSubmit={colgar}>
          <Sello dia="hoy" />
          <label className="postal-rotulo" htmlFor="postal-mensaje">
            Tu mensaje
          </label>
          <textarea
            id="postal-mensaje"
            rows={4}
            maxLength={LETRAS}
            required
            value={mensaje}
            onChange={(e) => {
              setMensaje(e.target.value);
              setEstado('lista');
            }}
          />
          <div className="postal-pie">
            <label>
              <span className="postal-rotulo">Tu nombre</span>
              <input
                type="text"
                maxLength={30}
                required
                autoComplete="given-name"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
              />
            </label>
            <button type="submit" disabled={estado === 'enviando'}>
              {estado === 'enviando' ? 'Colgando…' : 'Dejar mi huella'}
            </button>
          </div>
          <p className="postal-nota" role="status">
            {error ||
              (estado === 'colgada'
                ? 'Ya está en tu soga. Los demás la ven cuando yo le dé el visto bueno.'
                : `La lee cualquiera que pase. Quedan ${LETRAS - mensaje.length} letras.`)}
          </p>
        </form>
      </div>

      <div className="sogas">
        {sogas.slice(0, aLaVista).map((fila, f) => (
          <div className="soga" key={f}>
            <svg viewBox={`0 0 100 ${COMBA + 8}`} preserveAspectRatio="none" aria-hidden="true">
              <path d={`M0 4Q50 ${4 + COMBA * 2} 100 4`} />
              <path className="hebra" d={`M0 4Q50 ${4 + COMBA * 2} 100 4`} />
            </svg>
            <ul style={{ '--columnas': columnas } as CSSProperties}>
              {fila.map((p, i) => {
                const t = (i + 0.5) / columnas;
                const giro = [-1.6, 1.1, -0.7, 1.8, -1.2][(f * columnas + i) % 5];
                return (
                  <li
                    key={p.id}
                    className={p.id === nueva ? 'recien' : undefined}
                    style={{ '--cae': `${4 * t * (1 - t) * COMBA}px`, '--giro': `${giro}deg` } as CSSProperties}
                  >
                    <article className="postal">
                      <span className="broche" aria-hidden="true" />
                      <Sello dia={fecha(p.createdAt)} />
                      {p.imagen ? (
                        <img className="postal-dibujo" src={p.imagen} alt="Dibujo de un visitante" loading="lazy" />
                      ) : (
                        <p className="postal-mensaje">{p.message}</p>
                      )}
                      <p className="postal-firma">{p.name}</p>
                    </article>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
      {sogas.length > aLaVista && (
        <button type="button" className="boton muro-mas" onClick={() => setALaVista(aLaVista + 3)}>
          Ver más huellas
        </button>
      )}
    </section>
  );
}
