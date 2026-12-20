import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {resolveShortlinks, shortlinkHtml} from './shortlinks.mjs';

export function checkShortlinks({root, siteUrl, canonicalUrl}, files) {
 const options = {root, siteUrl, canonicalUrl};
 const links = resolveShortlinks(options);
 const prefix = new URL(siteUrl).pathname.replace(/\/$/, '');
 const site = file => readFileSync(resolve(root, file), 'utf8');

 // Keep the self-contained redirect theme aligned with the site's palette.
 const css = site('assets/site.css');
 const color = name => {
  const match = css.match(new RegExp(`--${name}:([^;]+);`));
  assert.ok(match, `Missing site color: ${name}`);
  return match[1];
 };
 const checkTheme = page => {
  assert.ok(page.includes('<meta name="color-scheme" content="dark">'));
  assert.ok(page.includes(`<meta name="theme-color" content="${color('bg')}">`));
  const style = page.match(/<style>([\s\S]*?)<\/style>/);
  assert.ok(style, 'Missing inline shortlink theme');
  const redirect = page.indexOf('<meta http-equiv="refresh"');
  assert.ok(redirect === -1 || style.index < redirect, 'Apply theme before refresh');
  assert.ok(style[1].includes(`html{color-scheme:dark;background:${color('bg')};color:${color('ink')};`));
  assert.ok(style[1].includes(`a{color:${color('gold')};`));
  assert.match(style[1], /Arial,Helvetica,sans-serif/);
  assert.match(style[1], /Georgia,'Times New Roman',serif/);
  assert.doesNotMatch(style[1], /@import|url\s*\(/i);
 };

 assert.deepEqual(files.sort(), links.map(({id}) => `s/${id}/index.html`).sort());
 for (const {id, href} of links) {
  const page = site(`s/${id}/index.html`);
  checkTheme(page);
  assert.match(page, /<html lang="it">/);
  assert.match(page, /<meta name="robots" content="noindex, nofollow">/);
  assert.match(page, /<main>\s*<h1>[^<]+<\/h1>/);
  assert.doesNotMatch(page, /<(?:script|iframe|form|img|link)\b/i);
  const refresh = page.match(/<meta http-equiv="refresh" content="0; url=([^"]+)">/);
  const fallback = page.match(/<a href="([^"]+)">Vai a [^<]+<\/a>/);
  if (href === null) {
   assert.equal(refresh, null);
   assert.equal(fallback, null);
   assert.match(page, /è stato dismesso/);
   continue;
  }
  assert.ok(refresh && fallback, `Shortlink ${id}: missing immediate refresh or fallback link`);
  assert.equal((page.match(/http-equiv=/gi) || []).length, 1);
  assert.equal(refresh[1], fallback[1]);
  assert.equal(refresh[1].replace(/&(?:amp|lt|gt|quot|#39);/g, entity => ({
   '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"', '&#39;': "'",
  })[entity]), href);
  for (const suffix of ['', '/', '/index.html', '?url=https://example.invalid/']) {
   const request = new URL(`${prefix}/s/${id}${suffix}`, siteUrl);
   assert.equal(new URL(href, request).href, new URL(href, siteUrl).href);
  }
 }
 for (const file of ['sitemap.xml', 'feed.xml']) {
  assert.doesNotMatch(site(file), /\/s\/\d+(?=[/?#<"'\s]|$)/, `${file}: unexpected shortlink`);
 }

 const entry = (destination, id = 1) => ({id, description: 'Verifica', destination});
 for (const id of [0, -1, 1.5, '1', Number.MAX_SAFE_INTEGER + 1]) {
  assert.throws(() => resolveShortlinks(options, [entry(null, id)]), /Invalid shortlink ID/);
 }
 assert.throws(() => resolveShortlinks(options, [entry(null), entry(null)]), /Duplicate shortlink ID/);
 assert.throws(() => resolveShortlinks(options, [entry(null, 2)]), /consecutive/);
 for (const destination of ['http://example.test/', 'javascript:alert(1)', '//example.test/', '../index.html', 'https://u:p@example.test/', 'https://example.test/%zz', 'taccuino%2findex.html']) {
  assert.throws(() => resolveShortlinks(options, [entry(destination)]), /invalid destination/);
 }
 for (const destination of ['s/1', 's/2/index.html?url=x', `${siteUrl}/%73/1/`, `${canonicalUrl}/s/1`]) {
  assert.throws(() => resolveShortlinks(options, [entry(destination)]), /circular redirects/);
 }
 assert.throws(() => resolveShortlinks(options, [entry('non-esiste.html')]), /missing internal destination/);
 assert.throws(() => resolveShortlinks(options, [entry('index.html#non-esiste')]), /missing internal fragment/);
 assert.equal(resolveShortlinks(options, [entry('index.html?x=1&y=2#romanzi')])[0].href, `${prefix}/index.html?x=1&y=2#romanzi`);
 const retired = resolveShortlinks(options, [entry(null)])[0];
 assert.equal(retired.href, null);
 const retiredPage = shortlinkHtml(retired);
 checkTheme(retiredPage);
 assert.match(retiredPage, /è stato dismesso/);
 assert.doesNotMatch(retiredPage, /http-equiv=|<a href=/i);
 console.log(`PASS: ${links.length} shortlinks, static HTML and inline theme, prefix, destinations, retired and invalid entries, discovery exclusions.`);
}
