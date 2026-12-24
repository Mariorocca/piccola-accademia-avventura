# Piccola Accademia dell'Avventura

Versione di prova per Ethan: un percorso educativo per la scuola primaria, ambientato in un'isola illustrata da esplorare.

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
- Percorso guidato: due luoghi iniziali e nuove zone sbloccate progressivamente con le stelle.
- Quattro domande per missione, con due suggerimenti per ciascuna domanda.
- La stella viene assegnata solo con un risultato strettamente superiore all'80%.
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
