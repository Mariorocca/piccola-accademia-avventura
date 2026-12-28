# Regressione: ripasso dal diario genitori (28 dicembre 2026)

Il diario storico non deve sovrascrivere una missione in corso. Con dati
sintetici nel DOM, sulla versione TEST del 27 dicembre è stata riprodotta
la perdita di tre risposte, un aiuto e la posizione nella scheda. La
correzione distingue il ripasso storico (torna al diario) dal risultato
della missione appena terminata; qualunque avvio riprende una bozza valida.

## Test ripetibile
1. Concludere una scheda di matematica, poi iniziare la nuova missione.
2. Salvare tre risposte, usare un aiuto nella terza domanda e tornare all'isola.
3. Aprire Genitori → Ultime missioni → Vedi soluzioni.
4. Verificare che compaiano le dieci soluzioni, con ritorno al diario e non
   l'avvio di una nuova missione.
5. Tornare all'isola e aprire Matematica: domanda 3, tre risposte salvate,
   un aiuto ancora disponibile.
6. Ricaricare la pagina sullo stesso indirizzo e riprendere la scheda.

Verificati la riproduzione e la correzione con React e un DOM isolato,
senza dati reali; `npm test` e `npm run build` superati. L'ultimo punto
va confermato anche in Safari/iPad sul dispositivo effettivo.

Test DOM facoltativo per sviluppatori: installare le dipendenze di sviluppo
normali e `npm install --no-save --package-lock=false happy-dom@20.0.11`,
quindi `node tests/draft-history-dom.mjs` dalla radice del progetto.
La libreria di test non è necessaria in produzione.

I salvataggi sono legati all'indirizzo del sito. Prima di passare da un
ambiente a un altro, esportare i progressi da quello già usato; se entrambi
hanno dati, esportare entrambi prima dell'importazione, che sostituisce
lo stato anziché unirlo.
