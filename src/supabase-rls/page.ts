// Behaviour shared by /en/supabase-rls/ and /es/supabase-rls/. The content lives in the
// HTML; this module only remembers the language choice, shows the Spanish notice on the
// English page, and loads the self-check SQL with its Copy button. All user-facing strings
// come from data attributes in each page's HTML.
import './page.css';
import { browserLanguages, isLang, pickLang, readStoredLang, storeLang } from './lang.ts';

const SQL_URL = '/supabase-rls/rls-self-check.sql';

// EN | ES toggle and the notice link: the href navigates, this only remembers the choice.
for (const link of document.querySelectorAll<HTMLAnchorElement>('a[data-set-lang]')) {
  link.addEventListener('click', () => {
    const lang = link.dataset.setLang;
    if (isLang(lang)) storeLang(lang);
  });
}

// English page only: a Spanish browser with no stored choice sees a notice. Never a redirect.
const notice = document.querySelector<HTMLElement>('[data-es-notice]');
if (notice && !isLang(readStoredLang()) && pickLang(null, browserLanguages()) === 'es') {
  notice.hidden = false;
  notice.querySelector('[data-dismiss]')?.addEventListener('click', () => {
    storeLang('en');
    notice.hidden = true;
  });
}

const code = document.querySelector<HTMLElement>('[data-sql-code]');
const copyButton = document.querySelector<HTMLButtonElement>('[data-sql-copy]');
const status = document.querySelector<HTMLElement>('[data-sql-status]');

async function loadSql(): Promise<void> {
  if (!code || !copyButton || !status) return;
  try {
    const response = await fetch(SQL_URL);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    code.textContent = await response.text();
    copyButton.disabled = false;
  } catch {
    code.textContent = '';
    status.textContent = status.dataset.loadError ?? '';
  }
}

function selectCode(): void {
  if (!code) return;
  const range = document.createRange();
  range.selectNodeContents(code);
  const selection = window.getSelection();
  selection?.removeAllRanges();
  selection?.addRange(range);
}

copyButton?.addEventListener('click', async () => {
  if (!code || !status) return;
  const label = copyButton.dataset.label ?? copyButton.textContent ?? '';
  try {
    await navigator.clipboard.writeText(code.textContent ?? '');
    copyButton.textContent = copyButton.dataset.copied ?? label;
    status.textContent = '';
  } catch {
    // Clipboard blocked: select the script so Ctrl+C / Cmd+C works.
    selectCode();
    status.textContent = copyButton.dataset.failed ?? '';
  }
  window.setTimeout(() => {
    copyButton.textContent = label;
  }, 2000);
});

void loadSql();
