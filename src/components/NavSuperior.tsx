// La misma barra de las páginas de oferta (base.css), con las secciones a la derecha.
export default function NavSuperior() {
  return (
    <nav className="barra" aria-label="Secciones">
      <a className="marca" href="/">
        <span className="punto-latido" aria-hidden="true" />
        pulso
      </a>
      <div className="nav-links">
        <a href="#manifiesto">manifiesto</a>
        <a href="#latiendo">proyectos</a>
        <a href="#bitacora">bitácora</a>
        <a href="#muro">el muro</a>
      </div>
    </nav>
  );
}
