# Le Ombre Si Rivelano — sospensione della distribuzione

L’edizione corrente è ritirata dal catalogo promozionale e dalla distribuzione sul sito. La scheda storica `le-ombre-si-rivelano.html` conserva la comunicazione approvata dall’autore e il rapporto narrativo con *L’Immagine della Bestia*. La citazione biografica resta nella pagina Autore e in Press.

La build elimina `leggi-le-ombre-si-rivelano.html`, `downloads/le-ombre-si-rivelano.epub` e `downloads/le-ombre-si-rivelano.pdf` dall’output anche in un checkout con derivati obsoleti. Questi URL rispondono con la 404 dell’hosting. La sitemap conserva la sola scheda storica. L’ID `ombre` è rimosso dalle associazioni promozionali del Taccuino. I corpi degli articoli approvati riportano il loro contesto originario.

## Distribuzione precedente

La distribuzione approvata in precedenza comprendeva lettura HTML, EPUB e PDF. I derivati, l’importatore e le verifiche di quella pubblicazione sono conservati nella storia Git del sito. I manoscritti originali restano nel repository narrativo.

## Fonti e provenienza

Repository sorgente `giordanosognatore/ombre`, commit `ab366df9e25a32898bd2c95f549eaa8e707d2b20`, letto senza modifiche:

| Sorgente | SHA-256 |
| --- | --- |
| `pages/export/Le Ombre Si Rivelano.epub` | `b8eaf7a646c3638bd0f3b9bdcab14c12da36bea3919e68a0f0054e06c6fcb87a` |
| `pages/export/Le Ombre Si Rivelano.pdf` | `02c8a9a30eb7ff8dc121bfc3ad3ad3f66d96b33d688e4b18ab88cc877940cab8` |

Il confronto preliminare con il DOCX incorporato in `kdp/Le Ombre Si Rivelano.kpf` ha verificato la corrispondenza del frontespizio/dedica/introduzione e del testo dal Prologo a “L’autore”, normalizzando spazi, Unicode NFC e separazione dei capilettera. L’indice DOCX contiene i numeri di pagina. Anche il testo dal Prologo alla fine dell’EPUB KDP corrisponde; quell’EPUB ha però un diverso frontespizio e un sommario collocato diversamente. Non è stato interpretato il documento binario Pages né il database KDF: non si afferma una verifica integrale di quei formati.

EPUBCheck **5.3.0** sull’originale: zero errori/warning, quattro `INFO RSC-004` per i font Charter con offuscamento IDPF; non è DRM del testo. Sull’EPUB adattato: **zero errori, warning e INFO**.

## Adattamenti, non riscritture

Il precedente importatore manuale `scripts/import-ombre-assets.py` usa soltanto la libreria standard Python 3; non è una dipendenza della build o della CI. Prima di scrivere verifica entrambi gli SHA-256. Ricostruisce un EPUB reflowable deterministico esclusivamente dai sorgenti approvati:

- mantiene frontespizio, dedica, introduzione, indice, Prologo, 18 capitoli, epilogo, riflessioni finali e autore, nell’ordine originale;
- conserva testo, paragrafi non vuoti, interruzioni di riga e corsivi/grassetti, ricavati dagli stili Pages;
- sostituisce i 23 capilettera grafici con la lettera reale già presente nell’XHTML; non perde né duplica iniziali;
- elimina paragrafi vuoti di spaziatura e ancore vuote di impaginazione; rimuove il solo carattere segnaposto oggetto U+FFFC dell’intestazione dell’indice;
- trasforma le intestazioni in titoli semantici e conserva i collegamenti dell’indice;
- elimina font, offuscamento dei font, JavaScript vuoto, eventi `onload`, stili di posizionamento, UUID Pages e metadati applicativi;
- ricrea metadati minimi: autore **Giordano Sognatore**, titolo, italiano, diritti riservati, nuovo identificatore tecnico e data di modifica costante;
- conserva tutti i pixel della copertina PNG dentro l’EPUB, rimuovendo i chunk accessori, compresi EXIF, testo e profili colore. Il solo derivato web è WebP 640 × 990, senza metadati: rimuove 8 px per lato della cornice chiara esterna e riporta l’immagine alle dimensioni previste dal layout;
- copia il PDF originale **byte per byte**. PDFKit ed ExifTool non hanno rilevato metadati autore privati: il `Creator` identifica Pages. Le 25 annotazioni PDF sono collegamenti, senza autori di annotazione privati. Non è una nuova impaginazione o un PDF con copertina aggiunta.

La gratuità non introduce una licenza libera: i diritti sui testi e sulle immagini rimangono riservati.
