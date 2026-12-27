// The chat of the backtest audit page. It talks to the agente-consultas Worker and has no dependencies.
// Text from the visitor and the assistant only ever enters the page as text nodes and links.
import { SITE_ID, post, readTab, writeTab } from './api.ts';
import { ORDER_LINK, count } from './visits.ts';

const MAX_CHARS = 2000;
const TIMEOUT_MS = 90_000;
const STATE_KEY = 'backtest-audit:chat';
const GREETING =
  'Hi, I’m an AI assistant. I can go through the seven questions with you, or tell you whether the audit fits your backtest.';
const SUGGESTIONS = [
  'My commission was set to zero. What now?',
  'What do I need to export from TradingView?',
  'What does the audit add to the checklist?',
  'How do I get a free audit?',
];
// Shown as a link by withLinks(). A visitor the assistant cannot answer still has a way forward.
const ORDER_PAGE = document.querySelector<HTMLAnchorElement>(ORDER_LINK)?.href ?? 'Upwork order page';
const ERRORS: Record<string, string> = {
  rate_limited: 'Too many messages in a short time. Try again in a minute.',
  turn_in_progress: 'The previous message is still being answered. Try again in a few seconds.',
  budget_exhausted: `The assistant has reached its daily limit. Try again tomorrow, or ask about a paid audit from the ${ORDER_PAGE}.`,
};
const FALLBACK_ERROR = `The assistant is not available right now. Try again in a moment, or ask about a paid audit from the ${ORDER_PAGE}.`;

type Message = { from: 'visitor' | 'assistant' | 'notice'; text: string };
type State = { sessionId: string; messages: Message[] };

function newSessionId(): string {
  return Array.from(crypto.getRandomValues(new Uint8Array(16)), (b) => b.toString(16).padStart(2, '0')).join('');
}

function restore(): State {
  try {
    const saved = JSON.parse(readTab(STATE_KEY) ?? '') as State;
    if (typeof saved.sessionId === 'string' && Array.isArray(saved.messages)) return saved;
  } catch {
    /* nothing saved in this tab */
  }
  return { sessionId: newSessionId(), messages: [] };
}

const state = restore();
const save = () => writeTab(STATE_KEY, JSON.stringify(state));

function el<K extends keyof HTMLElementTagNameMap>(tag: K, className: string, text = ''): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  node.className = className;
  node.textContent = text;
  return node;
}

function button(className: string, text: string, onClick?: () => void): HTMLButtonElement {
  const node = el('button', className, text);
  node.type = onClick ? 'button' : 'submit';
  if (onClick) node.addEventListener('click', onClick);
  return node;
}

// ----- elements -----
const launcher = button('chat-abrir', 'Ask about your backtest', () => open(launcher));
launcher.prepend(el('span', 'punto-latido'));
launcher.setAttribute('aria-haspopup', 'dialog');

const title = el('h2', 'chat-titulo', 'Assistant');
title.id = 'chat-titulo';
const closeButton = button('chat-cerrar', '×', close);
closeButton.setAttribute('aria-label', 'Close the assistant');
const header = el('div', 'chat-cabeza');
const headerText = el('div', '');
headerText.append(
  title,
  el('p', 'chat-aviso', 'An AI, not Guillermo. This chat is stored, so leave out account numbers and passwords.'),
);
header.append(headerText, closeButton);

const log = el('div', 'chat-mensajes');
log.setAttribute('role', 'log');
log.tabIndex = 0;
log.setAttribute('aria-label', 'Conversation');

const input = el('textarea', 'chat-texto');
input.rows = 1;
input.maxLength = MAX_CHARS;
input.placeholder = 'Type your question';
input.setAttribute('aria-label', 'Your message');
const sendButton = button('chat-enviar', 'Send');
const form = el('form', 'chat-formulario');
form.append(input, sendButton);

const panel = el('div', 'chat-panel');
panel.setAttribute('role', 'dialog');
panel.setAttribute('aria-labelledby', title.id);
panel.hidden = true;
panel.append(header, log, form);
document.body.append(launcher, panel);

