// The seven questions as a multiple choice. The answers stay in the page.
import { t } from './lang.ts';

const form = document.querySelector<HTMLFormElement>('#check-form')!;
const result = document.querySelector<HTMLElement>('#check-result')!;
const part = (name: string) => result.querySelector<HTMLElement>(`.resultado-${name}`)!;
const TOTAL = form.querySelectorAll('li').length;

function update(): void {
  const data = new FormData(form);
  const answers = Array.from({ length: TOTAL }, (_, i) => data.get(`q${i + 1}`));
  const count = (value: string) => answers.filter((answer) => answer === value).length;
  const flags = count('flag');
  const answered = answers.filter(Boolean).length;
  result.hidden = answered === 0;
  part('celdas').replaceChildren(
    ...answers.map((answer) => {
      const cell = document.createElement('i');
      cell.className = String(answer ?? '');
      cell.textContent = { flag: '✗', ok: '✓', dunno: '?' }[String(answer)] ?? '';
      return cell;
    }),
  );
  part('cifra').textContent = flags === 1 ? t('1 red flag', '1 alerta') : t(`${flags} red flags`, `${flags} alertas`);
  const left = TOTAL - answered;
  const pending = left ? t(` ${left} to answer.`, left === 1 ? ' Te falta 1.' : ` Te faltan ${left}.`) : '';
  let text: string;
  if (answers[6] === 'flag') text = t('With fewer than 30 closed trades there is not enough to judge yet. Collect more before you trust the rest.', 'Con menos de 30 operaciones cerradas todavía no alcanza para juzgar. Juntá más antes de confiar en el resto.');
  else if (flags) text = t('Each flag can change the result in a different place. The audit measures how much of it is left.', 'Cada alerta puede cambiar el resultado en un lugar distinto. La auditoría mide cuánto queda.');
  else if (count('dunno')) text = t('What you are not sure about is what the audit looks at, from your files.', 'Lo que no sabés es lo que mira la auditoría, a partir de tus archivos.');
  else text = t('Nothing stands out so far. The audit also checks what is hard to see by hand, such as luck.', 'Por ahora no salta nada. La auditoría también mira lo que es difícil de ver a mano, como la suerte.');
  part('texto').textContent = text + pending;
}

form.addEventListener('change', update);
form.addEventListener('submit', (event) => event.preventDefault());
update();
