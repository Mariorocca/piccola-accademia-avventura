# CR7: guida virtuale animata

- Sprite fotorealistico a 16 pose, quattro righe di movimento: saluto,
  corsetta, palleggio e festeggiamento. Il pallone ha una sua traiettoria.
- Il personaggio vive nell'angolino, alterna riposo e movimento e reagisce
  alla richiesta d'aiuto, a 3/6/9 risposte salvate (senza anticipare se sono
  giuste) e al risultato finale. Saluta al primo accesso e dà il bentornato
  alla riapertura; anche ripristino dalla cache del browser o ritorno dopo
  almeno 20 secondi in background.
- Il fumetto si chiude automaticamente, può essere chiuso a mano e ha un
  pulsante Ascolta. La voce è quella italiana virtuale del dispositivo,
  non la registrazione o l'imitazione vocale dell'atleta. Attivabile e
  disattivabile, con preferenza salvata localmente; alcuni browser non
  consentono l'audio automatico al caricamento, il testo resta sempre.
- Pausa del movimento disponibile, rispetto di prefer-reduced-motion.
  Nessuna modifica alla logica di valutazione, alle stelle o agli aiuti.
- Produzione: non trasferire compiti di test, come richiesto da Mario.

Collaudo: build/test, browser con dimensioni tablet e telefono,
saluto/rientro, palleggio/corsa, pausa, suggerimenti, incoraggiamenti,
festeggiamento e punti; verifica la voce sul dispositivo reale.
