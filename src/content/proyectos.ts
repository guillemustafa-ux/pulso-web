export type Proyecto = {
  id: string;
  nombre: string;
  descripcion: string;
  estado: 'live' | 'en construcción' | 'privado' | 'código';
  url?: string;
  nacioEnPulso?: boolean; // true SOLO Exchange → pill "nació en pulso" + filete turquesa
  esPulsoDeX?: string; // nombre de la persona → lockup "PULSO · de X" (mini-app sin marca propia)
  detalles?: string[]; // chips de detalle — solo trabajos terminados (prisma más detallado)
  retazo?: 'mostaza' | 'verde'; // color de la muestra de tela — solo trabajos en proceso
  tinte?: 'ocre'; // tinte de tela para terminados — reparte la paleta sin volverlos retazo
};

export const proyectos: Proyecto[] = [
  {
    id: 'pulso-exchange',
    nombre: 'pulso exchange',
    descripcion:
      'Armé un exchange cripto de demostración, sin plata real: mercado en vivo, trading, staking on-chain y bots, todo sobre Sepolia testnet. Vos manejás tu seed, yo nunca te la pido. Los contratos están verificados en Etherscan. El paso a Google Play se está armando: el paquete ya está firmado y la ficha lista.',
    estado: 'live',
    url: 'https://pulso-exchange.vercel.app',
    nacioEnPulso: true,
    detalles: ['contratos verificados', 'web en vivo', 'paquete de play firmado'],
  },
  {
    id: 'pulso-de-sol',
    nombre: 'pulso de sol',
    descripcion:
      'Armé un sistema privado que labura todos los días para una clienta real: le acerca inteligencia de su mercado, solito. Es de ella y vive puertas adentro de su negocio.',
    estado: 'privado',
    esPulsoDeX: 'de Sol',
    retazo: 'verde',
  },
  {
    id: 'aa-smart-wallet',
    nombre: 'aa smart wallet',
    descripcion:
      'Armé una wallet con account abstraction (ERC-4337): ejecutás transacciones on-chain sin tener ETH para el gas — lo paga un paymaster. Contratos verificados en Sepolia, dApp funcionando en vivo.',
    estado: 'live',
    url: 'https://aa-smart-wallet.vercel.app',
    detalles: ['erc-4337', 'gasless', 'verificado en sepolia'],
    tinte: 'ocre',
  },
  {
    id: 'ulises-deco',
    nombre: 'ulises deco',
    descripcion:
      'Armé una tienda online de decoración argentina: catálogo, carrito, MercadoPago y pago con cripto. Está saliendo del horno.',
    estado: 'en construcción',
    retazo: 'mostaza',
  },
  {
    id: 'shieldedpay',
    nombre: 'shieldedpay',
    descripcion:
      'Armé un sistema de pagos privados en Ethereum, en dos capas: direcciones stealth que esconden quién recibe, y un privacy pool con pruebas zero-knowledge que corta el vínculo entre depósito y retiro sin dejar de poder probar que la plata es limpia. La prueba se genera en tu navegador — tu secreto nunca sale de tu máquina. Contratos verificados en Sepolia.',
    estado: 'live',
    url: 'https://shieldedpay.vercel.app',
    detalles: ['direcciones stealth', 'zero-knowledge', 'verificado en sepolia'],
  },
  {
    id: 'clean-handoff',
    nombre: 'clean handoff',
    descripcion:
      'Armé un agente de voz con IA que atiende llamadas y, si hace falta pasarlas a una persona, no te hace repetir la historia: lleva todo el contexto estructurado en el handoff. Hay una demo real que se prueba por el micrófono del navegador, sin necesitar ningún teléfono.',
    estado: 'live',
    url: 'https://clean-handoff.onrender.com/demo',
    detalles: ['vapi + node/ts', 'handoff estructurado', 'demo en vivo'],
  },
  {
    id: 'market-intelligence-agent',
    nombre: 'market intelligence agent',
    descripcion:
      'Armé un agente que junta inteligencia de mercado todos los días: cruza canales de Telegram, cripto, mercados tradicionales y datos de Argentina (dólar, macro, noticias), arma un reporte con un modelo de lenguaje y te lo manda por Telegram. Corre solo, con cron jobs en Cloudflare Workers y memoria propia en KV.',
    estado: 'live',
    url: 'https://github.com/guillemustafa-ux/crypto-musta-agent',
    detalles: ['cloudflare workers', 'memoria persistente (kv)', 'alertas por telegram'],
  },
  {
    id: 'lead-scoring-bot',
    nombre: 'lead scoring bot',
    descripcion:
      'Armé un bot de mensajería con IA sobre n8n que califica cada lead como caliente o frío, arma resúmenes de mercado y manda alertas — pensado para pymes del mercado LATAM. Los workflows quedaron listos para reimportar.',
    estado: 'código',
    url: 'https://github.com/guillemustafa-ux/n8n-ia-demo',
    detalles: ['n8n', 'scoring hot/cold', 'alertas telegram'],
  },
];
