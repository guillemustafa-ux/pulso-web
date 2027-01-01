// The index at the side: it marks the section on screen while the page scrolls, and folds behind a button when there
// is no room for it. The EN | ES switch opens the other language at that same section.
const index = document.querySelector<HTMLElement>('#indice')!;
const toggle = document.querySelector<HTMLButtonElement>('.indice-abrir')!;
const language = document.querySelector<HTMLAnchorElement>('.idioma a')!;
const entries = [...index.querySelectorAll('a')].map((link) => ({ link, section: document.querySelector(link.hash)! }));

function open(yes: boolean): void {
  index.classList.toggle('abierto', yes);
  toggle.setAttribute('aria-expanded', String(yes));
}
const isOpen = () => toggle.getAttribute('aria-expanded') === 'true';

document.body.classList.add('con-indice');
toggle.hidden = false;
toggle.addEventListener('click', () => open(!isOpen()));
document.addEventListener('click', (event) => {
  if (!isOpen() || !(event.target instanceof Element) || event.target.closest('.indice-abrir')) return;
  if (event.target.closest('#indice a') || !event.target.closest('#indice')) open(false);
});
document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape' || !isOpen()) return;
  open(false);
  toggle.focus();
});

function mark(): void {
  const atTheEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
  const passed = entries.filter(({ section }) => section.getBoundingClientRect().top < innerHeight / 3);
  const current = atTheEnd ? entries[entries.length - 1] : (passed.pop() ?? entries[0]);
  for (const entry of entries) {
    if (entry === current) entry.link.setAttribute('aria-current', 'true');
    else entry.link.removeAttribute('aria-current');
  }
  language.hash = current === entries[0] ? '' : current.link.hash;
}
addEventListener('scroll', mark, { passive: true });
addEventListener('resize', mark);
mark();
