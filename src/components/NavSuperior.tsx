// Nav fija del taller: anclas mono + el badge #buildinpublic con su latido.
export default function NavSuperior() {
  return (
    <nav className="nav-superior" aria-label="Secciones">
      <div className="nav-links">
        <a href="#manifiesto">manifiesto</a>
        <a href="#latiendo">proyectos</a>
        <a href="#bitacora">bitácora</a>
        <a href="#muro">muro</a>
      </div>
      <div className="nav-badge">
        <span className="nav-badge-dot" aria-hidden="true" />
        #buildinpublic
      </div>
    </nav>
  );
}
