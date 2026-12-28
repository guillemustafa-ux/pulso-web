// The free audit form: it takes both files and everything else the audit needs to run by itself. The Worker checks it
// again; it returns 204 only when the files are stored and Guillermo has been told.
import { SITE_ID, post } from './api.ts';
import { t } from './lang.ts';
import { visitSource } from './visits.ts';

const TIMEOUT_MS = 5 * 60_000; // two files over a slow connection
const MAX_FILE_BYTES = 7 * 1024 * 1024; // compressed; the same limit as the Worker
const NOT_SENT = t('Your request was not sent. Your answers are still here: try again in a moment.', 'No se mandó tu pedido. Tus respuestas siguen acá: probá de nuevo en un momento.');
const ERRORS: Record<string, string> = {
  body_too_large: t('Your files are too large for this form. Try with fewer dates.', 'Tus archivos son demasiado grandes para este formulario. Probá con un rango de fechas más corto.'),
  rate_limited: t('Too many tries in a short time. Your answers are still here: try again in a minute.', 'Demasiados intentos en poco tiempo. Tus respuestas siguen acá: probá de nuevo en un minuto.'),
  request_limit: t('The form has taken all the requests it can today. Try again tomorrow.', 'El formulario ya recibió todos los pedidos que puede tomar hoy. Probá mañana.'),
};

const form = document.querySelector<HTMLFormElement>('#audit-form')!;
const notice = form.querySelector<HTMLElement>('[role="alert"]')!;
const submit = form.querySelector<HTMLButtonElement>('[type="submit"]')!;
// The same answers sent again after a lost connection keep their id, so the Worker does not take them twice.
let id = crypto.randomUUID();

// A follow-up question shows only for the answer that needs it. While it is hidden it is disabled, so the browser
// neither asks for it nor sends it.
function showFollowUps(): void {
  const answers = new FormData(form);
  for (const block of form.querySelectorAll<HTMLElement>('[data-when]')) {
    const show = block.dataset.is!.split('|').includes(String(answers.get(block.dataset.when!)));
    block.hidden = !show;
    for (const field of block.querySelectorAll('input')) field.disabled = !show;
  }
}

function readAnswers() {
  const data = new FormData(form);
  const text = (name: string) => String(data.get(name) ?? '').trim();
  const yes = (name: string) => (data.has(name) ? text(name) === 'yes' : undefined);
  return {
    id,
    siteId: SITE_ID,
    source: visitSource(),
    email: text('email'),
    platform: text('platform'),
    platformOther: text('platformOther'),
    versions: Number(text('versions')),
    tradesZone: text('tradesZone'),
    barsZone: text('barsZone'),
    sameFeed: yes('sameFeed'),
    barsFrom: text('barsFrom'),
    agree: data.has('agree'),
    notes: text('notes'),
  };
}

const packed = (file: File) => new Response(file.stream().pipeThrough(new CompressionStream('gzip'))).blob();

// One line with the answers, then the two files compressed, in this order.
async function pack(answers: object): Promise<Blob | null> {
  const [trades, bars] = ['tradesFile', 'barsFile'].map((name) => (form.elements.namedItem(name) as HTMLInputElement).files![0]);
  const [t, b] = await Promise.all([packed(trades), packed(bars)]);
  if (Math.max(t.size, b.size) > MAX_FILE_BYTES) return null;
  return new Blob([`${JSON.stringify({ ...answers, tradesName: trades.name, barsName: bars.name, tradesBytes: t.size })}\n`, t, b]);
}

// null when the request was delivered.
async function send(answers: object): Promise<{ code: string; field: string } | null> {
  try {
    const body = await pack(answers);
    if (!body) return { code: 'body_too_large', field: '' };
    const response = await post('/request', body, { signal: AbortSignal.timeout(TIMEOUT_MS) });
    if (response.status === 204) return null;
    const { error } = (await response.json()) as { error?: { code?: unknown; message?: unknown } };
    return { code: String(error?.code), field: String(error?.message) };
  } catch {
    return { code: 'unreachable', field: '' };
  }
}

function explain(code: string, field: string): void {
  const wrong = code === 'bad_request' ? form.elements.namedItem(field) : null;
  if (wrong instanceof HTMLInputElement || wrong instanceof HTMLSelectElement || wrong instanceof HTMLTextAreaElement) {
    notice.textContent = `${t('Your request was not sent. Check this answer:', 'No se mandó tu pedido. Revisá esta respuesta:')} ${wrong.labels?.[0]?.textContent?.trim()}`;
    wrong.focus();
    return;
  }
  notice.textContent = ERRORS[code] ?? NOT_SENT;
}

form.addEventListener('change', () => {
  id = crypto.randomUUID();
  showFollowUps();
});
form.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (submit.disabled) return;
  notice.textContent = '';
  submit.disabled = true;
  submit.textContent = t('Sending…', 'Mandando…');
  const answers = readAnswers();
  const failure = await send(answers);
  if (failure) {
    submit.disabled = false;
    submit.textContent = t('Send the files', 'Mandar los archivos');
    explain(failure.code, failure.field);
    return;
  }
  const done = document.createElement('p');
  done.className = 'pedido-listo';
  done.tabIndex = -1;
  done.textContent = t(
    `I have your files and the audit is running. I review the result before it goes out, and you will get it at ${answers.email}.`,
    `Ya tengo tus archivos y la auditoría está corriendo. Reviso el resultado antes de mandarlo, y te va a llegar a ${answers.email}.`,
  );
  form.replaceWith(done);
  done.focus();
});

showFollowUps();
form.hidden = false;
