# Piccola Accademia dell'Avventura

Prima versione web interattiva per un percorso educativo di scuola primaria, ambientato in un'isola da esplorare.

## Avvio locale
```bash
npm install
npm run dev
``

## Build
```bash
npm run build
``

## Funzioni presenti
- Sette aree: matematica, italiano, logica, geometria, geografia, scienze/storia e inglese introduttivo.
- Mappa con sblocco progressivo delle aree.
- Quiz a quattro domande, due suggerimenti per esercizio e stelle assegnate solo con un risultato strettamente superiore all'80%.
- Area genitori protetta dal PIN iniziale 1239, riepilogo progressi, risposte da ripassare e ricompense.
- Salvataggio automatico locale nel browser.

## Importante: salvataggio e privacy
Questa versione memorizza i progressi in localStorage sul dispositivo e browser utilizzati. Non sincronizza i dati tra iPad e altri dispositivi; cancellando i dati di Safari o cambiando browser si possono perdere i progressi. Prima di un uso continuativo è consigliato esportare o sincronizzare i dati con un backend dedicato.

Il PIN iniziale è un semplice blocco dell'interfaccia, non una protezione server-side: non usare questa versione per conservare informazioni sensibili né considerarla un'area genitori sicura per una pubblicazione aperta. Una versione pubblica dovrà spostare autenticazione e autorizzazioni lato server, aggiungere limitazione dei tentativi e permettere di cambiare il PIN.

Nessuna pubblicità o profilazione è prevista. La mascotte è rappresentata con simboli generici, senza usare immagini ufficiali o suggerire sponsorizzazioni.

## Prossimi passi consigliati
1. Testare le attività su iPad in verticale e orizzontale.
2. Aggiungere più contenuti didattici e livelli di difficoltà.
3. Implementare backup/esportazione e, se desiderato, sincronizzazione cloud separata.
4. Rafforzare l'area genitori prima di una pubblicazione pubblica.
