// The losing-streak calculator. Everything happens in the page: no number leaves the browser.
import { decimal, t } from './lang.ts';
import { chanceOfStreak, longestStreak } from './streaks.ts';

const RARE = 0.05;
const form = document.querySelector<HTMLFormElement>('#streak-form')!;
const part = (name: string) => form.querySelector<HTMLElement>(`#streak-${name}`)!;
const field = (name: string) => form.elements.namedItem(name) as HTMLInputElement;

function percent(chance: number): string {
  if (chance < 0.001) return t('under 0.1%', 'menos de 0,1 %');
  if (chance > 0.999) return t('over 99.9%', 'más de 99,9 %');
  return decimal((chance * 100).toFixed(1)) + t('%', ' %');
}

// What is wrong with the answers, or an empty string.
function problem(trades: number, streak: number): string {
  if (!field('win').validity.valid) return t('The win rate has to be between 1 and 99.', 'El porcentaje de aciertos tiene que estar entre 1 y 99.');
  if (!field('trades').validity.valid) return t('The number of trades has to be a whole number between 1 and 10,000.', 'La cantidad de operaciones tiene que ser un número entero entre 1 y 10.000.');
  if (!field('streak').validity.valid) return t('The streak has to be a whole number, 1 or more.', 'La racha tiene que ser un número entero, de 1 o más.');
  if (streak > trades) return t('The streak cannot be longer than the number of trades.', 'La racha no puede ser más larga que la cantidad de operaciones.');
  return '';
}

function reading(winRate: number, trades: number, streak: number): string {
  if (chanceOfStreak(winRate, trades, streak) < RARE) {
    return t(
      `${streak} in a row is rare for these numbers. It can still be chance, but your losses may come in clusters, or your real win rate may be lower. Check both before you trust the win rate.`,
      `Una racha de ${streak} es rara para estos números. Igual puede ser azar, pero tus pérdidas pueden venir agrupadas, o tu porcentaje real de aciertos puede ser más bajo. Revisá las dos cosas antes de confiar en ese porcentaje.`,
    );
  }
  if (1 - chanceOfStreak(winRate, trades, streak + 1) < RARE) {
    return t(
      `${streak} is shorter than chance usually gives for these numbers. Check that the win rate, the number of trades and the streak all come from the same trades. If they do, the trades may not be independent: find out why before you trust the win rate.`,
      `Una racha de ${streak} es más corta de lo que suele dar el azar con estos números. Fijate que el porcentaje, la cantidad de operaciones y la racha salgan de las mismas operaciones. Si es así, puede que no sean independientes: averiguá por qué antes de confiar en el porcentaje.`,
    );
  }
  return t(
    `${streak} in a row is within what chance gives for these numbers. The streak alone is not a sign that the strategy has stopped working.`,
    `Una racha de ${streak} entra en lo que da el azar con estos números. Por sí sola no indica que la estrategia haya dejado de funcionar.`,
  );
}

function update(): void {
  const [win, trades, streak] = ['win', 'trades', 'streak'].map((name) => field(name).valueAsNumber);
  const wrong = problem(trades, streak);
  const hasStreak = !wrong && !Number.isNaN(streak);
  part('notice').textContent = wrong;
  part('result').hidden = wrong !== '';
  part('own').hidden = !hasStreak;
  part('reading').textContent = '';
  if (wrong) return;
  part('median').textContent = String(longestStreak(win / 100, trades, 0.5));
  part('limit').textContent = String(longestStreak(win / 100, trades, 1 - RARE));
  if (!hasStreak) return;
  part('own-label').textContent = t(`Chance of a streak of ${streak} or more`, `Probabilidad de una racha de ${streak} o más`);
  part('chance').textContent = percent(chanceOfStreak(win / 100, trades, streak));
  part('reading').textContent = reading(win / 100, trades, streak);
}

form.addEventListener('input', update);
form.addEventListener('submit', (event) => event.preventDefault());
update();
form.hidden = false;
