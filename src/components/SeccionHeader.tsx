// Cabecera de sección: rótulo mono y título, igual que en la página de auditoría.
type Props = {
  numero: string; // "01"
  nombre: string; // "manifiesto"
  titulo?: string; // título grande; si falta, la sección lo pone aparte
};

export default function SeccionHeader({ numero, nombre, titulo }: Props) {
  return (
    <div className="seccion-head">
      <div className="kicker">
        [ {numero} // {nombre} ]
      </div>
      {titulo && <h2 className="seccion-titulo">{titulo}</h2>}
    </div>
  );
}
