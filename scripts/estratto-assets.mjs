import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';

// Each asset records its approval commit in giordanosognatore/bestia.
export const estrattoAssets=[
 {format:'EPUB',sourceCommit:'0d58cfc5db0ab5a2ac15288baf95abcde4206a68',source:'produzione/prove/Bestia_Atto_I_Estratto_gratuito_1.7.0.epub',publicPath:'downloads/l-immagine-della-bestia-atto-i-estratto-gratuito.epub',size:6531584,gitBlob:'bb47aec10ac61dbaaaddbedf32e01bd7e4cb9a12',sha256:'99f8865c2858b09ff149d31f54e3b7a4b7297e19f8c312dbbe540dab53e7a6ac'},
 {format:'PDF',sourceCommit:'70d176a829b58a47bfcbe948b4b518f178e3282c',source:'produzione/prove/Bestia_Atto_I_Estratto_gratuito_1.7.0.pdf',publicPath:'downloads/l-immagine-della-bestia-atto-i-estratto-gratuito.pdf',size:13354538,gitBlob:'f2581a19dba466770e780cd67989b1926eaccbe7',sha256:'90968c6fba4bffaa6e2e47ee134a9f784bc06bbdcc4cbb604043d182249a5e00'}
];

export function verifyEstratto(bytes,asset){
 assert.equal(bytes.length,asset.size,`${asset.format}: dimensione inattesa`);
 assert.equal(createHash('sha256').update(bytes).digest('hex'),asset.sha256,`${asset.format}: SHA-256 inatteso`);
 assert.equal(createHash('sha1').update(`blob ${bytes.length}\0`).update(bytes).digest('hex'),asset.gitBlob,`${asset.format}: SHA Git inatteso`);
}
