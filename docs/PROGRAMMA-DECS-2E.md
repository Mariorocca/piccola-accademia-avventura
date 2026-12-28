# Piccola Accademia — seconda elementare

Riferimento: Piano di studio della scuola dell'obbligo del Cantone Ticino,
Divisione della scuola / DECS. La seconda elementare conclude il primo
ciclo. L'Accademia è un complemento ludico, non un programma ufficiale
né una certificazione di competenza: non sostituisce attività pratiche,
scrittura, discussione, osservazioni e valutazione del docente.

Fonti ufficiali consultate il 28 dicembre 2026:
- [Cicli scolastici e glossario](https://pianodistudio.edu.ti.ch/glossario/)
- [Matematica: traguardi di competenza](https://pianodistudio.edu.ti.ch/piani-disciplinari/aree-disciplinari/area-matematica/matematica-traguardi-di-competenza/)
- [Italiano: traguardi del primo ciclo](https://pianodistudio.edu.ti.ch/le-basi/cicli-scolastici/traguardi-del-primo-ciclo/)
- [Studio d'ambiente: traguardi di competenza](https://pianodistudio.edu.ti.ch/piani-disciplinari/aree-disciplinari/area-scienze-umane-sociali-e-naturali/studio-dambiente-traguardi-di-competenza/)
- [Area lingue: introduzione](https://pianodistudio.edu.ti.ch/piani-disciplinari/aree-disciplinari/area-lingue/introduzione/)

| Isola | Facile | Medio | Difficile (stesso ciclo) |
| --- | --- | --- | --- |
| Matematica (MAT.I.01, .02, .06) | numeri e addizioni/sottrazioni entro 20 | numeri, decine/unità e calcolo entro 100, problemi a un passo | attraversare una decina, ordinare numeri, semplici problemi a due azioni entro 100 |
| Italiano (ITA.I.01, .02, .04, .08, .13) | sillabe, lessico, frasi brevi, lettere e ortografia | sillabe, plurali, doppie, punteggiatura, brevi frasi | comprendere e collegare due frasi, ordinare parole, concordanze e ortografia di base |
| Logica (MAT.I.03, .04, .06) | classificare, ritmi e successioni | ritmi a tre elementi, organizzare ordine e tempo | cambiare un ordine, trovare elementi mancanti, motivare relazioni |
| Geometria (MAT.I.03, .05, .06) | riconoscere forme e posizione, confrontare lunghezze | descrivere forme, posizioni e misure con unità concrete | comporre/scomporre forme, confrontare percorsi e piegature; niente formule di perimetro |
| Geografia (AMB.I.01-.04) | luoghi del vissuto, vicino/lontano, paesaggi | percorsi, piccole mappe e legenda | percorso inverso, scegliere simboli e confrontare distanze concrete |
| Scienze e storia (AMB.I.01-.04) | piante, animali, cinque sensi, prima/dopo | piccoli fenomeni osservabili, salute, ricordi e calendario | semplici confronti, ipotesi osservabili, tracce del passato, sequenze temporali |
| Inglese (extra) | prime parole illustrate | frasi minime e lessico | semplici frasi di uso quotidiano |

In Ticino l'insegnamento dell'inglese inizia formalmente nella terza
media; qui rimane un'introduzione volontaria da zero, con lezioni visive
e audio in inglese. Audio esclusivo della materia: CR7 rimane animato
ma usa esclusivamente fumetti. Sono inclusi 96 file MP3 di pronuncia
sintetica in inglese, attivati solo dal tocco, con sintesi del dispositivo
come riserva per vecchi compiti. Nessun servizio a pagamento.

Ogni scheda contiene dieci domande con più tipi di esercizio e nessuna
ripetizione rispetto alla scheda immediatamente precedente. Le difficoltà
sono una progressione didattica interna, non livelli ufficiali DECS.
Regole invariate: 7/10 per la stella, 1/2/3 punti per risposta esatta,
sblocco graduale; il ripasso conserva la bozza. Le schede già aperte
restano esattamente quelle salvate, produzione partirà da zero.

Test automatici: `npm test`, `npm run build`; collaudo browser di 21
combinazioni materia/livello, salvataggi, notifiche della guida, soluzioni,
stelle e punti, blocchi/sblocchi, aiuti, ripasso Inglese e audio.

Per ripetere il test browser da una macchina di sviluppo, non dal PC
aziendale di Mario: installare Playwright in un ambiente di sviluppo
isolato (`npm install --no-save --package-lock=false playwright`,
`npx playwright install chromium`), avviare Vite su
`http://127.0.0.1:4179/`, eseguire `node tests/full-browser.mjs`.
I test usano esclusivamente dati sintetici locali e non contattano il
sito produttivo o TEST condiviso. Totale atteso: 21 schede, 210 domande,
20 stelle, 326 punti, trofeo; esportazione/ripristino e reset verificati.

## Produzione di risposte scritte
Oltre alla scelta di tre alternative, le nuove schede comprendono domande brevi e con soluzione univoca da digitare senza alternative visibili. Italiano: 3 facili, 4 medie o difficili per ogni missione di 10; ortografia, completamento, plurali e comprensione con risposta breve. Matematica, Logica e Geometria: 2; Geografia e Scienze: 1; Inglese introduttivo rimane visivo e a scelta nel livello facile, con una parola da scrivere nei livelli medio/difficile. Le consegne numeriche chiedono solo il numero, senza unità. Il sistema ignora maiuscole/spazi esterni, normalizza apostrofi tipografici, ma conserva gli accenti quando l'ortografia è rilevante. Corregge con feedback esplicito, senza mostrare le alternative prima della consegna. I risultati e le bozze precedenti rimangono compatibili; le banche scritte e a scelta privilegiano ciascuna domande mai viste, preservando almeno sei fogli iniziali distinti.