// ----- messages -----
function withLinks(node: HTMLElement, text: string): void {
  for (const [i, part] of text.split(/(https?:\/\/[^\s<>"]+)/).entries()) {
    if (i % 2 === 0) {
      node.append(part);
      continue;
    }
    const url = part.replace(/[.,;:!?)\]]+$/, '');
    const link = el('a', '', url);
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener';
    if (link.matches(ORDER_LINK)) link.textContent = 'Upwork order page';
    if (link.hash === '#free-audit') {
      // The form is on this page: go to it instead of opening the page again.
      link.href = link.hash;
      link.target = '';
      link.textContent = 'free audit form';
      link.addEventListener('click', close);
    }
    node.append(link, part.slice(url.length));
  }
}

function show(message: Message): HTMLElement {
  const node = el('div', `chat-mensaje chat-${message.from}`);
  withLinks(node, message.text);
  log.append(node);
  log.scrollTop = log.scrollHeight;
  return node;
}

function add(...messages: Message[]): void {
  state.messages.push(...messages);
  save();
}

let suggestions: HTMLElement | null = null;
show({ from: 'assistant', text: GREETING });
state.messages.forEach(show);
if (state.messages.length === 0) {
  suggestions = el('div', 'chat-sugerencias');
  suggestions.append(...SUGGESTIONS.map((q) => button('chat-sugerencia', q, () => void send(q))));
  log.append(suggestions);
}

// ----- one turn -----
type Answer = { reply: string } | { error: string };

async function ask(message: string): Promise<Answer> {
  try {
    const response = await post(
      '/chat',
      { siteId: SITE_ID, sessionId: state.sessionId, message },
      { signal: AbortSignal.timeout(TIMEOUT_MS) },
    );
    const data = (await response.json()) as { reply?: unknown; error?: { code?: unknown } };
    if (response.ok && typeof data.reply === 'string') return { reply: data.reply };
    return { error: String(data.error?.code) };
  } catch {
    return { error: 'unreachable' };
  }
}

let busy = false;

async function send(raw: string): Promise<void> {
  const text = raw.trim();
  if (!text || busy) return;
  busy = true;
  sendButton.disabled = true;
  suggestions?.remove();
  suggestions = null;
  input.value = '';
  fitInput();
  count('chat');

  const question: Message = { from: 'visitor', text };
  const bubble = show(question);
  const typing = el('div', 'chat-mensaje chat-assistant chat-escribiendo', 'Writing…');
  log.append(typing);
  log.scrollTop = log.scrollHeight;

  let answer = await ask(text);
  if ('error' in answer && answer.error === 'session_limit') {
    // The Worker closes a conversation after a number of messages. Open another one and repeat the question.
    state.sessionId = newSessionId();
    const notice: Message = {
      from: 'notice',
      text: 'That conversation reached its limit, so this is a new one. The assistant no longer sees the messages above.',
    };
    bubble.before(show(notice));
    add(notice);
    answer = await ask(text);
  }
  typing.remove();

  if ('reply' in answer) {
    const reply: Message = { from: 'assistant', text: answer.reply };
    show(reply);
    // A long answer starts at the top of the panel instead of showing its end.
    log.scrollTop = bubble.offsetTop - log.offsetTop - 16;
    add(question, reply);
  } else {
    // Nothing was answered: give the text back so the visitor can send it again.
    bubble.remove();
    show({ from: 'notice', text: ERRORS[answer.error] ?? FALLBACK_ERROR });
    if (!input.value) input.value = text;
    fitInput();
  }
  busy = false;
  sendButton.disabled = false;
}

// ----- behaviour -----
function fitInput(): void {
  input.style.height = 'auto';
  input.style.height = `${input.scrollHeight + 2}px`;
}

let openedFrom: HTMLElement = launcher;

function open(from: HTMLElement): void {
  openedFrom = from;
  panel.hidden = false;
  launcher.hidden = true;
  fitInput();
  log.scrollTop = log.scrollHeight;
  input.focus();
}

function close(): void {
  panel.hidden = true;
  launcher.hidden = false;
  openedFrom.focus();
}

panel.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') close();
});
form.addEventListener('submit', (event) => {
  event.preventDefault();
  void send(input.value);
});
input.addEventListener('input', fitInput);
input.addEventListener('keydown', (event) => {
  if (event.key === 'Enter' && !event.shiftKey && !event.isComposing) {
    event.preventDefault();
    void send(input.value);
  }
});

// Buttons in the page that open the chat stay hidden until it exists.
for (const opener of document.querySelectorAll<HTMLElement>('[data-open-chat]')) {
  opener.hidden = false;
  opener.addEventListener('click', () => open(opener));
}
