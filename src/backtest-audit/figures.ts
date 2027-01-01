// The figures under the title. This is the only file to touch when one changes: read each one at its source, then
// update it here with the date. Upwork: the profile page. TradingView: the script list, adding up the boosts (204).
// The number of scripts comes from scripts-list.ts.
import { t } from './lang.ts';
import { SCRIPTS } from './scripts-list.ts';

const READ_ON = t('January 1, 2027', '1 de enero de 2027');
const FIGURES: [string, string][] = [
  ['Top Rated', t('on Upwork', 'en Upwork')],
  ['100%', t('Job Success on Upwork', 'de trabajos con éxito en Upwork')],
  [t('$10K+', 'USD 10.000+'), t('earned on Upwork', 'facturados en Upwork')],
  ['5 ★', t('in all 3 client reviews', 'en las 3 reseñas de clientes')],
  [String(SCRIPTS.length), t('open-source scripts', 'scripts de código abierto')],
  ['200+', t('boosts on TradingView', 'votos en TradingView')],
];

document.querySelector('#figures')!.append(
  ...FIGURES.map(([figure, about]) => {
    const item = document.createElement('li');
    const strong = document.createElement('b');
    strong.textContent = figure;
    const span = document.createElement('span');
    span.textContent = about;
    item.append(strong, span);
    return item;
  }),
);
document.querySelector('#figures-date')!.textContent = READ_ON;
