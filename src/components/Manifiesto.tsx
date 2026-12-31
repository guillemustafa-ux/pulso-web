import SeccionHeader from './SeccionHeader';

// Manifiesto — texto literal de pulso-marca/VOZ.md §1 (v2.1 del 17/07, con el cambio a pulso cripto del 31/12), cero reescritura
export default function Manifiesto() {
  return (
    <section id="manifiesto" className="manifiesto">
      <SeccionHeader numero="01" nombre="manifiesto" />
      <p className="manifiesto-lead">
        Pulso: un taller con la puerta abierta. Comparto mis proyectos como están en este
        momento — mientras se rompen, mientras los arreglo, mientras arrancan por primera vez.
      </p>
      <div className="manifiesto-cuerpo">
        <p>
          Acá vas a ver todo lo que ando construyendo: un mercado cripto que todavía no mueve plata
          real, un bot que manda alertas a las seis de la mañana, un sistema pensado para servirle
          a otra persona antes que a mi propio ego. Te lo cuento como se lo contaría a un amigo.
        </p>
        <p>
          Trabajo con un equipo agéntico de IA completo. Lo digo sin vueltas, lo reivindico y lo
          muestro sin problemas: es como laburo hoy en día.
        </p>
        <p>Cuento lo que pasa tal cual: si el deploy falla, y cuando vuelve a andar.</p>
        <p>
          Esto es Pulso: una pasión creativa, un deseo canalizado, el latir presente de lo que se
          va construyendo. Ahora sí — con tu devo, tu comentario, tu opinión, tu huella. Ahí es
          donde se completa el ciclo.
        </p>
      </div>
      <div className="meta-mono">día uno 14/07 · manifiesto v2.1 17/07 · pulso</div>
    </section>
  );
}
