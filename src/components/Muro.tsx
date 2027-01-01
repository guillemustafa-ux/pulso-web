import { useEffect, useRef, useState, type FormEvent, type PointerEvent } from 'react';
import SeccionHeader from './SeccionHeader';
import { trazar } from '../lib/pulso';
import { useReducedMotion } from '../lib/useReducedMotion';

// El muro: la pared donde cada visitante deja su huella. Cada mensaje dibuja su propia
// línea (lib/pulso.ts): la última va en grande y las anteriores, en placas. Es el espacio
// de ellos, separado de la voz del canal. La huella nueva la ve al instante quien la
// escribió; el resto, cuando Guille le da el visto bueno en Telegram (Worker
// `agente-consultas`, `/postcards`; en el código sigue llamándose «postal»).
type Postal = { id: number; name: string; createdAt: string; message: string };

const API: string = import.meta.env.VITE_ASSISTANT_API ?? 'https://agente-consultas.guille-mustafa.workers.dev';

const ERRORES: Record<string, string> = {
  no_links: 'La pared no acepta enlaces. Sacalo y probá de nuevo.',
  rate_limited: 'Esperá un minuto y probá de nuevo.',
  wall_full_today: 'Hoy ya no entran más huellas. Mañana hay lugar.',
};
const NO_SALIO = 'No se pudo dejar la huella. Tu texto sigue acá: probá de nuevo.';

const LETRAS = 180;
const TANDA = 6; // huellas anteriores que se muestran por vez
const RITMO = 70; // ms por letra cuando la línea se lee sola

const fecha = (iso: string) =>
  new Date(iso).toLocaleDateString('es-AR', { day: '2-digit', month: '2-digit', year: '2-digit' });

function Linea({ texto, minimo, className }: { texto: string; minimo: number; className: string }) {
  const { d, ancho } = trazar(texto, 3, minimo);
  return (
    <svg className={className} viewBox={`0 0 ${ancho} 100`} preserveAspectRatio="none" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

// La última huella, en grande. Un punto recorre la línea y marca en el mensaje la letra
// que está leyendo; con el mouse o el dedo se recorre a mano.
function Ultima({ postal }: { postal: Postal }) {
  const { d, ancho, pos } = trazar(postal.message, 5);
  const caja = useRef<HTMLElement>(null);
  const punto = useRef<HTMLSpanElement>(null);
  const letras = useRef<HTMLSpanElement>(null);
  const cuadro = useRef(0);
  const marcada = useRef<Element | null>(null);
  const rm = useReducedMotion();

  const soltar = () => {
    cancelAnimationFrame(cuadro.current);
    marcada.current?.classList.remove('leida');
    marcada.current = null;
    if (punto.current) punto.current.hidden = true;
  };

  const marcar = (k: number) => {
    const p = pos[Math.max(0, Math.min(pos.length - 1, k))];
    if (!p || !punto.current) return;
    punto.current.hidden = false;
    punto.current.style.left = `${(p.x / ancho) * 100}%`;
    punto.current.style.top = `${p.y}%`;
    const letra = letras.current?.children[p.letra] ?? null;
    if (letra === marcada.current) return;
    marcada.current?.classList.remove('leida');
    letra?.classList.add('leida');
    marcada.current = letra;
  };

  const leer = () => {
    soltar();
    let inicio = 0;
    const paso = (t: number) => {
      inicio ||= t;
      const k = Math.floor((t - inicio) / RITMO);
      if (k >= pos.length) return soltar();
      marcar(k);
      cuadro.current = requestAnimationFrame(paso);
    };
    cuadro.current = requestAnimationFrame(paso);
  };

  const aMano = (e: PointerEvent<HTMLDivElement>) => {
    cancelAnimationFrame(cuadro.current);
    const r = e.currentTarget.getBoundingClientRect();
    marcar(Math.round(((e.clientX - r.left) / r.width) * ancho - 5.5));
  };

  // Se lee sola una vez, cuando aparece en pantalla.
  useEffect(() => {
    if (rm || !caja.current) return;
    const ojo = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        ojo.disconnect();
        leer();
      },
      { threshold: 0.4 },
    );
    ojo.observe(caja.current);
    return () => {
      ojo.disconnect();
      cancelAnimationFrame(cuadro.current);
    };
    // El padre remonta el componente (key) cuando cambia la huella.
    // oxlint-disable-next-line react-hooks/exhaustive-deps
  }, [rm]);

  return (
    <article className="muro-ultima" ref={caja} aria-label="La última huella">
      <div className="muro-onda" onPointerMove={aMano} onPointerLeave={soltar} aria-hidden="true">
        <svg viewBox={`0 0 ${ancho} 100`} preserveAspectRatio="none">
          <path d={d} />
        </svg>
        <span className="muro-punto" ref={punto} hidden />
      </div>
      <div className="muro-ultima-texto">
        <p className="muro-mensaje">
          <span className="muro-sr">{postal.message}</span>
          <span ref={letras} aria-hidden="true">
            {[...postal.message].map((c, i) => (
              <i key={i}>{c}</i>
            ))}
          </span>
        </p>
        <div>
          <p className="muro-autor">{postal.name}</p>
          <p className="muro-dia">{fecha(postal.createdAt)}</p>
          <button type="button" onClick={leer}>
            Volver a leerla
          </button>
        </div>
        <p className="muro-regla">
          Las vocales suben, las consonantes bajan y cada espacio vuelve a cero. Otro mensaje, otra línea.
        </p>
      </div>
    </article>
  );
}

