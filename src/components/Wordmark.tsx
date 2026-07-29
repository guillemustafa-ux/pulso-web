import Latido from './Latido';

// El wordmark 3D: "pulso" extruido en tonos brasa, con el latido clavado
// sobre las letras "ul" (regla dura: left 24.5% / top 24% / width 55%).
export default function Wordmark() {
  return (
    <>
      <div className="wordmark-texto">pulso</div>
      <Latido className="pulse-overlay" conRayito />
    </>
  );
}
