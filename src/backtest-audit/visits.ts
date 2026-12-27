// Anonymous counters: one view, one chat and one click to Upwork per tab at most. The Worker stores a day,
// a source and a number. TradingView opens the signature link without a referrer, so the link carries ?tv.
import { SITE_ID, post, readTab, writeTab } from './api.ts';

const SOURCE_KEY = 'backtest-audit:source';
export const ORDER_LINK = 'a[href*="upwork.com/services/product/"]';
const sent = new Set<string>();

if (readTab(SOURCE_KEY) === null) {
  writeTab(SOURCE_KEY, new URLSearchParams(location.search).has('tv') ? 'tv' : 'other');
}

export function visitSource(): string {
  return readTab(SOURCE_KEY) ?? (new URLSearchParams(location.search).has('tv') ? 'tv' : 'other');
}

export function count(event: 'view' | 'chat' | 'order'): void {
  const key = `backtest-audit:counted:${event}`;
  if (sent.has(event) || readTab(key) !== null) return;
  sent.add(event);
  writeTab(key, '1');
  // keepalive lets the request finish while the browser leaves for Upwork. A lost count is not worth an error.
  post('/visit', { siteId: SITE_ID, source: visitSource(), event }, { keepalive: true }).catch(() => {});
}

count('view');

// Covers the order button and any order link the assistant writes. A middle click arrives as auxclick.
function onLinkClick(event: MouseEvent): void {
  if (event.button > 1) return;
  if (event.target instanceof Element && event.target.closest(ORDER_LINK)) count('order');
}
document.addEventListener('click', onLinkClick);
document.addEventListener('auxclick', onLinkClick);
