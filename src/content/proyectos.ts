// Los proyectos del taller — la fuente de verdad de "lo que está latiendo".
// Descripciones literales del handoff v3 (dictamen del guardián vigente).
export type Proyecto = {
  id: string;
  nombre: string;
  descripcion: string;
  estado: 'live' | 'en construcción' | 'privado' | 'código';
  kicker: 'terminado' | 'encargo';
  imagen?: string; // /img/proyectos/proj-*.webp — se muestra con la "tinta del taller"
  url?: string;
  accion?: string; // texto del link; si falta: "ver el código →" en GitHub, "probar en vivo →" en el resto
  footNote?: string; // nota mono al pie ("vive puertas adentro — sin link")
  nacioEnPulso?: boolean; // true SOLO Exchange → badge "nació en pulso" + filete turquesa
  esPulsoDeX?: string; // nombre de la persona → lockup "PULSO · de X" (encargo sin marca propia)
  detalles?: string[]; // chips técnicos
};

export const proyectos: Proyecto[] = [
  {
    id: 'pulso-exchange',
    nombre: 'pulso exchange',
    descripcion:
      'Armé un exchange cripto de demostración, sin plata real: mercado en vivo, trading, staking on-chain y bots, todo sobre Sepolia testnet. Vos manejás tu seed, yo nunca te la pido. Los contratos están verificados en Etherscan. El paso a Google Play se está armando: el paquete ya está firmado y la ficha lista.',
    estado: 'live',
    kicker: 'terminado',
    imagen: '/img/proyectos/proj-exchange.webp',
    url: 'https://pulso-exchange.vercel.app',
    nacioEnPulso: true,
    detalles: ['contratos verificados', 'web en vivo', 'paquete de play firmado'],
  },
  {
    id: 'scripts-tradingview',
    nombre: 'scripts de tradingview',
    descripcion:
      'Publico indicadores y estrategias en Pine Script de código abierto. Varios ponen a prueba ideas de trading contra el azar, para ver si hay algo ahí o es suerte.',
    estado: 'live',
    kicker: 'terminado',
    imagen: '/img/proyectos/proj-tradingview.webp',
    url: 'https://www.tradingview.com/u/GuilleMustafa/',
    accion: 'ver en tradingview →',
    detalles: ['pine script', 'código abierto'],
  },
  {
    id: 'copiador-mt4-mt5',
    nombre: 'copiador mt4 / mt5',
    descripcion:
      'Armé un copiador de operaciones entre MetaTrader 4 y MetaTrader 5: busca entrar a mejor precio que la cuenta maestra, copia los agregados a mercado y cierra cuando ella cierra. Probado en los dos sentidos con cuentas demo, nunca con plata real.',
    estado: 'código',
    kicker: 'terminado',
    imagen: '/img/proyectos/proj-copier.webp',
    url: 'https://github.com/guillemustafa-ux/mt-trade-copier-proof',
    detalles: ['mql4 + mql5', 'probado en demo', '51 tests'],
  },
  {
    id: 'chequeo-supabase',
    nombre: 'chequeo de supabase',
    descripcion:
      'Armé un chequeo gratis y de solo lectura para saber si un cliente de tu app puede leer los datos de otro. Lo corrés vos en tu base: a mí no me llega nada.',
    estado: 'live',
    kicker: 'terminado',
    imagen: '/img/proyectos/proj-rls.webp',
    url: '/es/supabase-rls/',
    accion: 'ver el chequeo →',
    detalles: ['supabase', 'rls', 'solo lectura'],
  },
  {
    id: 'pulso-de-sol',
    nombre: 'pulso de sol',
    descripcion:
      'Un fabricante B2B de fragancias necesitaba inteligencia de mercado diaria. Armé un núcleo de memoria compartida (Cloudflare KV) que alimenta tres consumidores: brief diario por agente IA, alertas en tiempo real y dashboard semanal. Tres semanas vivo, pipeline de 17 empresas sin repetidos, infra a cero.',
    estado: 'privado',
    kicker: 'encargo',
    imagen: '/img/proyectos/proj-sol.webp',
    esPulsoDeX: 'Sol',
    footNote: 'vive puertas adentro — sin link',
    detalles: ['cloudflare kv', 'agentes ia', 'alertas'],
  },
  {
    id: 'aa-smart-wallet',
    nombre: 'aa smart wallet',
    descripcion:
      'Armé una wallet con account abstraction (ERC-4337): ejecutás transacciones on-chain sin tener ETH para el gas — lo paga un paymaster. Contratos verificados en Sepolia, dApp funcionando en vivo.',
    estado: 'live',
    kicker: 'terminado',
    imagen: '/img/proyectos/proj-aawallet.webp',
    url: 'https://aa-smart-wallet.vercel.app',
    detalles: ['erc-4337', 'gasless', 'verificado en sepolia'],
  },
  {
    id: 'shieldedpay',
    nombre: 'shieldedpay',
    descripcion:
      'Armé un sistema de pagos privados en Ethereum, en dos capas: direcciones stealth que esconden quién recibe, y un privacy pool con pruebas zero-knowledge que corta el vínculo entre depósito y retiro sin dejar de poder probar que la plata es limpia. La prueba se genera en tu navegador — tu secreto nunca sale de tu máquina. Contratos verificados en Sepolia.',
    estado: 'live',
    kicker: 'terminado',
    imagen: '/img/proyectos/proj-shieldedpay.webp',
    url: 'https://shieldedpay.vercel.app',
    detalles: ['direcciones stealth', 'zero-knowledge', 'verificado en sepolia'],
  },
  {
    id: 'clean-handoff',
    nombre: 'clean handoff',
    descripcion:
      'Armé un agente de voz con IA que atiende llamadas y, si hace falta pasarlas a una persona, no te hace repetir la historia: lleva todo el contexto estructurado en el handoff. Hay una demo real que se prueba por el micrófono del navegador, sin necesitar ningún teléfono.',
    estado: 'live',
    kicker: 'terminado',
    imagen: '/img/proyectos/proj-handoff.webp',
    url: 'https://clean-handoff.onrender.com/demo',
    detalles: ['vapi + node/ts', 'handoff estructurado', 'demo en vivo'],
  },
  {
    id: 'market-intelligence-agent',
    nombre: 'market intelligence agent',
    descripcion:
      'Armé un agente que junta inteligencia de mercado todos los días: cruza canales de Telegram, cripto, mercados tradicionales y datos de Argentina (dólar, macro, noticias), arma un reporte con un modelo de lenguaje y te lo manda por Telegram. Corre solo, con cron jobs en Cloudflare Workers y memoria propia en KV.',
    estado: 'live',
    kicker: 'terminado',
    imagen: '/img/proyectos/proj-market.webp',
    url: 'https://github.com/guillemustafa-ux/crypto-musta-agent',
    detalles: ['cloudflare workers', 'memoria persistente (kv)', 'alertas por telegram'],
  },
  {
    id: 'lead-scoring-bot',
    nombre: 'lead scoring bot',
    descripcion:
      'Armé un bot de mensajería con IA sobre n8n que califica cada lead como caliente o frío, arma resúmenes de mercado y manda alertas — pensado para pymes del mercado LATAM. Los workflows quedaron listos para reimportar.',
    estado: 'código',
    kicker: 'terminado',
    imagen: '/img/proyectos/proj-leadscoring.webp',
    url: 'https://github.com/guillemustafa-ux/n8n-ia-demo',
    detalles: ['n8n', 'scoring hot/cold', 'alertas telegram'],
  },
  {
    id: 'rwa-yield-protocol',
    nombre: 'rwa yield protocol',
    descripcion:
      'Armé un protocolo de rendimiento sobre activos del mundo real: bóveda ERC-7540 con oráculo de NAV y mensajería cross-chain.',
    estado: 'código',
    kicker: 'terminado',
    imagen: '/img/proyectos/proj-rwa.webp',
    url: 'https://github.com/guillemustafa-ux/rwa-yield-protocol',
    detalles: ['erc-7540', 'nav oracle', 'chainlink ccip'],
  },
  {
    id: 'botpass',
    nombre: 'botpass',
    descripcion:
      'Armé un protocolo de suscripciones con NFTs: el acceso es un token que vive en tu wallet.',
    estado: 'código',
    kicker: 'terminado',
    imagen: '/img/proyectos/proj-botpass.webp',
    url: 'https://github.com/guillemustafa-ux/botpass',
    detalles: ['solidity', 'erc-721'],
  },
  {
    id: 'yieldvault-asyncvault',
    nombre: 'yieldvault & asyncvault',
    descripcion:
      'Armé bóvedas DeFi estándar: depósitos, rendimiento y activos reales bajo un mismo contrato.',
    estado: 'código',
    kicker: 'terminado',
    imagen: '/img/proyectos/proj-yieldvault.webp',
    url: 'https://github.com/guillemustafa-ux/yield-vault',
    detalles: ['erc-4626', 'erc-7540', 'rwa'],
  },
  {
    id: 'scraping-arbitrage-agents',
    nombre: 'scraping & arbitrage agents',
    descripcion:
      'Armé agentes que vigilan precios y oportunidades de arbitraje, scrapeando mercados las 24 horas.',
    estado: 'código',
    kicker: 'terminado',
    imagen: '/img/proyectos/proj-scraping.webp',
    url: 'https://github.com/guillemustafa-ux/crypto-arb-monitor',
    detalles: ['playwright', 'fastapi'],
  },
  {
    id: 'trading-alert-system',
    nombre: 'trading alert system',
    descripcion:
      'Armé un sistema de alertas de trading en tiempo real, conectado directo al mercado.',
    estado: 'privado',
    kicker: 'terminado',
    imagen: '/img/proyectos/proj-alerts.webp',
    footNote: 'código privado — sin link',
    detalles: ['dhan api', 'websockets'],
  },
  {
    id: 'telegram-broker-bot',
    nombre: 'telegram broker bot',
    descripcion:
      'Armé un bot de Telegram que opera con un broker real y su CRM, de punta a punta.',
    estado: 'privado',
    kicker: 'terminado',
    imagen: '/img/proyectos/proj-telegram.webp',
    footNote: 'código privado — sin link',
    detalles: ['xm broker', 'crm'],
  },
  {
    id: 'futures-trading-bot',
    nombre: 'futures trading bot',
    descripcion:
      'Armé un bot de futuros algorítmico con apalancamiento dinámico y su propio motor de riesgo.',
    estado: 'código',
    kicker: 'terminado',
    imagen: '/img/proyectos/proj-futures.webp',
    url: 'https://github.com/guillemustafa-ux/crypto-trading-bot',
    detalles: ['apalancamiento dinámico', 'risk engine'],
  },
];
