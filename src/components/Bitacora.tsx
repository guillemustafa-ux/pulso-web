import { entradas } from '../lib/bitacora';
import TarjetaEntrada from './TarjetaEntrada';
import SeccionHeader from './SeccionHeader';

export default function Bitacora() {
  return (
    <section id="bitacora" className="reveal">
      <SeccionHeader numero="03" nombre="bitácora" titulo="Lo que fue pasando" />
      <div className="bitacora-lista">
        {entradas.map((e) => (
          <TarjetaEntrada key={`${e.fecha}-${e.titulo}`} entrada={e} />
        ))}
      </div>
    </section>
  );
}