export default function Muro() {
  const [postales, setPostales] = useState<Postal[]>([]);
  const [mensaje, setMensaje] = useState('');
  const [nombre, setNombre] = useState('');
  const [estado, setEstado] = useState<'lista' | 'enviando' | 'dejada'>('lista');
  const [error, setError] = useState('');
  const [aLaVista, setALaVista] = useState(TANDA);

  useEffect(() => {
    fetch(`${API}/postcards`)
      .then((r) => r.json())
      .then((d) => setPostales(d.postcards ?? []))
      .catch(() => {});
  }, []);

  const dejar = async (e: FormEvent) => {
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
      setMensaje('');
      setEstado('dejada');
    } catch {
      setError(NO_SALIO);
      setEstado('lista');
    }
  };

  const [ultima, ...anteriores] = postales;
  const quedan = LETRAS - mensaje.length;

  return (
    <section id="muro" className="muro">
      <div className="muro-arriba">
        <div className="muro-texto">
          <SeccionHeader numero="04" nombre="el muro" titulo="Esta pared es tuya" />
          <p>
            Dejá tu huella: qué te trajo, qué opinás, en qué la pifiaste y qué aprendiste. Lo que escribís dibuja tu
            propio pulso y queda acá, con tu nombre.
          </p>
        </div>
        <form className="huella-form" onSubmit={dejar}>
          <Linea className="huella-viva" texto={mensaje} minimo={72} />
          <div className="huella-campos">
            <label htmlFor="huella-mensaje">Tu mensaje</label>
            <textarea
              id="huella-mensaje"
              rows={3}
              maxLength={LETRAS}
              required
              value={mensaje}
              onChange={(e) => {
                setMensaje(e.target.value);
                setError('');
                if (estado === 'dejada') setEstado('lista');
              }}
            />
            <div className="huella-pie">
              <div>
                <label htmlFor="huella-nombre">Tu nombre</label>
                <input
                  id="huella-nombre"
                  type="text"
                  maxLength={30}
                  required
                  autoComplete="given-name"
                  value={nombre}
                  onChange={(e) => setNombre(e.target.value)}
                />
              </div>
              <button type="submit" disabled={estado === 'enviando'}>
                {estado === 'enviando' ? 'Enviando…' : 'Dejar mi huella'}
              </button>
            </div>
            <p className="huella-nota" role="status">
              {error ||
                (estado === 'dejada'
                  ? 'Ya está en tu pared. Los demás la ven cuando yo le dé el visto bueno.'
                  : `La lee cualquiera que pase. ${quedan === 1 ? 'Queda 1 letra' : `Quedan ${quedan} letras`}.`)}
            </p>
          </div>
        </form>
      </div>

      {ultima && <Ultima key={ultima.id} postal={ultima} />}

      {anteriores.length > 0 && (
        <ul className="huellas">
          {anteriores.slice(0, aLaVista).map((p) => (
            <li key={p.id}>
              <Linea className="huella-linea" texto={p.message} minimo={60} />
              <p>{p.message}</p>
              <p className="huella-quien">
                <span>{p.name}</span>
                <span>{fecha(p.createdAt)}</span>
              </p>
            </li>
          ))}
        </ul>
      )}
      {anteriores.length > aLaVista && (
        <button type="button" className="boton muro-mas" onClick={() => setALaVista(aLaVista + TANDA)}>
          Ver más huellas
        </button>
      )}
    </section>
  );
}
