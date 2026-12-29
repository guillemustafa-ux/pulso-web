import Hero from './components/Hero';
import Destacado from './components/Destacado';
import Manifiesto from './components/Manifiesto';
import Proyectos from './components/Proyectos';
import Bitacora from './components/Bitacora';
import Muro from './components/Muro';
import Footer from './components/Footer';
import UniversoFondo from './components/UniversoFondo';
import NavSuperior from './components/NavSuperior';
import LineaDeVida from './components/LineaDeVida';
import ChispasCursor from './components/ChispasCursor';
import LienzoModal from './components/LienzoModal';
import { PincelProvider } from './lib/pincel';

export default function App() {
  return (
    <PincelProvider>
      <UniversoFondo />
      <NavSuperior />
      <LineaDeVida />
      <ChispasCursor />
      <LienzoModal />
      <div className="wrap">
        <Hero />
        <main>
          <Destacado />
          <Manifiesto />
          <Proyectos />
          <Bitacora />
          <Muro />
        </main>
      </div>
      <Footer />
    </PincelProvider>
  );
}
