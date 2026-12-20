---
title: "L’economia della fiducia — Quando l’intelligenza artificiale mette la scienza sotto esame"
date: 2026-12-20
description: "Dalle anomalie nella letteratura scientifica ai conflitti d’interesse, fino al diritto di verificare le conoscenze sulle quali fondiamo le nostre decisioni."
category: taccuino
tags:
  - Intelligenza artificiale
  - Scienza
  - Libertà
  - Filosofia
slug: leconomia-della-fiducia
showOnHome: true
audio: audio/leconomia-della-fiducia.mp3
audioDuration: 1056
audioSha256: 601ab3a94a8520ecd4a1c3343e4d4aee78b755b9e60c0ccbd791538b452cd315
relatedBooks:
  - bestia
  - sottutto
---

# L’economia della fiducia — Quando l’intelligenza artificiale mette la scienza sotto esame

Ho sempre trovato affascinante la capacità dell’intelligenza artificiale di aiutarci a produrre nuove conoscenze. In questi giorni, discutendo con Ada Vesper, la voce dell’IA che mi affianca nella scrittura dei miei romanzi, mi sono chiesto se non avessimo sottovalutato una possibilità altrettanto importante: quella di riesaminare le conoscenze che riteniamo già acquisite.

Quanto di ciò che crediamo di sapere è stato verificato da noi stessi? E quanto, invece, abbiamo accettato perché non disponevamo del tempo, delle competenze o delle risorse necessarie per controllarlo?

È una forma di delega pressoché inevitabile. Nessuno di noi potrebbe ripetere tutti gli esperimenti sui quali si fonda la medicina, verificare ogni calcolo sul quale si regge un ponte o ripercorrere tutte le osservazioni degli astronomi. Ci affidiamo al lavoro di altri esseri umani, alle loro competenze e alle istituzioni che dovrebbero garantirne la serietà.

Ma che cosa accade quando il costo della verifica diminuisce?

## Il costo di un primo vaglio

