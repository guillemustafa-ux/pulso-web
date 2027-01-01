// Draws the script list of both languages from scripts-list.ts. The count comes from the list.
import { t } from './lang.ts';
import { SCRIPTS } from './scripts-list.ts';

const FIRST = 6;
const list = document.querySelector<HTMLUListElement>('#scripts-list')!;
const more = document.querySelector<HTMLButtonElement>('#scripts-more')!;

function link(href: string, text: string, name: string): HTMLAnchorElement {
  const a = document.createElement('a');
  a.href = href;
  a.target = '_blank';
  a.rel = 'noopener';
  a.textContent = text;
  a.setAttribute('aria-label', `${name}, ${text}`);
  return a;
}

const items = SCRIPTS.map(({ name, en, es, tv, repo }) => {
  const item = document.createElement('li');
  const title = document.createElement('strong');
  title.textContent = name;
  const about = document.createElement('span');
  about.textContent = t(en, es);
  const links = document.createElement('p');
  links.append(link(`https://www.tradingview.com/script/${tv}/`, 'TradingView', name));
  if (repo) links.append(link(`https://github.com/guillemustafa-ux/${repo}`, t('Code', 'Código'), name));
  item.append(title, about, links);
  return item;
});

function show(all: boolean): void {
  items.forEach((item, i) => (item.hidden = !all && i >= FIRST));
  more.setAttribute('aria-expanded', String(all));
  more.textContent = all ? t('Show fewer', 'Mostrar menos') : t(`Show all ${items.length}`, `Mostrar los ${items.length}`);
}

list.append(...items);
document.querySelector('#scripts-count')!.textContent = `(${items.length})`;
more.hidden = items.length <= FIRST;
more.addEventListener('click', () => show(more.getAttribute('aria-expanded') !== 'true'));
show(false);
