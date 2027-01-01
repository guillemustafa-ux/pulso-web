// The moving drawing at the top: two sample trade lists go through the twelve checks and get a verdict. Curves,
// statuses and figures are copied from the two sample reports in public/backtest-audit/.
import { decimal, t } from './lang.ts';

type Status = 'pass' | 'fail' | 'warn' | 'none';
type Sample = { report: string; curve: string; checks: [Status, string][]; reason: string };
const ICONS: Record<Status, string> = { pass: '✓', fail: '✗', warn: '!', none: '–' };
const STEP_MS = 620;
const REST_MS = 5200;

const SAMPLES: Sample[] = [
  {
    report: '/backtest-audit/sample-report-not-credible.html',
    curve: 'M0 88L3 87L6 86L11 86L15 84L17 84L22 82L27 81L29 81L35 79L39 79L42 79L46 79L50 78L55 76L59 76L62 74L67 73L70 72L74 70L78 69L82 68L87 67L90 66L94 65L99 65L102 65L106 63L110 62L114 61L119 61L123 61L127 60L131 59L136 59L139 58L142 57L147 57L151 57L154 56L160 56L163 56L166 55L170 54L175 54L180 53L182 51L188 50L191 50L195 49L200 48L204 49L207 49L212 48L215 46L218 45L223 44L227 41L232 39L235 38L239 36L242 36L248 35L251 35L255 34L259 33L264 31L267 31L272 30L276 30L279 29L284 28L287 27L292 27L296 26L300 26L303 26L308 24L312 22L316 22L319 21L323 20L328 18L332 19L335 19L340 18L344 16L347 15L353 15L356 14L360 12L365 11L368 10L373 9L376 8L380 8L384 7L388 5L392 4L395 4L400 4',
    checks: [
      ['fail', t('79 of 200 entries at the best price of their bars', '79 de 200 entradas al mejor precio de sus velas')],
      ['pass', t('No fill outside its bar', 'Ninguna ejecución fuera de su vela')],
      ['pass', t('No trade opens and closes on one bar', 'Ninguna operación abre y cierra en la misma vela')],
      ['fail', t('121 of 200 trades never went against the entry', '121 de 200 operaciones nunca fueron en contra')],
      ['pass', t('Sharpe ratio holds for one version tried', 'El Sharpe aguanta para una sola versión probada')],
      ['pass', t('100 daily returns are enough here', 'Acá alcanzan 100 retornos diarios')],
      ['warn', t('Profit factor of 11.9: implausible', 'Factor de ganancia de 11,9: poco creíble')],
      ['pass', t('Beats random entries', 'Le gana a entrar al azar')],
      ['pass', t('The edge is 15 times the commission', 'La ventaja es 15 veces la comisión')],
      ['pass', t('All 200 trades paid commission', 'Las 200 operaciones pagaron comisión')],
      ['none', t('Price inside the bar: could not run', 'Precio dentro de la vela: no se pudo correr')],
      ['pass', t('Trades are small for the volume', 'El tamaño es chico para el volumen')],
    ],
    reason: t('Two checks failed, as happens when trades could not have been filled as logged.', 'Fallaron dos controles, como pasa cuando las operaciones no se pudieron ejecutar como dice la lista.'),
  },
  {
    report: '/backtest-audit/sample-report-best-of-200.html',
    curve: 'M0 85L1 85L3 84L11 81L16 82L21 77L27 74L34 70L40 71L46 73L47 69L47 68L51 64L53 66L55 67L60 64L64 63L69 62L76 64L80 57L87 55L93 58L94 54L99 51L101 51L106 50L110 54L117 49L117 49L122 50L135 46L142 50L146 53L150 53L153 48L160 42L170 41L171 41L176 43L182 43L188 42L190 42L195 43L196 45L197 45L198 42L203 42L207 43L207 45L208 38L213 36L215 38L215 38L221 40L222 43L235 44L238 38L248 39L249 38L253 34L259 37L262 36L267 33L269 39L272 34L275 35L275 35L277 33L279 28L282 24L293 27L301 26L303 20L305 18L311 18L311 20L312 16L314 18L320 16L322 15L324 10L332 9L335 7L344 6L348 4L350 11L351 17L352 20L353 20L359 22L362 26L364 27L365 28L368 31L376 23L379 24L383 25L385 23L390 22L393 22L400 24',
    checks: [
      ['pass', t('No entry at the best price of its bars', 'Ninguna entrada al mejor precio de sus velas')],
      ['pass', t('No fill outside its bar', 'Ninguna ejecución fuera de su vela')],
      ['pass', t('No trade opens and closes on one bar', 'Ninguna operación abre y cierra en la misma vela')],
      ['pass', t('Every trade went against the entry at some point', 'Todas fueron en contra en algún momento')],
      ['fail', t('Sharpe ratio below the best of 200 tries on noise', 'El Sharpe no llega al mejor de 200 intentos al azar')],
      ['warn', t('Needs 552 daily returns and has 100', 'Necesita 552 retornos diarios y tiene 100')],
      ['pass', t('Streaks and win rate look ordinary', 'Rachas y aciertos normales')],
      ['warn', t('Against random entries, not enough for 200 tries', 'Contra entrar al azar, no alcanza para 200 intentos')],
      ['pass', decimal(t('The edge is 3.5 times the commission', 'La ventaja es 3.5 veces la comisión'))],
      ['pass', t('All 200 trades paid commission', 'Las 200 operaciones pagaron comisión')],
      ['none', t('Price inside the bar: could not run', 'Precio dentro de la vela: no se pudo correr')],
      ['pass', t('Trades are small for the volume', 'El tamaño es chico para el volumen')],
    ],
    reason: t('It is the best of 200 random lists. Its profit is no better than luck gives.', 'Es la mejor de 200 listas al azar. Su ganancia no supera lo que da la suerte.'),
  },
];

