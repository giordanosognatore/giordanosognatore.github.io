import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';

// Approved, immutable source: giordanosognatore/bestia at this commit.
export const sourceCommit='0d58cfc5db0ab5a2ac15288baf95abcde4206a68';
export const estrattoAssets=[
 {format:'EPUB',source:'produzione/prove/Bestia_Atto_I_Estratto_gratuito_1.7.0.epub',publicPath:'downloads/l-immagine-della-bestia-atto-i-estratto-gratuito.epub',size:6531584,gitBlob:'bb47aec10ac61dbaaaddbedf32e01bd7e4cb9a12',sha256:'99f8865c2858b09ff149d31f54e3b7a4b7297e19f8c312dbbe540dab53e7a6ac'},
 {format:'PDF',source:'produzione/prove/Bestia_Atto_I_Estratto_gratuito_1.7.0.pdf',publicPath:'downloads/l-immagine-della-bestia-atto-i-estratto-gratuito.pdf',size:13353960,gitBlob:'63f3c14046f54ed9cf91699167e202c8f9733b3c',sha256:'c8da769271caf901bf5a6ab20e09e39801dcb9557e0a4a48970b2334b2cd7fe8'}
];

export function verifyEstratto(bytes,asset){
 assert.equal(bytes.length,asset.size,`${asset.format}: dimensione inattesa`);
 assert.equal(createHash('sha256').update(bytes).digest('hex'),asset.sha256,`${asset.format}: SHA-256 inatteso`);
 assert.equal(createHash('sha1').update(`blob ${bytes.length}\0`).update(bytes).digest('hex'),asset.gitBlob,`${asset.format}: SHA Git inatteso`);
}
