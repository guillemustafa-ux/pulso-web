// The free audit form: it asks for everything the audit needs, so the first email only has to say how to send the
// files. The Worker checks the answers again and passes them on; it returns 204 only when they were delivered.
import { SITE_ID, post } from './api.ts';
import { visitSource } from './visits.ts';

const TIMEOUT_MS = 30_000;
const NOT_SENT = 'Your request was not sent. Your answers are still here: try again in a moment.';
const ERRORS: Record<string, string> = {
  rate_limited: 'Too many tries in a short time. Your answers are still here: try again in a minute.',
  request_limit: 'The form has taken all the requests it can today. Try again tomorrow.',
};

const form = document.querySelector<HTMLFormElement>('#audit-form')!;
const notice = form.querySelector<HTMLElement>('[role="alert"]')!;
const submit = form.querySelector<HTMLButtonElement>('[type="submit"]')!;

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
    siteId: SITE_ID,
    source: visitSource(),
    email: text('email'),
    platform: text('platform'),
    platformOther: text('platformOther'),
    english: yes('english'),
    trades: Number(text('trades')),
    versions: Number(text('versions')),
    tradesZone: text('tradesZone'),
    barsZone: text('barsZone'),
    sameFeed: yes('sameFeed'),
    barsFrom: text('barsFrom'),
    agree: data.has('agree') && data.has('haveFiles'),
    notes: text('notes'),
  };
}

// null when the request was delivered.
async function send(answers: object): Promise<{ code: string; field: string } | null> {
  try {
    const response = await post('/request', answers, { signal: AbortSignal.timeout(TIMEOUT_MS) });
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
    notice.textContent = `Your request was not sent. Check this answer: ${wrong.labels?.[0]?.textContent?.trim()}`;
    wrong.focus();
    return;
  }
  notice.textContent = ERRORS[code] ?? NOT_SENT;
}

form.addEventListener('change', showFollowUps);
form.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (submit.disabled) return;
  notice.textContent = '';
  submit.disabled = true;
  submit.textContent = 'Sending…';
  const answers = readAnswers();
  const failure = await send(answers);
  if (failure) {
    submit.disabled = false;
    submit.textContent = 'Send the request';
    explain(failure.code, failure.field);
    return;
  }
  const done = document.createElement('p');
  done.className = 'pedido-listo';
  done.tabIndex = -1;
  done.textContent = `I have your request. I will write to ${answers.email} with how to send the files and when the audit will be ready.`;
  form.replaceWith(done);
  done.focus();
});

showFollowUps();
form.hidden = false;
