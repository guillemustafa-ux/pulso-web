// The losing-streak calculator. Everything happens in the page: no number leaves the browser.
import { chanceOfStreak, longestStreak } from './streaks.ts';

const RARE = 0.05;
const form = document.querySelector<HTMLFormElement>('#streak-form')!;
const part = (name: string) => form.querySelector<HTMLElement>(`#streak-${name}`)!;
const field = (name: string) => form.elements.namedItem(name) as HTMLInputElement;

function percent(chance: number): string {
  if (chance < 0.001) return 'under 0.1%';
  if (chance > 0.999) return 'over 99.9%';
  return `${(chance * 100).toFixed(1)}%`;
}

// What is wrong with the answers, or an empty string.
function problem(trades: number, streak: number): string {
  if (!field('win').validity.valid) return 'The win rate has to be between 1 and 99.';
  if (!field('trades').validity.valid) return 'The number of trades has to be a whole number between 1 and 10,000.';
  if (!field('streak').validity.valid) return 'The streak has to be a whole number, 1 or more.';
  if (streak > trades) return 'The streak cannot be longer than the number of trades.';
  return '';
}

function reading(winRate: number, trades: number, streak: number): string {
  if (chanceOfStreak(winRate, trades, streak) < RARE) {
    return `${streak} in a row is rare for these numbers. It can still be chance, but your losses may come in clusters, or your real win rate may be lower. Check both before you trust the win rate.`;
  }
  if (1 - chanceOfStreak(winRate, trades, streak + 1) < RARE) {
    return `${streak} is shorter than chance usually gives for these numbers. Check that the win rate, the number of trades and the streak all come from the same trades. If they do, the trades may not be independent: find out why before you trust the win rate.`;
  }
  return `${streak} in a row is within what chance gives for these numbers. The streak alone is not a sign that the strategy has stopped working.`;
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
  part('own-label').textContent = `Chance of a streak of ${streak} or more`;
  part('chance').textContent = percent(chanceOfStreak(win / 100, trades, streak));
  part('reading').textContent = reading(win / 100, trades, streak);
}

form.addEventListener('input', update);
form.addEventListener('submit', (event) => event.preventDefault());
update();
form.hidden = false;
