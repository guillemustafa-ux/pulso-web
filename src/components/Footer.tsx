import MailCTA from './MailCTA';

export default function Footer() {
  return (
    <footer className="cierre">
      <div className="cierre-caja">
        <p>
          El día a día sale en Instagram — pasate, comentá, preguntá, meté mano.{' '}
          <a
            href="https://www.instagram.com/pulso.envozalta"
            target="_blank"
            rel="noopener noreferrer"
          >
            @pulso.envozalta
          </a>
        </p>
        <MailCTA />
        <p className="meta-mono">
          Esta página cuenta visitas, de qué sitio y país llegan y los clics en links. No usa cookies ni guarda quién sos.
        </p>
        <div className="meta-mono cierre-firma">pulso · se construye en voz alta · 2026</div>
      </div>
    </footer>
  );
}
