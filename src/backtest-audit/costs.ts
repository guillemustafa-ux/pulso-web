// The cost simulator: the same 40 made-up trade returns, in percent, with 0, 1 and 2 times a fixed cost per trade.
import { decimal, t } from './lang.ts';

const GROSS = [
  1.4, -0.8, 0.6, 2.1, -1.2, 0.9, -0.4, 1.7, -0.9, 0.5, 1.1, -1.5, 2.3, -0.3, 0.8, -1.1, 1.6, 0.2, -0.7, 1.9,
  -1.3, 0.7, 1.2, -0.6, 2.0, -1.0, 0.4, 1.5, -0.5, 0.9, -1.4, 1.8, 0.3, -0.8, 1.3, -0.2, 2.2, -1.6, 1.0, 0.6,
];
const COST = 0.22;
const ZERO = 120; // where the zero line sits in the 640 x 180 drawing
const SCALE = 7;

const box = document.querySelector<HTMLElement>('#costs-demo')!;
const buttons = box.querySelectorAll<HTMLButtonElement>('[data-k]');
const curve = box.querySelector<SVGPathElement>('.costos-curva')!;
const label = box.querySelector<HTMLElement>('.costos-lectura b')!;
const reading = box.querySelector<HTMLElement>('.costos-lectura span')!;

function run(times: number): { net: number; path: string } {
  let net = 0;
  const points = GROSS.map((gross, i) => {
    net += gross - times * COST;
    return `${((i + 1) * 640) / GROSS.length} ${(ZERO - net * SCALE).toFixed(1)}`;
  });
  return { net, path: `M0 ${ZERO}L${points.join('L')}` };
}

function show(times: number): void {
  const { net, path } = run(times);
  const survives = net > 0;
  box.classList.toggle('no-aguanta', !survives);
  curve.setAttribute('d', path);
  const total = decimal(`${survives ? '+' : '−'}${Math.abs(net).toFixed(1)}`);
  label.textContent = survives ? t('✓ It survives', '✓ Aguanta') : t('✗ It does not survive', '✗ No aguanta');
  reading.textContent = t(`${total}% after 40 trades, with ${times}x costs`, `${total} % después de 40 operaciones, con costos ${times}x`);
  for (const button of buttons) button.setAttribute('aria-pressed', String(button.dataset.k === String(times)));
}

for (const other of box.querySelectorAll<SVGPathElement>('[data-curva]')) other.setAttribute('d', run(Number(other.dataset.curva)).path);
for (const button of buttons) button.addEventListener('click', () => show(Number(button.dataset.k)));
show(1);
