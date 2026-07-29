import { proyectos } from '../content/proyectos';
import ProyectoCard from './ProyectoCard';
import SeccionHeader from './SeccionHeader';

export default function Proyectos() {
  return (
    <section id="latiendo" className="reveal">
      <SeccionHeader numero="02" nombre="lo que está latiendo" titulo="Proyectos" />
      <div className="proyectos-grid">
        {proyectos.map((p) => (
          <ProyectoCard key={p.id} proyecto={p} />
        ))}
      </div>
    </section>
  );
}