const box = document.querySelector<HTMLElement>('#corrida')!;
const find = <T extends Element>(name: string) => box.querySelector<T>(name)!;
const cells = find<HTMLElement>('.corrida-celdas');
const line = find<HTMLElement>('.corrida-lectura');
const verdict = find<HTMLElement>('.corrida-veredicto');
const reason = find<HTMLElement>('.corrida-motivo');
const path = find<SVGPathElement>('.corrida-curva path');
const report = find<HTMLAnchorElement>('.corrida-informe');
const pause = find<HTMLButtonElement>('.corrida-pausa');
const choices = box.querySelectorAll<HTMLButtonElement>('[data-muestra]');
const still = matchMedia('(prefers-reduced-motion: reduce)');

let sample = 0;
let step = -2; // -2 and -1 draw the curve, 0 to 11 are the checks, 12 is the verdict
let paused = false;
let onScreen = true;
let timer = 0;

function paint(): void {
  const { checks, curve, reason: why, report: href } = SAMPLES[sample];
  const done = step >= checks.length;
  if (path.getAttribute('d') !== curve) path.setAttribute('d', curve);
  box.dataset.fase = step < 0 ? 'entra' : done ? 'sale' : 'controla';
  cells.replaceChildren(
    ...checks.map(([status], i) => {
      const cell = document.createElement('i');
      if (i <= step) {
        cell.className = status;
        cell.textContent = ICONS[status];
      }
      return cell;
    }),
  );
  const shown = Math.min(step, checks.length - 1);
  line.textContent = step < 0 ? t('200 trades from a sample list', '200 operaciones de una lista de muestra') : `${ICONS[checks[shown][0]]} ${checks[shown][1]}`;
  line.className = `corrida-lectura ${step < 0 || done ? '' : checks[shown][0]}`;
  if (done) {
    const count = (s: Status) => checks.filter(([status]) => status === s).length;
    line.textContent = t(`${count('pass')} passed, ${count('warn')} in doubt, ${count('fail')} failed, 1 could not run`, `${count('pass')} bien, ${count('warn')} en duda, ${count('fail')} mal, 1 no se pudo correr`);
  }
  verdict.textContent = done ? t('✗ Not credible', '✗ No creíble') : '…';
  reason.textContent = done ? why : '';
  report.href = href;
  choices.forEach((choice, i) => choice.setAttribute('aria-pressed', String(i === sample)));
}

function next(): void {
  if (step >= SAMPLES[sample].checks.length) {
    sample = (sample + 1) % SAMPLES.length;
    step = -2;
  } else step += 1;
  paint();
  plan();
}

function plan(): void {
  clearTimeout(timer);
  if (paused || !onScreen || still.matches) return;
  timer = window.setTimeout(next, step >= SAMPLES[sample].checks.length ? REST_MS : STEP_MS);
}

function start(): void {
  step = still.matches ? SAMPLES[sample].checks.length : -2;
  pause.hidden = still.matches;
  paint();
  plan();
}

choices.forEach((choice, i) =>
  choice.addEventListener('click', () => {
    sample = i;
    start();
  }),
);
pause.addEventListener('click', () => {
  paused = !paused;
  box.classList.toggle('en-pausa', paused);
  pause.textContent = (paused ? pause.dataset.sigue : pause.dataset.pausa)!;
  plan();
});
still.addEventListener('change', start);
new IntersectionObserver(([entry]) => {
  onScreen = entry.isIntersecting;
  plan();
}).observe(box);
start();
