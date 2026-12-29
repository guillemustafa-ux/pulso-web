import { destacado } from '../content/destacado';

export default function Destacado() {
  return (
    <section className="destacado" aria-labelledby="destacado-titulo">
      <div className="destacado-texto">
        <div className="kicker">[ destacado // {destacado.kicker} ]</div>
        <h2 id="destacado-titulo" className="seccion-titulo">
          {destacado.titulo}
        </h2>
        <p>{destacado.descripcion}</p>
        <a className="boton" href={destacado.url}>
          {destacado.accion}
        </a>
      </div>
      <figure className="destacado-figura">
        <img className="destacado-img" src={destacado.imagen} alt="" width={440} height={244} />
        <figcaption>{destacado.pie}</figcaption>
      </figure>
    </section>
  );
}
