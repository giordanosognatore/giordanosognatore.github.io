import {bestiaFormats} from './formats.mjs';

// Shared identities for book pages and explicit Taccuino associations.
export const books=[
 {id:'bestia',route:'l-immagine-della-bestia.html',title:'L’Immagine della Bestia',status:'DISPONIBILE',genre:'Thriller geopolitico fantascientifico',credit:'con Ada Vesper',amazonUrl:bestiaFormats.amazon,width:671,height:1003,desc:'Una pace possibile. Un’intelligenza capace di vedere più lontano. E la responsabilità, tutta umana, di decidere fin dove affidarsi.',sampleAnchor:'estratto-gratuito'},
 {id:'sottutto',asset:'dottor-sottutto',route:'il-dottor-sottutto.html',title:'Il Dottor Sottutto',status:'IN ARRIVO',genre:'Mystery thriller',credit:'con Ada Vesper',width:720,height:1080,desc:'Milano, 2011. Una serie di morti, un soprannome costruito dalla stampa e un giornalista deciso a verificare i fatti dietro quel nome.'}
];

export const ombrePage='le-ombre-si-rivelano.html';
const ombreDebut={route:ombrePage,title:'Le Ombre Si Rivelano',genre:'Thriller distopico'};
export const bibliography=[books[0],ombreDebut,books[1]];
