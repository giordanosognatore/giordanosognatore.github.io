import {mkdirSync, readFileSync, rmSync, writeFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {resolveShortlinks, shortlinkHtml} from './shortlinks.mjs';

const root = resolve('dist');
const {url: canonicalUrl} = JSON.parse(readFileSync('site.config.json', 'utf8'));
const links = resolveShortlinks({root, canonicalUrl, siteUrl: process.env.SITE_URL || canonicalUrl});

rmSync(resolve(root, 's'), {recursive: true, force: true});
for (const link of links) {
 const directory = resolve(root, 's', String(link.id));
 mkdirSync(directory, {recursive: true});
 writeFileSync(resolve(directory, 'index.html'), shortlinkHtml(link));
}
console.log(`Built ${links.length} shortlink pages.`);
