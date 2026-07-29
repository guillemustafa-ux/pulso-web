import MailCTA from './MailCTA';

export default function Footer() {
  return (
    <footer className="cierre">
      <div className="cierre-caja reveal">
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
        <div className="meta-mono cierre-firma">pulso · se construye en voz alta · 2026</div>
      </div>
    </footer>
  );
}
