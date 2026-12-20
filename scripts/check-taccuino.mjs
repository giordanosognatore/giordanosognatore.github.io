import assert from 'node:assert/strict';
import {mkdtempSync,cpSync,mkdirSync,writeFileSync,readFileSync,rmSync,existsSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {runInNewContext} from 'node:vm';
import {join} from 'node:path';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {parseArticle,renderMarkdown,loadArticles,articleAudio,audioDurationLabel,verifyArticleAudio} from './taccuino.mjs';
import {articleBooks,bookJournal} from './related-books.mjs';
import {shortlinks} from './shortlinks.mjs';
const fixture=(extra='',body='Un testo con **enfasi e *corsivo***.')=>`---\ntitle: "Prova"\ndate: 2026-10-10\ndescription: "Una descrizione & un dettaglio"\ncategory: taccuino\ntags:\n  - Scrittura\n${extra}---\n\n${body}\n`;
assert.equal(parseArticle(fixture(),'Caffè e libri.md').slug,'caffe-e-libri');
assert.equal(parseArticle(fixture(),'prova.md').showOnHome,true);
const narration=Buffer.from('test fixture, not a production MP3');
const hash=createHash('sha256').update(narration).digest('hex');
const voiceMeta=`audio: audio/prova.mp3\naudioDuration: 1056\naudioSha256: ${hash}\n`;
const voiced=parseArticle(fixture(voiceMeta),'prova.md');
assert.equal(voiced.audioDuration,1056);
assert.equal(voiced.body,parseArticle(fixture(),'prova.md').body);
assert.equal(audioDurationLabel(1),'1 secondo');
assert.equal(audioDurationLabel(60),'1 minuto');
assert.equal(audioDurationLabel(61),'1 minuto e 1 secondo');
assert.equal(audioDurationLabel(1056),'17 minuti e 36 secondi');
assert.equal(articleAudio(parseArticle(fixture(),'prova.md')),'');
assert.equal(articleAudio(voiced),'<div class="entry-audio"><p id="entry-audio-label">Lettura Vocale. 17 minuti e 36 secondi.</p><audio controls preload="none" aria-labelledby="entry-audio-label" src="../audio/prova.mp3"><a href="../audio/prova.mp3">Ascolta il file MP3</a></audio></div>');
for(const extra of [
 'audio: audio/prova.mp3\n',
 'audioDuration: 1056\n',
 voiceMeta.replace('audio/prova.mp3','https://example.test/a.mp3'),
 voiceMeta.replace('audio/prova.mp3','audio/../prova.mp3'),
 voiceMeta.replace('audio/prova.mp3','audio/altro.mp3'),
 voiceMeta.replace('1056','0'),
 voiceMeta.replace('1056','1.5'),
 voiceMeta.replace('1056','-1'),
 voiceMeta.replace(hash,'abc'),
 voiceMeta+'audio: audio/prova.mp3\n'
])assert.throws(()=>parseArticle(fixture(extra),'prova.md'));
assert.throws(()=>parseArticle(fixture(voiceMeta).replace('category: taccuino','category: comunicati-stampa'),'prova.md'));

assert.equal(parseArticle(fixture().replace('category: taccuino','category: comunicati-stampa'),'prova.md').showOnHome,false);
assert.equal(parseArticle(fixture('showOnHome: false\n'),'prova.md').showOnHome,false);
for(const source of [fixture('unknown: yes\n'),fixture('date: 2026-10-11\n'),fixture('showOnHome: yes\n'),fixture('slug: ../escape\n'),fixture().replace('2026-10-10','2026-02-30'),fixture().replace('category: taccuino','category: altro'),fixture('', '# Altro titolo')])assert.throws(()=>parseArticle(source,'prova.md'));
assert.deepEqual(parseArticle(fixture(),'prova.md').relatedBooks,[]);
assert.deepEqual(parseArticle(fixture('relatedBooks: []\n'),'prova.md').relatedBooks,[]);
const linked=parseArticle(fixture('relatedBooks:\n  - bestia\n  - sottutto\n'),'prova.md');
assert.deepEqual(linked.relatedBooks,['bestia','sottutto']);
assert.ok(articleBooks(linked).includes('I romanzi collegati a questo appunto'));
assert.ok(articleBooks(linked).includes('href="../il-dottor-sottutto.html"'));
assert.equal((articleBooks(linked).match(/Leggi l’estratto gratuito/g)||[]).length,1);
assert.equal(articleBooks(parseArticle(fixture(),'prova.md')),'');
assert.equal(bookJournal([parseArticle(fixture(),'prova.md')],'bestia'),'');
assert.equal(articleBooks({...linked,category:'comunicati-stampa'}),'');
assert.equal(bookJournal([{...linked,category:'comunicati-stampa'}],'bestia'),'');
for(const extra of ['relatedBooks: bestia\n','relatedBooks:\n  - sconosciuto\n','relatedBooks:\n  - ombre\n','relatedBooks:\n  - bestia\n  - bestia\n','relatedBooks: []\nrelatedBooks: []\n'])assert.throws(()=>parseArticle(fixture(extra),'prova.md'));
assert.throws(()=>parseArticle(fixture('relatedBooks:\n  - bestia\n').replace('category: taccuino','category: comunicati-stampa'),'prova.md'));
assert.equal(renderMarkdown('**enfasi e *corsivo***'),'<p><strong>enfasi e <em>corsivo</em></strong></p>');
assert.equal(renderMarkdown('**Lo *Spaccio* è una coincidenza.**'),'<p><strong>Lo <em>Spaccio</em> è una coincidenza.</strong></p>');
assert.equal(renderMarkdown('## Titolo\n\n### Dettaglio\n\n- uno\n- due\n\n> Una *citazione*.\n\n---'),'<h2>Titolo</h2>\n<h3>Dettaglio</h3>\n<ul><li>uno</li><li>due</li></ul>\n<blockquote><p>Una <em>citazione</em>.</p></blockquote>\n<hr>');
assert.equal(renderMarkdown('[Romanzo](l-immagine-della-bestia.html)'),'<p><a href="../l-immagine-della-bestia.html">Romanzo</a></p>');
const video=renderMarkdown('{{youtube:QiEbac4pcVE|Please Go On}}');
assert.ok(video.includes('src="https://www.youtube-nocookie.com/embed/QiEbac4pcVE"'));
assert.ok(video.includes('title="Please Go On" loading="lazy"'));
assert.ok(video.includes('referrerpolicy="strict-origin-when-cross-origin"'));
assert.ok(video.includes('<figcaption><a href="https://www.youtube.com/watch?v=QiEbac4pcVE">Please Go On</a></figcaption>'));
assert.equal((video.match(/<iframe\b/g)||[]).length,1);
const channelVideo=renderMarkdown('{{youtube:QiEbac4pcVE|Please Go On — [Count Grey Matter](https://www.youtube.com/@CountGreyMatter)}}');
assert.ok(channelVideo.includes('title="Please Go On — Count Grey Matter"'));
assert.ok(channelVideo.includes('<figcaption>Please Go On — <a href="https://www.youtube.com/@CountGreyMatter">Count Grey Matter</a> — <a href="https://www.youtube.com/watch?v=QiEbac4pcVE">Apri il video su YouTube</a></figcaption>'));
assert.throws(()=>renderMarkdown('{{youtube:QiEbac4pcVE|[Canale](javascript:alert)}}'));
assert.ok(!/<a\b[^>]*>[^<]*<a\b/.test(channelVideo),'Caption links must not be nested');
assert.ok(!/<img|<script/.test(video));
assert.ok(renderMarkdown('{{youtube:QiEbac4pcVE|Titolo "citato" & <script>}}').includes('Titolo &quot;citato&quot; &amp; &lt;script&gt;'));
assert.ok(renderMarkdown('{{youtube:QiEbac4pcVE|Un *video*}}').includes('>Un <em>video</em></a>'));
for(const invalid of ['{{youtube:short|Titolo}}','{{youtube:QiEbac4pcVE|}}','{{youtube:QiEbac4pcVE|   }}','{{youtube:QiEbac4pcVE|Titolo}','{{youtube:QiEbac4pcVE|Titolo}}extra','{{youtube:QiEbac4pcVE|{{Titolo}}}}'])assert.throws(()=>renderMarkdown(invalid),/YouTube/);
assert.equal(renderMarkdown('Prima\n\n{{youtube:QiEbac4pcVE|Please Go On}}\n\nDopo'),`<p>Prima</p>\n${video}\n<p>Dopo</p>`);
assert.equal(renderMarkdown('> «Prima battuta.»\n>\n> «Seconda battuta.»'),'<blockquote><p>«Prima battuta.»</p>\n<p>«Seconda battuta.»</p></blockquote>');
assert.ok(renderMarkdown('<script>alert("x")</script>').includes('&lt;script&gt;'));
assert.throws(()=>renderMarkdown('[click](javascript:alert)'));
assert.throws(()=>renderMarkdown('[click](//example.test)'));
// Execute the client menu against controlled DOM events.
const attributes={'aria-controls':'primary-navigation','aria-expanded':'false'};
const listeners={};let focused=false,insideNavigation=true;
const toggle={getAttribute:k=>attributes[k],setAttribute:(k,v)=>attributes[k]=v,focus:()=>{focused=true;},addEventListener:(k,fn)=>listeners['toggle:'+k]=fn};
const navigation={contains:()=>insideNavigation,addEventListener:(k,fn)=>listeners['nav:'+k]=fn};
const mobile={matches:true,addEventListener:(k,fn)=>listeners['media:'+k]=fn};
runInNewContext(readFileSync(new URL('../dist/assets/navigation.js',import.meta.url),'utf8'),{
 document:{querySelector:()=>toggle,getElementById:()=>navigation,addEventListener:(k,fn)=>listeners['doc:'+k]=fn},
 window:{matchMedia:query=>{assert.equal(query,'(max-width: 700px)');return mobile;}}
});
assert.equal(attributes['data-ready'],'true');
listeners['toggle:click']();assert.equal(attributes['aria-expanded'],'true');assert.equal(attributes['aria-label'],'Chiudi menu');
listeners['doc:keydown']({key:'Escape'});assert.equal(attributes['aria-expanded'],'false');assert.ok(focused);
listeners['toggle:click']();listeners['nav:click']({target:{closest:()=>true}});assert.equal(attributes['aria-expanded'],'false');
listeners['toggle:click']();insideNavigation=false;
listeners['doc:focusin']({target:toggle});assert.equal(attributes['aria-expanded'],'true','Focus on the toggle keeps the disclosure open');
insideNavigation=true;listeners['doc:focusin']({target:{}});assert.equal(attributes['aria-expanded'],'true','Tab within navigation keeps it open');
insideNavigation=false;focused=false;listeners['doc:focusin']({target:{}});
assert.equal(attributes['aria-expanded'],'false','Leaving navigation closes the non-modal disclosure');assert.equal(focused,false,'Do not steal focus from the newly focused control');
insideNavigation=true;
listeners['toggle:click']();mobile.matches=false;listeners['media:change']({matches:false});assert.equal(attributes['aria-expanded'],'false');
// Isolated build exercises future publishing with no edits to real content or dist.
const temp=mkdtempSync(join(tmpdir(),'taccuino-check-'));
try{
 const repo=new URL('../',import.meta.url);
 for(const path of ['scripts','dist','site.config.json','contenuti/autore','materiali/autore','materiali/social'])cpSync(new URL(path,repo),join(temp,path),{recursive:true});
 const dir=join(temp,'contenuti/taccuino');mkdirSync(dir,{recursive:true});
 const audioDir=join(temp,'dist/audio');
 mkdirSync(audioDir,{recursive:true});
 const audioRoot=new URL('file://'+join(temp,'dist')+'/');
 assert.throws(()=>verifyArticleAudio(voiced,audioRoot),/MP3 mancante/);
 writeFileSync(join(audioDir,'prova.mp3'),'wrong bytes');
 assert.throws(()=>verifyArticleAudio(voiced,audioRoot),/SHA-256/);
 writeFileSync(join(audioDir,'prova.mp3'),narration);
 verifyArticleAudio(voiced,audioRoot);
 const env={...process.env,SITE_URL:'https://example.test/anteprima',SITE_INDEXABLE:'false'};
 const run=()=>{for(const file of ['build.mjs','press.mjs','build-shortlinks.mjs','check.mjs'])execFileSync(process.execPath,[`scripts/${file}`],{cwd:temp,env,stdio:'pipe'});};
 const retired=['leggi-le-ombre-si-rivelano.html','downloads/le-ombre-si-rivelano.epub','downloads/le-ombre-si-rivelano.pdf'];
 for(const file of retired)writeFileSync(join(temp,'dist',file),'obsolete');
 run();
 for(const file of retired)assert.ok(!existsSync(join(temp,'dist',file)));
 assert.ok(!existsSync(join(temp,'dist/taccuino/giordano-bruno-un-altra-bestia.html')));
 assert.ok(!readFileSync(join(temp,'dist/l-immagine-della-bestia.html'),'utf8').includes('Dal taccuino: dentro e intorno al romanzo'));
 for(let n=1;n<=4;n++)writeFileSync(join(dir,`appunto-${n}.md`),fixture('relatedBooks:\n  - bestia\n').replace('2026-10-10',`2026-10-0${n}`));
 writeFileSync(join(dir,'escluso.md'),fixture('showOnHome: false\nrelatedBooks:\n  - sottutto\n'));
 writeFileSync(join(dir,'solo-tag.md'),fixture('showOnHome: false\n').replace('  - Scrittura','  - L’Immagine della Bestia'));
 writeFileSync(join(dir,'prova.md'),fixture(voiceMeta+'showOnHome: false\n'));
 writeFileSync(join(dir,'comunicato.md'),fixture().replace('category: taccuino','category: comunicati-stampa'));
 run();
 assert.ok(readFileSync(join(temp,'dist/taccuino/prova.html'),'utf8').includes('</header>'+articleAudio(voiced)+'<div class="entry-body">'));
 assert.ok(!readFileSync(join(temp,'dist/taccuino/appunto-4.html'),'utf8').includes('<audio'));
 let home=readFileSync(join(temp,'dist/index.html'),'utf8');
 assert.ok(!home.includes('href="taccuino/appunto-1.html"'));
 assert.ok(!home.includes('href="taccuino/escluso.html"'));
 assert.ok(!home.includes('href="taccuino/comunicato.html"'));
 const press=readFileSync(join(temp,'dist/press.html'),'utf8');
 const releaseSection=press.match(/<section class="journal-strip shell"><h2>Ultimi comunicati stampa<\/h2>(.*?)<\/section>/s)[1];
 assert.ok(releaseSection.includes('taccuino/comunicato.html'));
 assert.ok(!releaseSection.includes('taccuino/appunto-'));
 assert.ok(!readFileSync(join(temp,'dist/comunicati-stampa.html'),'utf8').includes('taccuino/appunto-'));
 const book=readFileSync(join(temp,'dist/l-immagine-della-bestia.html'),'utf8');
 for(const slug of ['appunto-4','appunto-3','appunto-2'])assert.ok(book.includes(`href="taccuino/${slug}.html"`));
 for(const slug of ['appunto-1','solo-tag','escluso','comunicato'])assert.ok(!book.includes(`href="taccuino/${slug}.html"`));
 assert.ok(book.indexOf('appunto-4.html')<book.indexOf('appunto-3.html'));
 const sottutto=readFileSync(join(temp,'dist/il-dottor-sottutto.html'),'utf8');
 assert.ok(sottutto.includes('href="taccuino/escluso.html"'));
 assert.ok(!sottutto.includes('taccuino/appunto-'));
 for(const slug of ['solo-tag','comunicato'])assert.ok(!readFileSync(join(temp,`dist/taccuino/${slug}.html`),'utf8').includes('class="entry-books"'));
 const linkedPage=readFileSync(join(temp,'dist/taccuino/appunto-4.html'),'utf8');
 assert.ok(linkedPage.includes('</div><aside class="entry-books"'));
 assert.ok(linkedPage.includes('href="../l-immagine-della-bestia.html#estratto-gratuito"'));
 const snapshots=['index.html','autore.html','feed.xml','sitemap.xml','le-ombre-si-rivelano.html','l-immagine-della-bestia.html','taccuino/appunto-4.html',...shortlinks.map(({id})=>`s/${id}/index.html`)].map(f=>[f,readFileSync(join(temp,'dist',f),'utf8')]);
 run();for(const [f,content] of snapshots)assert.equal(readFileSync(join(temp,'dist',f),'utf8'),content);
 rmSync(join(dir,'comunicato.md'));
 writeFileSync(join(dir,'prova.md'),fixture('showOnHome: false\n'));run();
 assert.ok(!readFileSync(join(temp,'dist/taccuino/prova.html'),'utf8').includes('<audio'));
 assert.ok(!existsSync(join(temp,'dist/comunicati-stampa.html')));
 assert.ok(!existsSync(join(temp,'dist/taccuino/comunicato.html')));
 writeFileSync(join(dir,'appunto-4.md'),fixture());run();
 assert.ok(!readFileSync(join(temp,'dist/taccuino/appunto-4.html'),'utf8').includes('class="entry-books"'));
 assert.ok(!readFileSync(join(temp,'dist/l-immagine-della-bestia.html'),'utf8').includes('taccuino/appunto-4.html'));
 for(let n=1;n<=3;n++)rmSync(join(dir,`appunto-${n}.md`));run();
 assert.ok(!readFileSync(join(temp,'dist/l-immagine-della-bestia.html'),'utf8').includes('Dal taccuino: dentro e intorno al romanzo'));
 writeFileSync(join(dir,'duplicato.md'),fixture('slug: appunto-4\n'));
 assert.throws(()=>loadArticles(new URL('file://'+dir+'/')),/Slug duplicato/);
}finally{rmSync(temp,{recursive:true,force:true});}
console.log('PASS: Markdown/front matter, escaping, categories, Home selection, optional audio metadata, integrity, rendering/removal, explicit book associations, related section limits/cleanup, empty archives, preview/subpath, menu events and deterministic build.');
