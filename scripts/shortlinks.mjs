import {statSync, readFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {books} from './books.mjs';
import {sampleRoute} from './epub-sample.mjs';
import {bestiaFormats} from './formats.mjs';
import {anima, bestiaBooktrailer, telegram} from './site-links.mjs';
import {escapeHtml} from './taccuino.mjs';

// Keep every allocated ID in order. A null destination permanently reserves a retired ID.
export const shortlinks = [
 {id: 1, description: 'Bestia — pagina del romanzo', destination: books.find(book => book.id === 'bestia').route},
 {id: 2, description: 'Bestia — estratto gratuito', destination: sampleRoute},
 {id: 3, description: 'Bestia — Amazon', destination: bestiaFormats.amazon},
 {id: 4, description: 'Bestia — Google Play Libri', destination: bestiaFormats.ebook},
 {id: 5, description: 'Bestia — audiolibro gratuito', destination: bestiaFormats.audiobook},
 {id: 6, description: 'Canale Telegram ufficiale', destination: telegram},
 {id: 7, description: 'La promessa — booktrailer', destination: bestiaBooktrailer},
 {id: 8, description: anima.title, destination: anima.route},
];

const siteBase = url => new URL(url.replace(/\/?$/, '/'));
const hostname = url => url.hostname.replace(/\.$/, '');
const isFile = path => statSync(path, {throwIfNoEntry: false})?.isFile();

export function resolveShortlinks({root, siteUrl, canonicalUrl}, entries = shortlinks) {
 const base = siteBase(siteUrl);
 const canonical = siteBase(canonicalUrl);
 const seen = new Set();

 return entries.map(({id, description, destination}, index) => {
  if (!Number.isSafeInteger(id) || id < 1) throw new Error(`Invalid shortlink ID: ${id}`);
  if (seen.has(id)) throw new Error(`Duplicate shortlink ID: ${id}`);
  if (id !== index + 1) throw new Error(`Shortlink IDs must be consecutive and ordered: ${id}`);
  seen.add(id);
  if (typeof description !== 'string' || !description.trim()) throw new Error(`Shortlink ${id}: missing description`);
  if (destination === null) return {id, description, href: null};

  const invalid = () => new Error(`Shortlink ${id}: invalid destination ${destination}`);
  if (typeof destination !== 'string' || !destination || /[\s\p{Cc}\\]|%(?![\da-f]{2})/iu.test(destination)) throw invalid();
  let url;
  let path;
  if (/^https:\/\/[^/?#]+/i.test(destination)) {
   url = URL.parse(destination);
   if (!url || url.protocol !== 'https:' || url.username || url.password) throw invalid();

   // Recognize links to this deployment and to the public site, including aliases for /s/.
   const local = [base, canonical].find(site => hostname(site) === hostname(url) && url.pathname.startsWith(site.pathname));
   if (!local) return {id, description, href: url.href};
   path = url.pathname.slice(local.pathname.length);
  } else {
   path = destination.split(/[?#]/, 1)[0];
   url = new URL(destination, base);
  }

  if (/%2f/i.test(path)) throw invalid();
  const decoded = decodeURIComponent(path);
  const segments = decoded.replace(/\/$/, '').split('/');
  if (decoded && segments.some(segment => !/^[\w.-]+$/.test(segment) || segment === '.' || segment === '..')) throw invalid();
  if (segments[0].toLowerCase() === 's') throw new Error(`Shortlink ${id}: circular redirects or chains in /s/ are forbidden`);
  const file = resolve(root, decoded);
  const target = !decoded.endsWith('/') && isFile(file) ? file : resolve(file, 'index.html');
  if (!isFile(target)) throw new Error(`Shortlink ${id}: missing internal destination ${destination}`);
  if (url.hash && target.endsWith('.html')) {
   const fragment = escapeHtml(decodeURIComponent(url.hash.slice(1)));
   const ids = [...readFileSync(target, 'utf8').matchAll(/\sid=(["'])(.*?)\1/g)].map(match => match[2]);
   if (!ids.includes(fragment)) throw new Error(`Shortlink ${id}: missing internal fragment ${url.hash}`);
  }
  return {id, description, href: `${base.pathname}${path}${url.search}${url.hash}`};
 });
}

// Inline the minimal site theme before refresh; never wait on an external stylesheet.
export function shortlinkHtml({description, href}) {
 const title = escapeHtml(description);
 const url = escapeHtml(href);
 return `<!doctype html>
<html lang="it">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex, nofollow">
  <meta name="color-scheme" content="dark">
  <meta name="theme-color" content="#111412">
  <title>${title}</title>
  <style>
    html{color-scheme:dark;background:#111412;color:#eeeae0;font:100%/1.7 Arial,Helvetica,sans-serif}
    body{margin:0;padding:clamp(1rem,5vw,3.5rem);overflow-wrap:anywhere}
    h1{margin:0 0 .75rem;font:400 clamp(1.5rem,4vw,2rem)/1.2 Georgia,'Times New Roman',serif}
    p{margin:0}
    a{color:#ceb38a;text-underline-offset:.2em}
    a:focus-visible{outline:2px solid #ceb38a;outline-offset:4px}
  </style>
${href ? `  <meta http-equiv="refresh" content="0; url=${url}">\n` : ''}</head>
<body>
  <main>
    <h1>${title}</h1>
    <p>${href ? `<a href="${url}">Vai a ${title}</a>` : 'Questo collegamento breve è stato dismesso.'}</p>
  </main>
</body>
</html>
`;
}
