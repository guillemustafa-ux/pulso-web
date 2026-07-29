// Cabecera de sección: kicker mono ember con cursor, el ornamento de circuito
// (una traza con nodos por la que corre una luz ember) y el título Bricolage.
type Props = {
  numero: string; // "01"
  nombre: string; // "manifiesto"
  titulo?: string; // título grande; si falta, la sección lo pone aparte
};

const TRAZA = 'M0 12 L52 12 L66 4 L118 4 L132 12 L186 12 L196 19 L226 19';

export default function SeccionHeader({ numero, nombre, titulo }: Props) {
  return (
    <div className="seccion-head">
      <div className="kicker">
        [ {numero} // {nombre} ] <span className="kicker-cursor">▌</span>
      </div>
      <svg className="circuito" viewBox="0 0 240 24" aria-hidden="true">
        <path
          d={TRAZA}
          fill="none"
          stroke="#3A3022"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          className="circuito-luz"
          d={TRAZA}
          fill="none"
          stroke="#FF5B35"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray="16 404"
          strokeDashoffset="420"
        />
        <circle cx="52" cy="12" r="2" fill="#FF5B35" opacity="0.8" />
        <circle cx="132" cy="12" r="2" fill="#A8998A" opacity="0.6" />
        <rect x="223" y="16" width="6" height="6" fill="none" stroke="#FF5B35" strokeWidth="1.2" opacity="0.8" />
      </svg>
      {titulo && <h2 className="seccion-titulo">{titulo}</h2>}
    </div>
  );
}
