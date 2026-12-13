// Chooser at /supabase-rls/: sends the visitor to the page in their language.
// Keeps the query string and hash so campaign parameters survive the redirect.
import { PAGE_PATH, browserLanguages, pickLang, readStoredLang } from './lang.ts';

const lang = pickLang(readStoredLang(), browserLanguages());
window.location.replace(PAGE_PATH[lang] + window.location.search + window.location.hash);