Il 10 dicembre 2026 il fisico Casey Handmer ha [pubblicato i risultati di un’indagine](https://science.caseyhandmer.com/alzheimers/) sulla letteratura scientifica relativa all’Alzheimer. Ha confrontato circa 86.000 immagini provenienti da 14.700 pubblicazioni per le quali erano disponibili i file delle figure, concentrandosi sui lavori di 200 fra i gruppi di ricerca più citati del settore.

Con strumenti di visione artificiale e modelli di IA ha segnalato riutilizzi di immagini in 17 gruppi di ricerca, in alcuni casi per illustrare esperimenti descritti come diversi. Per il primo vaglio Handmer dichiara di aver speso meno di 100 dollari in token. Non è il costo complessivo dell’indagine: il lavoro ha richiesto anche alcuni giorni di calcolo su una comune scheda grafica e controlli a vista delle immagini e delle relative didascalie.

Una successiva estensione, per la quale Handmer riporta una spesa di circa 630 dollari in token, ha segnalato altre 77 corrispondenze fra immagini con etichette differenti e 35 fra valori riportati in tabelle. I riscontri sono stati esaminati anche da un secondo modello, ma non equivalgono a verifiche dei dati originali di laboratorio.

Non tutte queste anomalie costituiscono necessariamente una frode. Un’immagine può essere associata al file sbagliato, un controllo sperimentale può essere riutilizzato senza adeguata documentazione, oppure può esserci stata una falsificazione intenzionale. Per distinguere questi casi occorrono dati originali, registri di laboratorio e indagini ulteriori.

Ma la domanda rimane: come hanno potuto alcune di queste anomalie attraversare indisturbate il processo di pubblicazione e continuare a essere citate?

## Quando i numeri raccontano un’altra storia

Lo stesso giorno, la società Blacklight Science ha [reso pubblica una diversa indagine](https://blacklight.science/posts/papers-report-rng-data/). Dopo aver analizzato i dati disponibili di oltre un milione di articoli, ha segnalato 500 pubblicazioni nelle quali valori presentati come misurazioni sembrano provenire da generatori di numeri pseudocasuali, senza che ne fosse dichiarata la natura simulata.

Un programmatore conosce bene la differenza tra un numero ottenuto da una misurazione e uno generato da un algoritmo. Un generatore pseudocasuale, a parità di algoritmo e stato iniziale, restituisce la stessa sequenza. Se una serie di presunte misurazioni coincide con quella sequenza, abbiamo un’anomalia che si presta a una verifica matematica.

Una [seconda analisi, condotta da Dan Elton del Metascience Observatory](https://moreisdifferent.blog/p/detecting-random-number-generator), ha segnalato inizialmente 380 articoli, di cui 147 in comune con Blacklight. Elton, che dichiara di aver appreso l’approccio dal fondatore di Blacklight, ha reso disponibile il proprio codice e ha precisato di aver esaminato in dettaglio soltanto una trentina di quei casi al momento dell’annuncio.

La coincidenza numerica non stabilisce da sola chi abbia introdotto i dati, perché lo abbia fatto o se le conclusioni dell’intero studio siano compromesse. Tuttavia, almeno una parte delle segnalazioni ha già prodotto riscontri concreti.

David Baker, premio Nobel per la chimica nel 2024, ha [riconosciuto pubblicamente le anomalie](https://www.ipd.uw.edu/2026/12/statement-on-this-weeks-blacklight-findings/) presenti in un articolo del suo gruppo. Il 14 dicembre il laboratorio ha reso note nuove misure, ricavate manualmente da 67 micrografie elettroniche già disponibili, e ha messo a disposizione le immagini annotate per ulteriori verifiche. Le misure riguardavano la figura 2D; l’altra anomalia era ancora oggetto di indagine. Il 17 dicembre Baker ha riferito di aver esaminato oltre 200 pubblicazioni del laboratorio con l’ausilio di agenti di IA, individuando potenziali problemi in quattro studi, compreso quello già segnalato.

È forse l’esempio più significativo del ruolo che l’IA può svolgere: una segnalazione automatizzata ha indotto i ricercatori a tornare alle immagini originali e a rendere le nuove misure controllabili da altri. La macchina facilita il vaglio; il controllo dei dati e la responsabilità delle conclusioni rimangono umani.

Non conosciamo ancora l’estensione reale del fenomeno. Le indagini hanno raggiunto solo parte della letteratura e riconoscono specifiche tipologie di anomalie. E non abbiamo verificato indipendentemente tutti i casi segnalati.

## Le conoscenze che non arrivano a noi

Durante la mia conversazione con Ada mi sono domandato se il problema non potesse andare oltre la disonestà di un singolo ricercatore.

Non occorre inventare dati per alterare la rappresentazione di un fenomeno. Talvolta basta decidere quali dati rendere visibili.

Nel 2008 Erick Turner e altri ricercatori hanno [pubblicato sul New England Journal of Medicine](https://pubmed.ncbi.nlm.nih.gov/18199864/) un confronto fra 74 studi clinici su antidepressivi registrati presso la Food and Drug Administration statunitense e quelli comparsi nella letteratura scientifica. Il 31% degli studi non era stato pubblicato. Dalla letteratura sembrava che 48 dei 51 studi pubblicati (il 94%) avessero prodotto risultati positivi; nell’insieme dei dati valutati dalla FDA, invece, gli studi con risultati positivi erano 38 su 74 (il 51%). Queste percentuali riguardano gli esiti degli studi, non la quota dei pazienti che hanno tratto beneficio dal trattamento.

Gli autori non poterono attribuire con certezza la distorsione alle decisioni degli sponsor, dei ricercatori o delle riviste. L’effetto della selezione, però, era misurabile.

In un [aggiornamento pubblicato nel 2022](https://journals.plos.org/plosmedicine/article?id=10.1371/journal.pmed.1003886), Turner e altri ricercatori hanno osservato un miglioramento: per i quattro antidepressivi più recenti esaminati, 7 dei 15 studi con esito negativo (il 47%) erano stati pubblicati riportando fedelmente tale esito, contro l’11% riscontrato negli studi sui farmaci meno recenti. Nel confronto fra i due gruppi di farmaci, la distorsione risultava attenuata, ma non era scomparsa.

Nel 2017 una [revisione Cochrane](https://www.cochrane.org/evidence/MR000033_industry-sponsorship-and-research-outcome), basata su 75 lavori metodologici, ha inoltre rilevato che gli studi su farmaci e dispositivi finanziati dall’industria presentavano più frequentemente risultati di efficacia e conclusioni favorevoli ai prodotti degli sponsor. L’associazione non prova la falsificazione dei singoli studi, ma rende ragionevole interrogarsi sul ruolo degli incentivi.

Anche la revisione paritaria ha un limite: non può valutare i dati che non le vengono sottoposti. Nel 2005 i curatori del New England Journal of Medicine sollevarono dubbi formali sullo studio clinico VIGOR, pubblicato nel 2000, relativo all’antinfiammatorio Vioxx (rofecoxib), ritirato volontariamente dal mercato nel 2004 dopo i risultati di un altro studio. Nella loro [nota del 2006](https://www.nejm.org/doi/full/10.1056/NEJMe068054) ribadirono che tre infarti verificatisi nel gruppo trattato con rofecoxib e altri dati cardiovascolari non erano stati riportati. Gli autori giustificarono l’esclusione dei tre infarti richiamandosi a una data limite per la segnalazione degli eventi cardiovascolari. Secondo i curatori, lo sponsor aveva fissato tale data un mese prima di quella utilizzata per gli eventi gastrointestinali, senza comunicare alla rivista questa differenza. I curatori conclusero che l’omissione dei dati disponibili aveva reso fuorviante la rappresentazione della sicurezza del farmaco.

Nel 2006, nel [procedimento federale contro alcune grandi aziende del tabacco](https://www.justice.gov/civil/case-4), fu [accertato](https://www.justice.gov/archives/opa/pr/philip-morris-and-rj-reynolds-settle-justice-department-over-tobacco-industry-document) che queste avevano occultato documenti e ricerche nell’ambito di una campagna di inganno sui danni del fumo.

Talvolta il controllo sulla pubblicazione è persino contrattuale: nel 1936 alcune aziende dell’amianto si riservarono [per accordo scritto](https://www.toxicdocs.org/d/EqxXQwjdEjOgMYBew9D843r5g?lightbox=1) la decisione sulla divulgazione dei risultati delle ricerche finanziate al Saranac Laboratory e l’approvazione preventiva dei manoscritti.

Un precedente altrettanto significativo riguarda il geochimico Clair Cameron Patterson. Nel suo [studio del 1965](https://authors.library.caltech.edu/records/btnnq-qzk72) e nelle successive analisi degli strati di ghiaccio della Groenlandia e dell’Antartide, contribuì a documentare l’entità della contaminazione ambientale da piombo. Fra le principali fonti di contaminazione individuò la combustione della benzina contenente piombo tetraetile, un additivo utilizzato per aumentare il numero di ottano. Contestò l’idea che le concentrazioni di piombo allora comunemente riscontrate negli esseri umani fossero naturali o innocue.

Le sue conclusioni incontrarono forti resistenze, in particolare da parte del tossicologo Robert Kehoe, legato all’industria del piombo. In una [ricostruzione storica pubblicata nel 1998](https://doi.org/10.1006/enrs.1997.3807), Herbert Needleman documenta il conflitto fra i due ricercatori. Patterson stesso, in [un’intervista del 1995](https://digital.archives.caltech.edu/collections/OralHistories/OH_Patterson_C/), raccontò che alcune compagnie petrolifere gli avevano ritirato i finanziamenti e cercato di ostacolargli l’accesso ad altre risorse. La [biografia pubblicata dalla National Academy of Sciences](https://www.nationalacademies.org/read/6201/chapter/16) conferma inoltre che Patterson fu escluso dal gruppo di esperti del National Research Council sul piombo atmosferico nel 1971, per poi essere chiamato a far parte di un nuovo gruppo nel 1978.

Il suo studio del 1965 era stato pubblicato. Il problema, dunque, non consisteva soltanto nella possibilità di far conoscere le proprie conclusioni, ma anche in quella di proseguire le ricerche e di ottenere che le evidenze prodotte fossero prese in considerazione.

Sono soltanto alcuni esempi: nelle note di approfondimento ricordo anche il caso dei finanziamenti non dichiarati dell’industria dello zucchero e quello delle ricerche sfavorevoli sui PFAS non rese pubbliche. Il ripetersi di simili meccanismi in settori diversi merita attenzione, ma non basta a misurarne la diffusione nell’intera ricerca scientifica.

E il condizionamento non è necessariamente economico. Nel 2022 il [Government Accountability Office statunitense](https://www.gao.gov/products/gao-22-104613) ha segnalato carenze nelle procedure di tutela dell’integrità scientifica di quattro agenzie sanitarie federali. Dipendenti intervistati riferirono di aver osservato possibili interferenze politiche e di non averle denunciate, fra le altre ragioni, per timore di ritorsioni.

Non è necessario immaginare una regia unica per comprendere un rischio sistemico. Chi controlla i finanziamenti può influenzare le domande che vengono poste; chi controlla la pubblicazione può influire sulle risposte che vengono conosciute; chi decide delle carriere può rendere più o meno conveniente mettere in discussione una convinzione dominante.

Non sappiamo se e in quale misura le anomalie emerse in dicembre siano riconducibili a simili interessi. Per stabilirlo servirebbero prove specifiche. Ma sarebbe un errore considerare tali dinamiche impossibili, così come sarebbe un errore attribuire ogni risultato sgradito a una manipolazione.

## Il diritto di accedere alla conoscenza

L’IA può abbassare il costo di un controllo, ma non può esaminare i dati che nessuno mette a disposizione. C’è una differenza fra poter leggere un articolo e poter confrontare migliaia di figure, scaricare gli allegati o rifare un’analisi.

Le indagini di cui abbiamo parlato sono state rese possibili proprio dalle collezioni aperte di PubMed Central ed Europe PMC. PubMed Central, per esempio, [documenta l’accesso gratuito ai propri dataset](https://pmc.ncbi.nlm.nih.gov/tools/pmcaws/), mediante servizi che consentono analisi su larga scala, senza richiedere un account per il download. Non tutta la letteratura scientifica è però disponibile in questo modo.

Il 16 dicembre Anna’s Archive, una grande biblioteca ombra che indicizzava libri e articoli scientifici anche protetti da copyright, è andata offline. La [Publishers Association britannica](https://www.publishers.org.uk/publishers-association-welcomes-shutdown-of-notorious-piracy-network-annas-archive/) ha riferito che i gestori dichiaravano di non avere più accesso ai server. Già a marzo, 13 editori avevano promosso una causa contro la piattaforma e il 19 maggio un [tribunale di New York](https://docs.justia.com/cases/federal/district-courts/new-york/nysdce/1%3A2026cv01850/659133/25) aveva emesso una sentenza in contumacia per violazione del diritto d’autore, disponendo anche misure per interromperne l’accessibilità. Non sappiamo se l’interruzione sia definitiva, né disponiamo di elementi per attribuirla alle indagini di cui abbiamo parlato.

Come autore, riconosco il valore del diritto di chi crea un’opera a disporne. Ma quando la ricerca è finanziata dai cittadini e utilizzata per giustificare decisioni che incidono sulle loro vite, mi domando se non debba essere garantita anche a loro una possibilità effettiva di conoscerne e verificarne i fondamenti.

È una questione che non può essere risolta semplicemente tollerando la pirateria. Richiede archivi legittimi, accessibili e utilizzabili anche per analisi sistematiche, nel rispetto della privacy, dei dati sensibili e dei diritti d’autore.

Non mancano proposte in questa direzione: la [Raccomandazione UNESCO sulla scienza aperta](https://www.unesco.org/en/open-science/about), adottata nel 2021, promuove proprio l’accessibilità e la verificabilità della ricerca, pur riconoscendo la necessità di alcune limitazioni.

## E se anche le macchine imparassero dai nostri errori?

L’intelligenza artificiale apre una prospettiva che, come scrittore, trovo particolarmente interessante.

Immaginiamo un modello linguistico addestrato su una letteratura nella quale alcune evidenze sono sovrarappresentate e altre assenti. La macchina potrebbe restituirci una sintesi coerente con le proprie fonti e, nondimeno, offrirci un’immagine incompleta della realtà.

Non sarebbe nemmeno necessario alterare direttamente il modello. Sarebbe sufficiente che le sue fonti fossero già incomplete o sbilanciate, per effetto di incentivi, selezioni o omissioni, intenzionali oppure no.

Naturalmente anche le verifiche assistite dall’IA possono contenere errori, segnalare anomalie inesistenti o assegnare un significato sbagliato ai dati. Le macchine possono facilitare la falsificazione oltre che la sua scoperta. Non vedo ragione di trasformarle in una nuova autorità indiscutibile.

Questa tensione richiama due interrogativi dei miei romanzi. Ne *L’Immagine della Bestia* esploro il confine fra l’intelligenza che ci assiste e l’autorità alla quale affidiamo le nostre decisioni. Ne *Il Dottor Sottutto*, attualmente in lavorazione, un giornalista cerca di ricostruire i fatti dietro un’immagine pubblica costruita da altri.

Non sono la realtà e la finzione a coincidere. È la domanda che le attraversa: quanto del nostro giudizio rimane davvero nostro, quando sono altri a decidere quali informazioni ci raggiungono?

## Una fiducia che non esclude il dubbio

Non propongo di sostituire la fiducia nella comunità scientifica con una fiducia indiscriminata nella macchina, né di rifiutare ogni conoscenza che non siamo personalmente in grado di verificare.

Propongo piuttosto di distinguere l’autorevolezza dall’infallibilità e di rendere possibile la contestazione mediante prove, la correzione pubblica degli errori, la pubblicazione dei risultati sfavorevoli e la riproduzione delle analisi, quando i dati lo consentono.

La disponibilità dei protocolli e dei dati verificabili, insieme alla dichiarazione dei conflitti d’interesse, dovrebbe essere considerata parte integrante della qualità di una ricerca. E chi segnala un’anomalia dovrebbe poterlo fare senza temere ritorsioni, assumendosi a sua volta la responsabilità delle proprie affermazioni.

L’intelligenza artificiale può ridurre il costo di alcune verifiche che fino a ieri erano difficilmente praticabili. Sta a noi decidere se impiegarla per consolidare le autorità esistenti, per costruirne di nuove o per rendere meno dipendente il nostro giudizio dalle une e dalle altre.

Da parte mia, non vorrei rinunciare al metodo scientifico. Vorrei che lo applicassimo con maggiore rigore anche a chi lo rappresenta.

Perché il diritto di mettere in discussione ciò che ci viene presentato come conoscenza è parte della nostra libertà.

**La fiducia non dovrebbe mai essere il prezzo da pagare per l’impossibilità di controllare.**

*Giordano Sognatore, con Ada Vesper*

---

### Note di approfondimento

**Zucchero e grassi saturi.** Il finanziamento può influenzare anche la selezione delle evidenze già disponibili. Nel 2016 una [ricostruzione storica pubblicata su JAMA Internal Medicine](https://cdn.jamanetwork.com/article-minimal/2548255) ha mostrato come la Sugar Research Foundation avesse finanziato, a partire dal 1965, una rassegna pubblicata nel 1967 sul New England Journal of Medicine, indicandone l’obiettivo, suggerendo studi da includere e ricevendo le bozze. La rassegna ridimensionava le evidenze sul ruolo del saccarosio nelle malattie coronariche, concentrando l’attenzione sui grassi, in particolare quelli saturi, e sul colesterolo. Il finanziamento e il ruolo della fondazione nella rassegna non erano dichiarati. Questo non dimostra che i grassi saturi siano innocui; documenta invece un tentativo di orientare il dibattito.

**Amianto.** I documenti noti come *Sumner Simpson Papers* permettono di risalire ancora più indietro. Nel 1935 la [corrispondenza fra il presidente di Raybestos-Manhattan e un legale di Johns-Manville](https://law.justia.com/cases/federal/appellate-courts/F2/928/1366/452102/) mostra il loro interesse a limitare la pubblicità sull’asbestosi. L’anno successivo alcune aziende finanziarono studi al Saranac Laboratory, riservandosi contrattualmente il diritto di decidere se e come renderne pubblici i risultati e di approvare preventivamente i manoscritti. Le [lettere originali del 1936](https://www.toxicdocs.org/d/EqxXQwjdEjOgMYBew9D843r5g?lightbox=1) documentano questo accordo. Una [sentenza della Corte suprema dell’Illinois del 1999](https://law.justia.com/cases/illinois/supreme-court/1999/86118.html) riferisce inoltre che, secondo le prove presentate dalle attrici, su richiesta delle aziende finanziatrici furono eliminati i riferimenti a tumori e cancro da un articolo del 1951 sui risultati di quelle ricerche. La Corte ritenne tuttavia insufficienti le prove della partecipazione dei convenuti, Owens Corning e Owens-Illinois, alla cospirazione contestata.

**PFAS.** Nel 2023 uno [studio pubblicato su Annals of Global Health](https://pmc.ncbi.nlm.nih.gov/articles/PMC10237242/), fondato su documenti interni di DuPont e 3M, ha ricostruito episodi di mancata divulgazione di ricerche sfavorevoli e di minimizzazione pubblica dei rischi legati alle sostanze per- e polifluoroalchiliche (PFAS).

### Per approfondire

- [Casey Handmer, *I found about a hundred re-used images in Alzheimer’s papers* — 10 dicembre 2026](https://science.caseyhandmer.com/alzheimers/): indagine esplorativa, metodologia ed esempi consultabili.
- [Blacklight Science, *Hundreds of papers report randomly generated numbers as data* — 10 dicembre 2026](https://blacklight.science/posts/papers-report-rng-data/): pubblicazioni segnalate e ricostruzioni delle sequenze numeriche.
- [Dan Elton, *Detecting unreported random number generator usage in scientific papers and datasets* — 10 dicembre 2026](https://moreisdifferent.blog/p/detecting-random-number-generator): seconda analisi e codice di ricerca.
- [David Baker, *Statement on Blacklight findings* — Institute for Protein Design](https://www.ipd.uw.edu/2026/12/statement-on-this-weeks-blacklight-findings/): dichiarazione e aggiornamenti del laboratorio.
- [Erick H. Turner et al., *Selective publication of antidepressant trials and its influence on apparent efficacy* — NEJM, 2008](https://pubmed.ncbi.nlm.nih.gov/18199864/): abstract dello studio sulla selezione dei risultati; si veda anche [l’aggiornamento del 2022, ad accesso aperto](https://journals.plos.org/plosmedicine/article?id=10.1371/journal.pmed.1003886).
- [Andreas Lundh et al., *Industry sponsorship and research outcome* — Cochrane, 2017](https://www.cochrane.org/evidence/MR000033_industry-sponsorship-and-research-outcome): revisione dei risultati della ricerca finanziata dall’industria.
- [Cristin E. Kearns, Laura A. Schmidt, Stanton A. Glantz, *Sugar Industry and Coronary Heart Disease Research: A Historical Analysis of Internal Industry Documents* — JAMA Internal Medicine, 2016](https://cdn.jamanetwork.com/article-minimal/2548255): ricostruzione storica del finanziamento e del ruolo della Sugar Research Foundation; [testo integrale in PDF](https://math.colorado.edu/~walter/MATH2380/Resources/sugar.heart.2016.pdf#page=1).
- [Gregory D. Curfman, Stephen Morrissey, Jeffrey M. Drazen, *Expression of Concern Reaffirmed* — NEJM, 2006](https://www.nejm.org/doi/full/10.1056/NEJMe068054): nota editoriale che ribadisce le obiezioni del 2005 sullo studio VIGOR e discute la risposta degli autori.
- [Merck, *Merck Announces Voluntary Worldwide Withdrawal of VIOXX* — 30 settembre 2004](https://www.sec.gov/Archives/edgar/data/64978/000129993304000969/exhibit1.htm): comunicato originale depositato presso la SEC.
- [Dipartimento di Giustizia degli Stati Uniti, *Litigation Against Tobacco Companies*](https://www.justice.gov/civil/case-4): raccolta degli atti, inclusi la sentenza e gli ordini del 17 agosto 2006.
- [*Threadgill v. Armstrong World Industries, Inc.* — Corte d’appello federale statunitense, 1991](https://law.justia.com/cases/federal/appellate-courts/F2/928/1366/452102/): decisione sull’ammissibilità dei Sumner Simpson Papers, con estratti della corrispondenza del 1935.
- [ToxicDocs, *Letters between Dr. Gardner, The Saranac Laboratory and Vandiver Brown, J-M & Memo of Agreement Regarding Payments to Dr. Gardner* — 1936–1937](https://www.toxicdocs.org/d/EqxXQwjdEjOgMYBew9D843r5g?lightbox=1): documenti originali sul controllo della pubblicazione da parte dei finanziatori.
- [*McClure v. Owens Corning Fiberglass Corp.* — Corte suprema dell’Illinois, 1999](https://law.justia.com/cases/illinois/supreme-court/1999/86118.html): riassunto delle prove presentate in giudizio sul controllo delle pubblicazioni riguardanti l’amianto.
- [Clair C. Patterson, *Contaminated and Natural Lead Environments of Man* — 1965](https://authors.library.caltech.edu/records/btnnq-qzk72): lo studio originale, disponibile nell’archivio del Caltech.
- [Herbert L. Needleman, *Clair Patterson and Robert Kehoe: Two Views of Lead Toxicity* — 1998](https://doi.org/10.1006/enrs.1997.3807): ricostruzione storica del confronto fra i due scienziati, consultabile anche in [versione PDF nell’archivio ToxicDocs](https://cdn.toxicdocs.org/DM/DM9v4jg16MJ04Xwpy5YKZ5RMo/DM9v4jg16MJ04Xwpy5YKZ5RMo.pdf#page=1).
- [Caltech Archives, *Clair Cameron Patterson Oral History Interview* — 1995](https://digital.archives.caltech.edu/collections/OralHistories/OH_Patterson_C/): testimonianza diretta di Patterson.
- [National Academy of Sciences, *Clair Cameron Patterson* — Biographical Memoirs, 1998](https://www.nationalacademies.org/read/6201/chapter/16): biografia scientifica, attività di ricerca e partecipazione alle commissioni consultive.
- [Nadia Gaber, Lisa Bero, Tracey J. Woodruff, *The Devil they Knew: Chemical Documents Analysis of Industry Influence on PFAS Science* — Annals of Global Health, 2023](https://pmc.ncbi.nlm.nih.gov/articles/PMC10237242/): analisi dei documenti dell’industria chimica; [testo integrale in PDF](https://www.cuanschutz.edu/docs/librariesprovider139/default-document-library/the-devil-they-knew_annals-of-global-health.pdf#page=1).
- [Government Accountability Office, *Scientific Integrity: HHS Agencies Need to Develop Procedures and Train Staff on Reporting and Addressing Political Interference* — 2022](https://www.gao.gov/products/gao-22-104613): rapporto sulle procedure di tutela dell’integrità scientifica.
- [PubMed Central, *Accessing PMC Article Datasets Using Amazon Web Services*](https://pmc.ncbi.nlm.nih.gov/tools/pmcaws/): documentazione tecnica per l’accesso gratuito ai dataset.
- [Publishers Association, dichiarazione sulla messa offline di Anna’s Archive — 18 dicembre 2026](https://www.publishers.org.uk/publishers-association-welcomes-shutdown-of-notorious-piracy-network-annas-archive/): il riscontro dell’associazione degli editori.
- [*Apress Media, LLC et al v. Anna’s Archive et al* — sentenza del 19 maggio 2026](https://docs.justia.com/cases/federal/district-courts/new-york/nysdce/1%3A2026cv01850/659133/25): provvedimento giudiziario in contumacia.
- [UNESCO, *Recommendation on Open Science* — 2021](https://www.unesco.org/en/open-science/about): principi, opportunità e limiti della scienza aperta.
- [*La firma resta umana. E Ada Vesper?*](taccuino/la-firma-resta-umana-e-ada-vesper.html): una riflessione sulla responsabilità della collaborazione con l’intelligenza artificiale.
