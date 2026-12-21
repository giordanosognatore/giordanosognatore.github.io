import {anima} from './site-links.mjs';
import {escapeHtml} from './taccuino.mjs';

export const socialCards = Object.freeze({
 anima: {path:anima.thumbnail, alt:anima.title, type:'image/webp', width:2048, height:1152},
 site: {path:'assets/social-sito.jpg', alt:'Giordano Sognatore — romanzi, tecnologia, potere e libertà'},
 bestia: {path:'assets/social-bestia.jpg', alt:'L’Immagine della Bestia — Giordano Sognatore con Ada Vesper, con la copertina del romanzo'},
 sottutto: {path:'assets/social-sottutto.jpg', alt:'Il Dottor Sottutto — romanzo in arrivo di Giordano Sognatore con Ada Vesper, copertina provvisoria'}
});

export function socialMetadata(origin, file) {
 const key=file===anima.route?'anima':['l-immagine-della-bestia.html','estratto-l-immagine-della-bestia.html'].includes(file)?'bestia':file==='il-dottor-sottutto.html'?'sottutto':'site';
 const card=socialCards[key];
 const url=escapeHtml(`${origin}/${card.path}`);
 const alt=escapeHtml(card.alt);
 return `<meta property="og:image" content="${url}"><meta property="og:image:type" content="${card.type??'image/jpeg'}"><meta property="og:image:width" content="${card.width??1200}"><meta property="og:image:height" content="${card.height??630}"><meta property="og:image:alt" content="${alt}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${url}"><meta name="twitter:image:alt" content="${alt}">`;
}
