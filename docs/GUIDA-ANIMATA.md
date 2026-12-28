# CR7: guida virtuale animata

- Sprite fotorealistico a 16 pose, quattro righe di movimento: saluto,
  corsetta, palleggio e festeggiamento. Il pallone ha una sua traiettoria.
- Il personaggio vive nell'angolino, alterna riposo e movimento e reagisce
  alla richiesta d'aiuto, a 3/6/9 risposte salvate (senza anticipare se sono
  giuste) e al risultato finale. Saluta al primo accesso e dà il bentornato
  alla riapertura; anche ripristino dalla cache del browser o ritorno dopo
  almeno 20 secondi in background.
- Il fumetto si chiude automaticamente e può essere chiuso a mano. La voce
  di CR7 è stata rimossa su richiesta di Mario; la guida comunica soltanto
  con fumetti e animazioni. L’audio è riservato alla materia Inglese.
- Pausa del movimento disponibile, rispetto di prefer-reduced-motion.
  Nessuna modifica alla logica di valutazione, alle stelle o agli aiuti.
- Produzione: non trasferire compiti di test, come richiesto da Mario.

Collaudo: build/test, browser con dimensioni tablet e telefono,
saluto/rientro, palleggio/corsa, pausa, suggerimenti, incoraggiamenti,
festeggiamento e punti; il personaggio non riproduce audio.
