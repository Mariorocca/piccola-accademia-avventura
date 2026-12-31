# Piccola Accademia dell'Avventura

Versione TEST del 31 dicembre 2026: ingresso comune ai tre fratelli. Ethan conserva integralmente il suo arcipelago di seconda elementare; Ryan e Jason hanno percorsi ludici di scuola dell’infanzia (4 anni). Vedi [Famiglia](docs/FAMIGLIA.md). Il rilascio pubblico precedente non viene modificato da questo ramo.

## Avvio locale
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
```

## Funzioni della versione di prova
- Sette aree: matematica, italiano, logica, geometria, geografia, scienze/storia e inglese introduttivo.
- Isola illustrata con mare, spiagge, colline, foresta, laguna, cascata, barca e bussola.
- Percorso Ethan: due luoghi iniziali e nuove zone sbloccate progressivamente con i timbri delle materie distinte.
- Ethan: dieci domande per missione, tre difficoltà, due suggerimenti (quattro in inglese). Ryan e Jason: sette isole: cinque giochi visivi, Memory a tre coppie e fiabe narrate; proposte di vita pratica fuori dallo schermo.
- Ethan: stella con almeno 7 risposte corrette su 10. Ryan e Jason conquistano una stella completando un gioco, con tentativi liberi.
- Area genitori con riepilogo, risposte da ripassare, ricompense e modifica del PIN.
- Salvataggio automatico locale, esportazione e ripristino dei progressi tramite file JSON.
- Interfaccia responsive e comandi utilizzabili con touch e tastiera.

## Salvataggio, backup e privacy
I progressi sono salvati in localStorage nel browser e dispositivo utilizzati. Non c'è sincronizzazione automatica tra iPad e PC. Esporta periodicamente una copia di sicurezza dalle Impostazioni genitori. Il file di backup non contiene il PIN; quando lo ripristini, resta il PIN già impostato sul dispositivo di destinazione.

Il PIN è un blocco dell'interfaccia salvato localmente, non un'autenticazione server-side. Non usare questa versione per informazioni sensibili né considerare l'area genitori sicura per una pubblicazione aperta. Il PIN iniziale è 1239: cambiarlo al primo accesso all'area genitori.

Nessuna pubblicità, profilazione o servizio a pagamento è previsto.

## Stato aggiornamento mappa (24 dicembre 2026)
- Mappa rinnovata con mare più profondo, costa sabbiosa, rilievi, laguna centrale, fiume, caletta, palme, fiori e catena montuosa.
- Le sette tappe restano pulsanti accessibili e continuano a rispettare lo sblocco progressivo tramite stelle.
- Verificare il rendering finale su iPad in verticale e orizzontale dopo la pubblicazione: il test automatico di build non sostituisce il controllo visivo e touch su dispositivo.

## Attività ancora da completare
- Collegare correttamente il repository a un progetto Vercel del team Gend Lamone e autorizzare i deployment.
- Pubblicare la versione aggiornata e fare un collaudo end-to-end su Safari/iPad e desktop.
- Verificare tutte le missioni e ampliare gradualmente la banca domande per ogni materia, mantenendo risposte corrette e difficoltà adatte alla scuola primaria ticinese.
- Controllare accessibilità, salvataggio, esportazione/importazione backup, area genitori e progressione delle zone nella versione pubblicata.

## Collaudo Jarvis – dicembre 2026 (versione 2)

- 10 domande per missione, 7/10 (70%) per vincere una stella.
- Motore deterministico: domande e alternative cambiano a ogni nuova missione, senza ripetizioni tra due schede consecutive. Le banche si riutilizzano dopo averle percorse; niente servizi AI esterni.
- Le domande sono introduttive e ispirate al [Piano di studio ticinese](https://pianodistudio.edu.ti.ch/le-basi/cicli-scolastici/introduzione-al-primo-ciclo/); l'inglese è un'attività introduttiva supplementare.
- Le risposte, l'indice della scheda e gli aiuti già utilizzati sono salvati automaticamente nel browser; la stella si guadagna per ogni scheda superata; i territori si sbloccano senza perdere le stelle esistenti.
- Soluzioni complete con scelta corretta verde, scelta errata rossa; CR7 guida su ogni schermata.
- La foto personalizzata è cifrata con AES-256-GCM. Il file statico contiene soltanto ciphertext autenticato. Il link privato contiene la chiave nel fragment (non inviato al server); il sito aperto senza questa chiave non può mostrare la foto. Non condividere il link personalizzato; non mettere mai la chiave nel repository. Il sito educativo generico e il PIN locale non costituiscono autenticazione server-side. Nessun dato di progresso o fotografia in chiaro inviato a servizi esterni.
- Il formato dei backup resta compatibile con la versione precedente. Per mantenere i progressi usare sempre lo stesso indirizzo principale o esportare/importare il JSON. Un'anteprima ha un'origine diversa.
- Verifiche: `npm test` (1.750 missioni / 17.500 domande); `npm run build`. Verifica manuale dei flussi in un browser prima della messa in produzione.

### Accesso riservato senza account Vercel
L'accesso è protetto a livello server con un token casuale di 256 bit. Nel sorgente viene salvata solo la sua impronta SHA-256. Il link personale include il token di accesso e il fragment separato per la chiave della foto; il token di accesso viene sostituito con un cookie HttpOnly/Secure, e il browser viene reindirizzato a un URL senza token di accesso. Le chiavi effettive non sono nel repository. Il dominio TEST deve funzionare senza login Vercel solo quando il controllo server è stato verificato. Evitare di modificare le protezioni di altri progetti.
