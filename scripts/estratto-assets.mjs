import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';

// Approved, immutable source: giordanosognatore/bestia at this commit.
export const sourceCommit='91a40f3b8c529f0825705709f3e3c1d56a5b0e82';
export const estrattoAssets=[
 {format:'EPUB',source:'produzione/prove/Bestia_Atto_I_Estratto_gratuito_1.6.8.epub',publicPath:'downloads/l-immagine-della-bestia-atto-i-estratto-gratuito.epub',size:2607893,gitBlob:'6986660e32b9f4b99598679481553f934e4e7426',sha256:'771d884bb53a7abb375567b5b3b0a83427f19435848e2a977e285f19067b0ff8'},
 {format:'PDF',source:'produzione/prove/Bestia_Atto_I_Estratto_gratuito_1.6.8.pdf',publicPath:'downloads/l-immagine-della-bestia-atto-i-estratto-gratuito.pdf',size:11614875,gitBlob:'da5d4c94898358323962ef8683c8807826cc710f',sha256:'4972a470214a2e537cd1a006f047f8dc8f064c41467ac9eff826f249333c4a00'}
];

export function verifyEstratto(bytes,asset){
 assert.equal(bytes.length,asset.size,`${asset.format}: dimensione inattesa`);
 assert.equal(createHash('sha256').update(bytes).digest('hex'),asset.sha256,`${asset.format}: SHA-256 inatteso`);
 assert.equal(createHash('sha1').update(`blob ${bytes.length}\0`).update(bytes).digest('hex'),asset.gitBlob,`${asset.format}: SHA Git inatteso`);
}
