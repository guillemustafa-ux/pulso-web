// Longest run of losses in a list of independent trades that share one win rate. Exact, not simulated.

/** Chance of at least one run of `length` losses in a row within `trades` trades. */
export function chanceOfStreak(winRate: number, trades: number, length: number): number {
  if (length > trades) return 0;
  const run = (1 - winRate) ** length;
  // none[t]: chance that no such run has ended by trade t. A first run that ends at t is a win at t - length and then
  // `length` losses, with no run before that win.
  const none = new Float64Array(trades + 1).fill(1);
  none[length] = 1 - run;
  for (let t = length + 1; t <= trades; t++) none[t] = none[t - 1] - winRate * run * none[t - length - 1];
  return 1 - none[trades];
}

/** Shortest length that the longest run stays within with a chance of at least `share`. */
export function longestStreak(winRate: number, trades: number, share: number): number {
  let low = 0;
  let high = trades;
  while (low < high) {
    const middle = (low + high) >> 1;
    if (1 - chanceOfStreak(winRate, trades, middle + 1) >= share) high = middle;
    else low = middle + 1;
  }
  return low;
}
