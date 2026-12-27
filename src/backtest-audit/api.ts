// Calls to the agente-consultas Worker, shared by the assistant and the page counters.
const API: string = import.meta.env.VITE_ASSISTANT_API ?? 'https://agente-consultas.guille-mustafa.workers.dev';
export const SITE_ID = 'backtest-audit';

// sessionStorage throws when the browser blocks site data; the page must work without it.
export function readTab(key: string): string | null {
  try {
    return sessionStorage.getItem(key);
  } catch {
    return null;
  }
}

export function writeTab(key: string, value: string): void {
  try {
    sessionStorage.setItem(key, value);
  } catch {
    /* blocked or full: go on without it */
  }
}

// A text body, or a blob without a type, keeps this a simple request, so the browser sends no preflight.
export function post(path: string, body: object, init: RequestInit = {}): Promise<Response> {
  return fetch(API + path, { ...init, method: 'POST', body: body instanceof Blob ? body : JSON.stringify(body) });
}
