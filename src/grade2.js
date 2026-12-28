// Original practice material aligned to the Ticino first-cycle end goals.
// Facile = recognize/recall, medio = apply in a familiar situation,
// difficile = combine or explain within the SAME first-cycle content.
const Q=(kind,q,correct,wrong1,wrong2,hint)=>({kind,q,a:[correct,wrong1,wrong2].map(String),ok:0,hint});
const rows=(kind,items)=>items.map(x=>Q(kind,...x));
const num=(kind,q,n,h)=>Q(kind,q,n,n+1,n>0?n-1:n+2,h);
const L=['facile','medio','difficile'];
const levels=()=>Object.fromEntries(L.map(l=>[l,[]]));
const grade2={matematica:levels(),italiano:levels(),logica:levels(),geometria:levels(),geografia:levels(),scienze:levels()};
const add=(s,l,k,a)=>grade2[s][l].push(...rows(k,a));
const push=(s,l,...q)=>grade2[s][l].push(...q);

// MAT.I.01, .02, .06: up to 100, mental calculation, comparison and
// concrete daily-life problems. No formal multiplication/division.
for(let n=2;n<=18;n++){
 push('matematica','facile',num('numeri',`Quale numero viene subito dopo ${n}?`,n+1,'Conta un numero avanti.'),num('numeri',`Quale numero viene subito prima di ${n}?`,n-1,'Conta un numero indietro.'),
 Q('numeri',`Quale numero è il più grande: ${n}, ${n-1} o ${n+1}?`,n+1,n,n-1,'Conta dal più piccolo al più grande.'),
 num('quantità',`Nel cestino ci sono ${n} palline. Ne mancano quante per arrivare a 20?`,20-n,'Conta da quel numero fino a 20.'));
}
for(let a=1;a<=10;a++)for(let b=1;b<=10;b++){
 push('matematica','facile',num('calcolo',`Quanto fa ${a} + ${b}?`,a+b,'Unisci i due gruppi, conta in avanti.'),num('calcolo',`Quanto fa ${a+b} − ${b}?`,a,'Togli il secondo gruppo.'));
 if(b<=4)push('matematica','facile',num('problemi',`Al campo ci sono ${a} palloni. Ne arrivano ${b}. Quanti ce ne sono adesso?`,a+b,'Unisci i palloni.'),num('problemi',`Hai ${a+b} figurine e ne regali ${b}. Quante te ne restano?`,a,'Togli quelle che hai regalato.'));
}
for(let n=12;n<=90;n+=2){
 const tens=Math.floor(n/10),units=n%10;
 push('matematica','medio',num('numeri',`Quante decine intere contiene ${n}?`,tens,'Una decina è un gruppo di dieci.'),
 num('numeri',`Quante unità restano dopo aver formato le decine in ${n}?`,units,'Separa le decine dalle unità.'),
 Q('quantità',`Quale numero è più vicino a ${n+2}: ${n}, ${n+5} o ${n+9}?`,n,n+5,n+9,'Confronta i passi sulla linea dei numeri.'));
}
for(let a=12;a<=75;a+=3)for(let b=5;b<=20;b+=3){
 if(a+b>100)continue;
 push('matematica','medio',num('calcolo',`Quanto fa ${a} + ${b}?`,a+b,'Somma le decine e poi le unità.'),
 num('calcolo',`Quanto fa ${a+b} − ${b}?`,a,'Togli un po’ alla volta.'),
 num('problemi',`In biblioteca ci sono ${a} libri. Ne arrivano ${b}. Quanti libri ci sono ora?`,a+b,'Aggiungi quelli nuovi.'),
 num('problemi',`La squadra ha ${a+b} adesivi. Ne distribuisce ${b}. Quanti rimangono?`,a,'Parti dal totale e togli quelli distribuiti.'));
}
for(let n=20;n<=90;n+=5){
 push('matematica','difficile',Q('numeri',`Quale numero manca tra ${n-1} e ${n+1}?`,n,n-2,n+2,'Segui l’ordine dei numeri.'),
 Q('numeri',`Quale lista è in ordine crescente?`,[n-3,n,n+4].join(', '),[n,n-3,n+4].join(', '),[n+4,n,n-3].join(', '),'Dal minore al maggiore.'),
 num('quantità',`Hai ${n-4} pezzi e vuoi arrivare a ${n+(n%7)+1}. Quanti ne mancano?`,(n%7)+5,'Conta la distanza fra i due numeri.'));
}
for(let a=16;a<=65;a+=3)for(let b=6;b<=12;b+=2){
 push('matematica','difficile',num('calcolo',`Quanto fa ${a} + ${b}?`,a+b,'Raggiungi prima la decina vicina.'),
 num('calcolo',`Quanto fa ${a+b} − ${b}?`,a,'Puoi scomporre il numero da togliere.'),
 num('problemi',`Ethan ha ${a} figurine, ne trova ${b} e ne regala 3. Quante ne ha alla fine?`,a+b-3,'Prima aggiungi, poi togli.'),
 num('problemi',`Al torneo ci sono ${a+b} bambini. ${b} escono e 4 entrano. Quanti sono ora?`,a+4,'Togli chi esce, poi aggiungi chi entra.'));
}
// ITA.I.01, .02, .04, .08, .13: phonology, lexical and textual
// understanding, basic orthography and punctuation, not formal grammar.
const syllables=[['casa','ca-sa','cas-a','c-asa'],['palla','pal-la','pa-lla','pall-a'],['gatto','gat-to','ga-tto','gatt-o'],['mare','ma-re','mar-e','m-are'],['sole','so-le','sol-e','s-ole'],['libro','li-bro','lib-ro','l-ibro'],['matita','ma-ti-ta','mat-i-ta','ma-tit-a'],['tavolo','ta-vo-lo','tav-o-lo','ta-vol-o'],['banana','ba-na-na','ban-a-na','ba-nan-a'],['coniglio','co-ni-glio','con-ig-lio','co-nig-lio'],['fiore','fio-re','fi-o-re','fior-e'],['scuola','scuo-la','scu-o-la','scuol-a'],['albero','al-be-ro','a-lbe-ro','al-ber-o'],['mano','ma-no','man-o','m-ano'],['rana','ra-na','ran-a','r-ana'],['finestra','fi-ne-stra','fin-es-tra','fi-nes-tra'],['pennello','pen-nel-lo','pe-nne-llo','penn-el-lo'],['montagna','mon-ta-gna','mo-nta-gna','mon-tag-na']];
for(const [w,ok,a,b] of syllables){
 push('italiano','facile',num('suoni',`Quante sillabe senti nella parola “${w}”?`,ok.split('-').length,'Batti le mani una volta per ogni sillaba.'));
 push('italiano','medio',Q('suoni',`Come si può dividere in sillabe “${w}”?`,ok,a,b,'Pronuncia piano e dividi la parola.'));
}
add('italiano','facile','lessico',[
 ['Quale parola indica un animale?','cane','sedia','matita','Pensa a chi si muove e vive.'],['Quale parola indica un frutto?','mela','tavolo','scarpa','Si può mangiare.'],['Quale parola fa rima con gatto?','matto','cane','casa','Ascolta la fine.'],['Qual è il contrario di caldo?','freddo','grande','chiaro','Pensa all’inverno.'],['Qual è il contrario di alto?','basso','verde','lontano','Pensa a due stature.'],['Quale parola indica un’azione?','saltare','pallone','blu','Che cosa si fa?'],['Quale parola fa rima con mare?','fare','sole','monti','Ascolta il suono finale.'],['Qual è il contrario di aperto?','chiuso','rotto','largo','Pensa a una porta.'],['Quale parola indica un colore?','giallo','porta','correre','Pensa al sole.'],['Quale parola significa più di uno?','libri','libro','libretto','Pensa a tanti libri.'],['Qual è il contrario di vicino?','lontano','sopra','prima','Pensa alla distanza.'],['Qual è il contrario di triste?','felice','stanco','freddo','Come ti senti quando giochi?']
]);
add('italiano','facile','lettura',[
 ['«Il cane dorme.» Chi dorme?','il cane','il gatto','la rana','Leggi chi fa l’azione.'],['«Sara mangia una mela.» Che cosa mangia?','una mela','una pera','una banana','Guarda dopo mangia.'],['«La palla è rossa.» Di che colore è?','rosso','verde','blu','Leggi la parola che descrive la palla.'],['«Leo va a scuola.» Dove va?','a scuola','al parco','in piscina','Cerca il luogo.'],['«Il sole brilla.» Che cosa brilla?','il sole','la luna','il lampione','Leggi l’inizio della frase.'],['«Ethan legge un libro.» Che cosa fa?','legge','corre','dorme','Cerca l’azione.'],['«La rana salta.» Quale animale salta?','la rana','il pesce','il cane','Leggi chi salta.'],['«La mamma apre la porta.» Che cosa apre?','la porta','la finestra','il libro','Cerca l’oggetto.'],['«Il cappello è sulla sedia.» Dove è?','sulla sedia','sul letto','nello zaino','Leggi la posizione.'],['«La neve è bianca.» Quale colore?','bianco','nero','rosso','Leggi l’aggettivo.'],['«Marco gioca con la palla.» Con che cosa gioca?','con la palla','con un libro','con un treno','Cerca l’oggetto.'],['«La nonna prepara del pane.» Chi prepara il pane?','la nonna','il nonno','Sara','Leggi chi fa l’azione.']
]);
add('italiano','facile','scrittura',[
 ['Quale parola inizia con P?','palla','cane','sole','Pronuncia l’inizio.'],['Quale parola inizia con M?','mare','rana','casa','Ascolta il primo suono.'],['Quale parola è scritta correttamente?','gatto','gato','gattto','Ascolta la doppia T.'],['Come si scrive il nome della cosa che calci giocando a calcio?','palla','pala','pallla','Palla ha due L.'],['Quale parola inizia con F?','fiore','sole','libro','Ascolta il primo suono.'],['Quale parola finisce con A?','casa','cane','sole','Ascolta l’ultima lettera.'],['Quale parola finisce con O?','libro','mela','casa','Ascolta la fine.'],['Completa: ___ sedia.','la','lo','il','Sedia è femminile.'],['Completa: ___ cane.','il','la','lo','Cane è maschile.'],['Quale parola è quella corretta?','scuola','sq uola','scuolla','Cerca SCU.'],['Quale frase comincia con la maiuscola?','Il sole splende.','il sole splende.','il Sole splende.','La prima lettera della frase è maiuscola.'],['Completa: ___ mela.','la','il','lo','Mela è femminile.']
]);
const plurals=[['cane','cani','cane','canes'],['gatto','gatti','gatto','gattes'],['fiore','fiori','fiore','fiores'],['libro','libri','libro','libres'],['albero','alberi','albero','alberes'],['amico','amici','amico','amicos'],['casa','case','casa','casi'],['sedia','sedie','sedia','sedii'],['palla','palle','palla','palli'],['pesce','pesci','pesce','pesces'],['mano','mani','mano','mane'],['matita','matite','matita','matiti'],['stella','stelle','stella','stelli'],['foglia','foglie','foglia','fogli'],['treno','treni','treno','trenes']];
for(const [sg,pl,a,b] of plurals)push('italiano','medio',Q('parole',`Come dici “${sg}” quando sono tanti?`,pl,a,b,'Pensa a più di uno.'));
add('italiano','medio','ortografia',[
 ['Come si scrive correttamente?','acqua','aqua','acua','Attenzione a CQU.'],['Completa: la pa__a rimbalza.','ll','l','lll','Ascolta la doppia L.'],['Quale parola ha la doppia T?','gatto','gato','gallo','Ascolta il suono della T.'],['Quale parola ha la doppia S?','sasso','saso','sanno','Ascolta il suono della S.'],['Come si scrive il nome dell’oggetto che apre la serratura?','chiave','ciave','kiave','Il gruppo CH mantiene il suono duro.'],['Come si scrive il nome del piccolo personaggio delle fiabe?','gnomo','niomo','gniomo','Ascolta GN.'],['Come si scrive il nome della parte verde dell’albero?','foglia','folia','fogliaa','Ascolta GLI.'],['Come si scrive il nome del dolce freddo che mangi in estate?','gelato','ghelato','jelato','Ascolta GE.'],['Completa: ___ zaino.','lo','il','la','Inizia con Z.'],['Completa: ___ libri.','i','la','lo','I libri sono più di uno.'],['Quale frase ha il punto giusto?','Oggi piove.','Oggi. piove','Oggi piove','Il punto chiude la frase.'],['Quale domanda è scritta correttamente?','Dove vai?','Dove vai.','dove vai?','La domanda finisce con il punto interrogativo.']
]);
add('italiano','medio','lettura',[
 ['«Leo prende l’ombrello perché piove.» Perché lo prende?','perché piove','perché è notte','perché corre','Cerca il motivo dopo perché.'],['«Prima mangio, poi gioco.» Che cosa faccio dopo mangiato?','gioco','dormo','mangio ancora','Poi indica quello che viene dopo.'],['«Sara presta il libro a Luca.» Chi riceve il libro?','Luca','Sara','Ethan','Cerca a chi è dato.'],['«Il pallone è sotto la panchina.» Dove devo cercare?','sotto la panchina','sopra la panchina','nel lago','Leggi la posizione.'],['«Giulia è felice perché ha trovato il suo cane.» Come si sente?','felice','triste','arrabbiata','Cerca la parola che esprime l’emozione.'],['«La sciarpa è blu e il cappello rosso.» Quale cosa è rossa?','il cappello','la sciarpa','entrambi','Leggi le due informazioni.'],['«Il cane corre verso il cancello.» Verso dove corre?','il cancello','la cucina','la stazione','Cerca la destinazione.'],['«Marco si lava le mani prima di pranzo.» Quando le lava?','prima di pranzo','dopo pranzo','di notte','Cerca la parola prima.'],['«Anna mette la matita nello zaino.» Dove è la matita?','nello zaino','sul tavolo','in tasca','Cerca il luogo.'],['«Gianni ha freddo, si mette il maglione.» Perché si veste?','ha freddo','ha caldo','ha fame','Cerca la causa.'],['«Mia porta due libri a scuola.» Quanti libri porta?','due','uno','tre','Leggi il numero.'],['«La torta è per la festa di Luca.» Di chi è la festa?','Luca','Mia','Gianni','Leggi l’ultima parte.']
]);
add('italiano','difficile','comprensione',[
 ['«Ethan cerca il pallone. Lo trova sotto il letto.» Dove lo trova?','sotto il letto','sul letto','in cucina','Collega le due frasi.'],['«Pioveva. Marta ha messo gli stivali prima di uscire.» Perché li ha messi?','per non bagnarsi i piedi','per avere caldo alle mani','per dormire','Collega la pioggia agli stivali.'],['«Il nonno prepara la merenda. Poi Ethan apparecchia.» Chi apparecchia?','Ethan','il nonno','la nonna','Leggi la seconda frase.'],['«Luca ha trovato una piuma. La mette in una scatola.» Che cosa mette nella scatola?','una piuma','un libro','una mela','La parola la riprende la piuma.'],['«Sara prende il quaderno e scrive il suo nome. Poi lo mette nello zaino.» Che cosa mette nello zaino?','il quaderno','il suo nome','la matita','Collega lo alla cosa nominata.'],['«La squadra ha perso la partita. I bambini si stringono la mano.» Che cosa fanno dopo la partita?','si stringono la mano','si arrabbiano tutti','giocano subito un’altra partita','Cerca l’azione nella seconda frase.'],['«La finestra era aperta e faceva freddo. Leo la chiude.» Che cosa chiude?','la finestra','la porta','lo zaino','La riprende la finestra.'],['«Mia ha un gatto bianco e un cane nero. Il cane dorme.» Quale animale dorme?','il cane nero','il gatto bianco','entrambi','Collega le due frasi.'],['«Il sentiero è bagnato. Per questo cammino piano.» Perché?','perché il sentiero è bagnato','perché il sentiero è asciutto','perché voglio correre','Il motivo è nella prima frase.'],['«Oggi non c’è scuola. Ethan resta a casa.» Dove resta?','a casa','a scuola','in biblioteca','Leggi la seconda frase.'],['«Dopo la pioggia è uscito il sole. Le pozzanghere iniziano ad asciugarsi.» Che cosa accade dopo la pioggia?','esce il sole','inizia a nevicare','si fa notte','Segui l’ordine.'],['«Un bambino vede un amico triste. Gli chiede se vuole giocare.» Come cerca di aiutarlo?','lo invita a giocare','lo lascia solo senza parlargli','gli prende il gioco','Leggi la seconda frase.']
]);
add('italiano','difficile','frasi',[
 ['Quale frase è nell’ordine giusto?','La rana salta nel prato.','Prato la rana nel salta.','Salta nel la prato rana.','Chi? Che cosa fa? Dove?'],['Completa: I bambini ___ nel cortile.','giocano','gioca','giocate','I bambini sono più di uno.'],['Completa: La bambina ___ una storia.','legge','leggono','leggete','La bambina è una sola.'],['Completa: Le mele sono ___.','rosse','rosso','rossa','Mele è femminile plurale.'],['Completa: Il gatto è ___.','nero','nere','neri','Gatto è maschile singolare.'],['Quale frase è una domanda?','Dove vai?','Vado a casa.','Che bel giorno!','Cerca il punto interrogativo.'],['Quale frase esprime una sorpresa?','Che meraviglia!','Dove vai?','Oggi è lunedì.','Il punto esclamativo esprime emozione.'],['Quale frase racconta cosa è successo ieri?','Ieri ho giocato.','Domani giocherò.','Ora gioco.','Ieri è già passato.'],['Quale frase indica che cosa accadrà domani?','Domani andrò al parco.','Ieri ero al parco.','Ora sono al parco.','Domani viene dopo oggi.'],['Quale frase nega qualcosa?','Marta non ha sete.','Marta ha sete.','Marta beve.','Cerca non.'],['Quale frase è separata bene in parole?','Il cane corre.','Ilcanecorre.','Il canecorre.','Ogni parola ha il suo spazio.'],['Quale frase contiene un’esclamazione?','Che bella isola!','Dov’è l’isola?','Vedo un’isola.','Cerca il punto esclamativo.']
]);
add('italiano','difficile','ortografia',[
 ['Quale frase è scritta bene?','La mamma prepara il pranzo.','la mama prepara il pranzo','La mama prepara il pranzo.','Controlla doppia M, maiuscola e punto.'],['Quale parola completa la frase? «Ho bevuto un bicchiere d’___.»','acqua','aqua','acua','CQU.'],['Quale frase contiene una parola con doppia corretta?','Il gatto dorme.','Il gato dorme.','Il gattto dorme.','Ascolta la doppia T.'],['Completa: Il ba__ino gioca.','mb','nb','mm','Prima di B usa M.'],['Completa: Il ca__o è nel prato.','mp','np','pp','Prima di P usa M.'],['Scegli la frase che usa bene il punto interrogativo.','Quando parti?','Quando parti.','Quando parti!','È una domanda.'],['Come si scrive il nome dell’oggetto con le pagine per i compiti?','quaderno','cuaderno','quadernio','Cerca QU.'],['Come si scrive il nome dell’oggetto che indossi sulla testa?','cappello','capello','cappelo','Ascolta le due P e le due L.'],['Come si scrive il nome della posata per mangiare la minestra?','cucchiaio','cuciaio','cuchiaio','Ascolta i suoni CHI.'],['Completa: Nel cielo ci sono tante ___.','stelle','stela','stella','Ce n’è più di una.'],['Quale frase ha tutti gli spazi e il punto?','Ethan gioca a calcio.','Ethangioca a calcio.','Ethan gioca a calcio','Controlla gli spazi e il punto.'],['Quale parola ha due consonanti uguali una accanto all’altra?','tetto','cane','casa','Cerca le lettere ripetute.']
]);
// MAT.I.03, .04, .06: recognize patterns, classify and sequence.
const marks=['●','▲','■','★'];
for(let n=1;n<=30;n++){
 for(const l of L){
  const step=l==='facile'?1:l==='medio'?2:3;
  push('logica',l,num('ritmi',`Completa: ${n}, ${n+step}, ${n+2*step}, …`,n+3*step,`Cerca il passo: aggiungi ${step}.`));
 }
}
for(const [i,a] of marks.entries())for(const [j,b] of marks.entries())if(i!==j){
 push('logica','facile',Q('ritmi',`Continua: ${a} ${b} ${a} ${b} …`,a,b,marks[(j+1)%4]===a?marks[(j+2)%4]:marks[(j+1)%4],'Si ripetono due simboli.'));
 push('logica','medio',Q('ritmi',`Continua: ${a} ${b} ${b} ${a} ${b} ${b} …`,a,b,marks.find(m=>m!==a&&m!==b),'Cerca il gruppo di tre simboli.'));
 for(const c of marks.filter(m=>m!==a&&m!==b))push('logica','difficile',Q('ritmi',`Quale simbolo manca? ${a} ${b} ${c} ${a} … ${c}`,b,a,c,'Si ripete il gruppo di tre.'));
}
const groups=[['mela','pera','banana','sedia'],['cane','gatto','rana','libro'],['matita','penna','gomma','scarpa'],['sedia','tavolo','armadio','pesce'],['treno','auto','bus','fiore'],['rosso','verde','blu','pallone'],['scarpe','calze','maglietta','piatto'],['cucchiaio','forchetta','coltello','palla'],['albero','fiore','erba','bicicletta'],['pallone','racchetta','rete','pentola'],['pane','mela','carota','chiave'],['letto','cuscino','coperta','quaderno']];
for(const [a,b,c,d] of groups){
 push('logica','facile',Q('gruppi',`Quale non appartiene al gruppo: ${a}, ${b}, ${d}?`,d,a,b,'Due oggetti appartengono allo stesso gruppo.'));
 push('logica','medio',Q('gruppi',`Aggiungi un elemento al gruppo: ${a}, ${b}, …`,c,d,'nessuno dei due','Cerca qualcosa dello stesso tipo.'));
 push('logica','difficile',Q('gruppi',`Quali due parole possono stare insieme come ${a} e ${b}?`,`${b} e ${c}`,`${a} e ${d}`,`${c} e ${d}`,'Usa lo stesso criterio del primo gruppo.'));
}
const days=['lunedì','martedì','mercoledì','giovedì','venerdì','sabato','domenica'];
for(const [i,d] of days.entries()){
 push('logica','facile',Q('sequenze',`Se oggi è ${d}, che giorno è domani?`,days[(i+1)%7],days[(i+2)%7],days[(i+6)%7],'Fai un passo avanti nella settimana.'));
 push('logica','medio',Q('sequenze',`Se oggi è ${d}, che giorno era ieri?`,days[(i+6)%7],days[(i+1)%7],days[(i+5)%7],'Fai un passo indietro.'));
 push('logica','difficile',Q('sequenze',`Oggi è ${d}. Che giorno sarà tra due giorni?`,days[(i+2)%7],days[(i+1)%7],days[(i+3)%7],'Conta due giorni avanti.'));
}
const names=['Ethan','Mia','Luca','Sara','Leo','Anna','Marco','Giulia','Nina','Tom'];
for(let i=0;i<names.length;i++){
 const [a,b,c]=[names[i],names[(i+1)%10],names[(i+2)%10]];
 push('logica','facile',Q('sequenze',`In fila ci sono ${a}, ${b}, ${c}, in quest’ordine. Chi è il primo?`,a,b,c,'Guarda il primo nome.'));
 push('logica','medio',Q('sequenze',`${a} è davanti a ${b}. ${b} è davanti a ${c}. Chi è in mezzo?`,b,a,c,'Immagina la fila.'));
 push('logica','difficile',Q('sequenze',`${a} è davanti a ${b}. ${b} è davanti a ${c}. Se ${a} va in fondo, chi è davanti adesso?`,b,c,a,'Sposta il primo alla fine e ricostruisci la fila.'));
}
// MAT.I.03 & .05: shapes in the surrounding world, relative position,
// comparison of lengths, informal units. No perimeter formula or geometry jargon.
add('geometria','facile','forme',[
 ['Quale forma ha la moneta vista di fronte?','cerchio','quadrato','triangolo','Il bordo è rotondo.'],['Quale forma ha il foglio del quaderno?','rettangolo','cerchio','triangolo','Ha quattro angoli.'],['Quanti lati ha un triangolo?','3','4','5','Conta i lati.'],['Quanti lati ha un quadrato?','4','3','5','Pensa a una piastrella.'],['Quale figura non ha angoli?','cerchio','quadrato','triangolo','Il bordo è tutto curvo.'],['A quale forma assomiglia un pallone?','sfera','cubo','cilindro','È rotondo in ogni direzione.'],['A quale forma assomiglia un dado?','cubo','sfera','cono','Ha facce quadrate.'],['Quanti angoli ha un triangolo?','3','4','2','Conta i punti dove i lati si incontrano.'],['Quale figura è un triangolo?','▲','●','■','Cerca tre lati.'],['Quale figura è un quadrato?','■','●','▲','Cerca quattro lati uguali.'],['Quale forma ha il bordo di una ruota?','cerchio','rettangolo','triangolo','Le ruote sono rotonde.'],['Quale oggetto ha una superficie curva in tutte le direzioni?','pallina','libro','dado','Immagina una sfera.']
]);
add('geometria','medio','forme',[
 ['Quanti angoli ha un rettangolo?','4','3','6','Pensa alla porta.'],['Quale figura ha tutti i quattro lati uguali?','quadrato','rettangolo lungo','triangolo','Confronta i lati.'],['Quale oggetto assomiglia a un cilindro?','lattina','pallone','foglio','Ha due basi rotonde.'],['Quale oggetto assomiglia a un cono?','cono gelato','dado','pallone','Ha una punta e una base rotonda.'],['Quale dei due ha più lati?','quadrato','triangolo','ne hanno lo stesso numero','Conta i lati.'],['Quale dei due ha meno angoli?','triangolo','rettangolo','ne hanno lo stesso numero','Conta gli angoli.'],['Due cerchi di grandezza diversa hanno…','la stessa forma','forme diverse','quattro angoli','La dimensione cambia, la forma resta.'],['Un rettangolo ha i lati opposti…','uguali a due a due','tutti rotondi','tre in tutto','Osserva il lato in alto e quello in basso.'],['Una scatola a forma di cubo ha facce…','quadrate','rotonde','triangolari','Pensa a un dado.'],['Quale figura ha più angoli?','rettangolo','triangolo','cerchio','Conta gli angoli.'],['Una linea che torna al punto di partenza è…','chiusa','sempre diritta','aperta','Le estremità si incontrano.'],['Quale oggetto può stare dritto e anche rotolare su un fianco?','lattina','libro','mattonella quadrata','Pensa a una base piatta e un lato curvo.']
]);
add('geometria','difficile','forme',[
 ['Piego a metà un quadrato, da un lato al lato opposto. Quale forma hanno le due parti se la piega è diritta e passa nel centro?','rettangoli','cerchi','triangoli','Immagina due metà uguali.'],['Traccio una linea da un angolo di un quadrato a quello opposto. Quali due figure ottengo?','due triangoli','due cerchi','due quadrati','Immagina il taglio da un angolo a quello opposto.'],['Due quadrati uguali messi uno accanto all’altro lungo un lato formano…','un rettangolo','un cerchio','un triangolo','Guarda soltanto il contorno esterno.'],['Giro un triangolo sul tavolo, senza tagliarlo. La sua forma…','resta uguale','diventa un cerchio','diventa un quadrato','Girare non cambia il numero dei lati.'],['Quale disegno puoi ottenere tracciando il bordo di una moneta?','un cerchio','un quadrato','un triangolo','Segui il bordo.'],['Una scatola ha tutte le facce quadrate uguali. Quale forma ha?','cubo','sfera','cono','Pensa alle facce di un dado.'],['Appoggio la base rotonda di una lattina su un foglio e seguo il contorno. Quale forma disegno?','cerchio','triangolo','rettangolo','Guarda la base.'],['Pieghi un foglio rettangolare a metà, unendo perfettamente i due lati corti. Quali forme hanno le due metà?','due rettangoli','due cerchi','due triangoli','Immagina la linea da un lato lungo all’altro.'],['Piegando un cerchio esattamente a metà, le due metà…','combaciano','non possono mai coincidere','diventano quadrati','Immagina due metà uguali.'],['Quale figura posso disegnare con tre bastoncini della stessa lunghezza?','triangolo','quadrato','cerchio','Un bastoncino per ogni lato.'],['Quanti lati hanno insieme due triangoli separati?','6','4','5','Conta tre lati per ciascuno.'],['Una scatola da scarpe ha una faccia lunga di forma…','rettangolare','circolare','triangolare','Guarda il lato lungo della scatola.']
]);
for(let n=2;n<=18;n++){
 push('geometria','facile',Q('misure',`Quale nastro è più lungo: ${n} o ${n+3} cubetti?`,`${n+3} cubetti`,`${n} cubetti`,'sono uguali','Confronta il numero di cubetti uguali.'));
 push('geometria','medio',num('misure',`Un nastro misura ${n+(n%5)+1} cubetti e l’altro ${n} cubetti. Di quanti cubetti è più lungo il primo?`,(n%5)+1,'Conta quanto manca al più corto.'));
 push('geometria','difficile',num('misure',`Un percorso è lungo ${n} passi, un altro ${n+2} passi. Quanti passi fai percorrendoli uno dopo l’altro?`,2*n+2,'Somma i passi dei due percorsi.'));
}
const placePairs=[['sopra','sotto',['al tavolo','alla panchina','al banco','al letto']],['davanti','dietro',['al cancello','alla porta','alla sedia','alla scatola']],['a destra','a sinistra',['alla scatola','alla panchina','al tavolo','al cancello']],['dentro','fuori',['alla scatola','allo zaino','al cesto','alla borsa']]];
for(const [a,b,objects] of placePairs){
 for(const x of objects){
  push('geometria','facile',Q('spazio',`Pensa al pallone rispetto ${x}: è ${a}. Qual è la posizione opposta?`,b,a,'nello stesso punto','Pensa alle due posizioni opposte.'));
 }
}
// Clarify concrete spatial relations and comparison rather than abstract formulas.
add('geometria','medio','spazio',[
 ['Hai una matita a destra del libro. Dove devi allungare la mano per prenderla?','a destra','a sinistra','dietro','Immagina il libro davanti a te.'],['Il cappello è sotto il tavolo. Dove guardi?','sotto','sopra','dentro il cappello','Cerca la posizione.'],['Il dado è dentro una scatola chiusa. Cosa devi fare per prenderlo?','aprire la scatola','mettere il dado fuori senza aprire','guardare sotto il tavolo','Il dado è all’interno.'],['La porta è dietro di te. Per guardarla devi…','girarti','alzare solo gli occhi','sederti','È alle tue spalle.'],['La freccia punta verso l’alto: ↑. Quale direzione indica?','sopra','sotto','a sinistra','Segui la punta.'],['La freccia punta a sinistra: ←. Da che parte vai?','sinistra','destra','sopra','Segui la punta.'],['La freccia punta a destra: →. Da che parte vai?','destra','sinistra','sotto','Segui la punta.'],['Il libro è accanto alla matita. Quale oggetto è più vicino alla matita?','il libro accanto','una finestra lontana','il cancello fuori','Accanto significa vicino.'],['Una figura è fra un cerchio e un triangolo. Dove si trova?','in mezzo','sopra entrambi','lontana da entrambi','Fra significa tra due elementi.'],['Il pallone è fuori dalla rete. Per metterlo dentro devi…','spostarlo oltre la rete','lasciarlo dov’è','portarlo fuori ancora','Immagina l’interno e l’esterno.']
]);
add('geometria','difficile','spazio',[
 ['Parti dal quadrato centrale e segui ↑ →. Dove arrivi?','in alto a destra','in basso a sinistra','in alto a sinistra','Un passo sopra, poi destra.'],['Parti dal centro e segui ↓ ←. Dove arrivi?','in basso a sinistra','in alto a destra','in basso a destra','Sotto, poi sinistra.'],['Parti dal centro e segui ↑ ←. Dove arrivi?','in alto a sinistra','in basso a destra','in alto a destra','Prima sopra, poi sinistra.'],['Parti dal centro e segui ↓ →. Dove arrivi?','in basso a destra','in alto a sinistra','in basso a sinistra','Prima sotto, poi destra.'],['Fai un passo a destra e poi un passo a sinistra uguale. Dove sei?','al punto di partenza','a destra del punto iniziale','a sinistra del punto iniziale','I passi sono opposti.'],['Fai due passi avanti e uno indietro uguali. Rispetto alla partenza sei…','un passo avanti','due passi indietro','al punto di partenza','Togli l’ultimo passo.'],['Una fila è ▲ ● ■. Se scambi il primo e l’ultimo simbolo, cosa ottieni?','■ ● ▲','● ▲ ■','▲ ■ ●','Il simbolo centrale resta al suo posto.'],['Una fila è ■ ▲ ●. Quale simbolo è al centro dopo aver invertito tutta la fila?','▲','■','●','Il centro non cambia.'],['Hai due nastri uguali. Pieghi uno in due parti uguali: quale confronto è corretto?','ogni metà è più corta del nastro intero','ogni metà è più lunga','una metà è lunga come tutto il nastro','Pensa a ciascuna metà.'],['Parti dalla porta, vai alla panchina e poi alla fontana. Per tornare per lo stesso percorso incontri prima…','la panchina','la porta direttamente','un lago','Inverti l’ordine del percorso.']
]);
// AMB.I.01-.04: orientation and local everyday environments, relative
// locations, routes and simple symbolic maps (not formal cartography).
add('geografia','facile','luoghi',[
 ['Dove vai per imparare insieme ai compagni?','a scuola','alla stazione','al lago','Pensa all’aula.'],['Dove prendi un treno?','alla stazione','in piscina','in biblioteca','Cerca i binari.'],['Dove puoi prendere in prestito un libro?','in biblioteca','in farmacia','al campo','Pensa a scaffali pieni di libri.'],['Quale luogo ha spesso molti alberi?','bosco','parcheggio','palestra','Pensa alla natura.'],['Dove trovi l’acqua di un lago?','nel lago','sul tetto','nel prato asciutto','È uno specchio d’acqua.'],['Dove attraversi una strada in sicurezza con un adulto?','sulle strisce pedonali','in mezzo alle auto','sui binari','Cerca il passaggio per i pedoni.'],['Quale mezzo cammina sui binari?','treno','barca','bicicletta','Pensa alla stazione.'],['Dove puoi allenarti a calcio?','al campo','in farmacia','in biblioteca','Serve uno spazio per giocare.'],['Quale mezzo si sposta sull’acqua?','barca','treno','auto','Pensa al lago.'],['Quale elemento trovi in un parco giochi?','scivolo','binario ferroviario','pista di decollo','Pensa ai giochi.'],['In quale luogo puoi comprare pane?','panetteria','stazione','piscina','Pensa al fornaio.'],['Quale luogo appartiene all’ambiente naturale?','prato','garage','ufficio','Cerca ciò che non è costruito.']
]);
add('geografia','facile','orientamento',[
 ['Casa 🏠 — albero 🌳 — scuola 🏫. Che cosa c’è in mezzo?','albero','casa','scuola','Guarda l’oggetto centrale.'],['Biblioteca 📚 — ponte 🌉 — porto ⚓. Che cosa c’è in mezzo?','ponte','porto','biblioteca','Guarda al centro.'],['La scuola è vicina a casa. È…','a poca distanza','molto lontana','sulla Luna','Vicino significa poca distanza.'],['Il cancello è davanti a te. Dove vai per raggiungerlo?','avanti','indietro','in alto','Segui la direzione.'],['La panchina è dietro di te. Per vederla devi…','girarti','guardare il pavimento','alzare la mano','È alle tue spalle.'],['Casa è a sinistra del parco. Da che parte cerchi casa?','a sinistra','a destra','sopra il parco','Leggi la direzione.'],['Il negozio è a destra della scuola. Dove lo cerchi?','a destra','a sinistra','dentro la scuola','Leggi la direzione.'],['Il ponte è fra due rive. A che cosa serve?','a passare da una riva all’altra','a volare','a scaldare l’acqua','Collega due sponde.'],['Un sentiero va in alto verso la montagna. Cammini…','in salita','in discesa','sotto il lago','La cima è più alta.'],['La fontana è accanto alla panchina. Sono…','vicine','lontanissime','una dentro l’altra','Accanto significa vicino.'],['Il cancello è all’entrata della scuola. Dove lo trovi?','all’ingresso','sul tetto','in un altro paese','Cerca il punto di entrata.'],['La strada è tra casa e scuola. Dove si trova?','in mezzo','solo sopra il tetto','lontano da entrambe','Tra significa fra due luoghi.']
]);
add('geografia','facile','paesaggio',[
 ['Quale elemento è costruito dalle persone?','casa','albero','nuvola','Pensa a chi lo costruisce.'],['Quale elemento è naturale?','montagna','strada','parcheggio','Non è costruito dalle persone.'],['Dove cresce normalmente l’erba?','nel prato','nel mare profondo','sul pavimento della classe','Pensa al terreno.'],['Dove scorre un ruscello?','in un piccolo corso d’acqua','in una sala','sopra la lavagna','Pensa all’acqua che scorre.'],['Dove trovi una spiaggia?','vicino all’acqua','dentro la scuola','sul tetto','Pensa alla riva.'],['Quale luogo è più alto?','la cima della montagna','il fondovalle','la riva del lago','Pensa a una salita.'],['Quale elemento serve alle auto per spostarsi?','strada','prato','lago','Cerca una costruzione.'],['Quale oggetto aiuta a trovare un luogo su un disegno?','mappa','cucchiaio','termometro','Rappresenta i posti.'],['Che cosa vedi spesso in città?','case e strade','solo alberi selvatici','solo acqua','Pensa alle persone che abitano lì.'],['Che cosa puoi vedere in campagna?','campi coltivati','solo palazzi alti','soltanto treni','Pensa agli orti e ai contadini.']
]);
const routePlaces=[['🏠 Casa','🌳 Parco','🏫 Scuola'],['📚 Biblioteca','🌉 Ponte','⚓ Porto'],['🏫 Scuola','🚏 Fermata','🏠 Casa'],['🏟️ Campo','🌳 Albero','⛲ Fontana'],['🚉 Stazione','🏪 Negozio','🏠 Casa'],['🏠 Casa','⛲ Fontana','🏟️ Campo'],['⚓ Porto','🌉 Ponte','🏰 Castello'],['🏫 Scuola','📚 Biblioteca','🌳 Parco'],['🏠 Casa','🚏 Fermata','📚 Biblioteca'],['🏟️ Campo','🏪 Negozio','🚉 Stazione'],['🌳 Parco','🌉 Ponte','🏫 Scuola'],['🚏 Fermata','⛲ Fontana','🏠 Casa']];
for(const [a,b,c] of routePlaces){
 push('geografia','medio',Q('percorsi',`Percorso: ${a} → ${b} → ${c}. Parti dal primo posto. Che cosa incontri prima dell’ultimo?`,b,a,c,'Segui la freccia.'));
 push('geografia','difficile',Q('percorsi',`Percorso: ${a} → ${b} → ${c}. Per tornare dall’ultimo al primo sullo stesso sentiero, dove passi subito dopo la partenza?`,b,a,c,'Inverti il percorso.'));
}
const legend=[['★','scuola','biblioteca','fermata'],['●','fontana','parco','negozio'],['▲','cima','ponte','scuola'],['■','casa','parco','porto'],['✚','farmacia','stazione','biblioteca'],['⚓','porto','palestra','scuola'],['📚','biblioteca','parco','stazione'],['🚏','fermata','campo','lago'],['🌳','parco','piazza','casa'],['🌉','ponte','porto','scuola'],['🏟️','campo','casa','farmacia'],['⛲','fontana','ponte','bosco']];
for(const [sym,ok,a,b] of legend){
 push('geografia','medio',Q('mappa',`Legenda della mappa: ${sym} = ${ok}. Che cosa trovi dove compare ${sym}?`,ok,a,b,'Leggi la legenda.'));
 const other=legend.find(x=>x[1]!==ok);
 push('geografia','difficile',Q('mappa',`Legenda: ${sym} = ${ok}; ${other[0]} = ${other[1]}. Vuoi andare a “${ok}”. Quale simbolo segui?`,sym,other[0],'?', 'Usa la legenda per scegliere.'));
}
for(let n=2;n<=12;n++){
 push('geografia','medio',Q('orientamento',`Dal campo alla panchina ci sono ${n} passi, al cancello ${n+4}. Quale è più vicino al campo?`,'panchina','cancello','sono uguali','Confronta i passi.'));
 push('geografia','difficile',Q('orientamento',`Da casa al parco ci sono ${n} passi, dal parco a scuola altri ${n+3}. Segui quel percorso. Quanti passi fai in tutto?`,2*n+3,n+3,n,'Unisci i due tratti.'));
}
// AMB.I.01-.04: observations, relationships, simple investigations,
// everyday temporal sequence and family history, rather than technical taxonomy.
add('scienze','facile','natura',[
 ['Di che cosa ha bisogno una piantina per crescere?','acqua e luce','caramelle','giocattoli','Pensa a pioggia e sole.'],['Quale parte della pianta è sotto terra?','radici','fiore','foglia','Cerca ciò che assorbe l’acqua.'],['Quale animale vive nell’acqua?','pesce','cane','gallina','Pensa al lago.'],['Quale animale ha le penne?','uccello','gatto','rana','Pensa alle ali.'],['Quale animale ha le orecchie molto lunghe?','coniglio','pesce','formica','Pensa a chi salta nel prato.'],['Quale cosa trovi su un albero in primavera?','foglie nuove','mattoni','ruote','Pensa a quando le piante crescono.'],['Cosa può nascere da un seme?','una piantina','una pietra','un libro','Il seme germoglia.'],['Quale cosa cade quando piove?','gocce d’acqua','sassi','foglie di carta','Pensa alle nuvole.'],['Quale di questi animali ha ali e normalmente vola?','farfalla','pesce','cane','Ha le ali.'],['In quale stagione spesso cadono le foglie?','autunno','estate','primavera','Arriva dopo l’estate.'],['Da dove arriva molta luce durante il giorno?','sole','lampada spenta','luna','Pensa al cielo di giorno.'],['Che cosa diventa il ghiaccio quando si scalda?','acqua','terra','legno','Il ghiaccio si scioglie.']
]);
add('scienze','facile','corpo',[
 ['Con quale organo vedi?','occhi','orecchie','naso','Usi la vista.'],['Con quale parte del corpo senti i suoni?','orecchie','occhi','piedi','Pensa all’ascolto.'],['Con che cosa riconosci un profumo?','naso','gomito','occhio','Usi l’olfatto.'],['Con che cosa riconosci un sapore?','lingua','ginocchio','mano','È nella bocca.'],['Quale abitudine pulisce i denti?','lavarli con lo spazzolino','mangiare solo dolci','non lavarli','Pensa allo spazzolino.'],['Cosa fai prima di mangiare per tenere pulite le mani?','le lavi','le sporchi','le copri di terra','Acqua e sapone.'],['Quale cosa bevi se hai sete?','acqua','sabbia','gesso','Pensa a una bevanda.'],['Cosa indossi se fuori fa freddo?','giacca','costume da bagno','solo ciabatte','Pensa a coprirti.'],['Quale cosa fai per riposarti la notte?','dormi','corri tutta la notte','mangi solo dolci','Pensa al letto.'],['Con quale senso senti che una pietra è ruvida?','tatto','udito','olfatto','Tocca la superficie.']
]);
add('scienze','facile','tempo',[
 ['Quale momento viene prima del pranzo?','mattina','sera','notte','Segui la giornata.'],['Se oggi è lunedì, che giorno è domani?','martedì','domenica','venerdì','Conta avanti.'],['Quale evento avviene prima?','nascere','diventare adulto','andare a scuola','Pensa alla tua vita.'],['Quale foto racconta il passato?','una foto di quando eri piccolo','una foto che scatterai domani','un disegno senza data del futuro','Il passato è già accaduto.'],['Che cosa usi per vedere i giorni del mese?','calendario','righello','bussola','Mostra le date.'],['Quale stagione viene dopo l’estate?','autunno','primavera','inverno','Pensa alle foglie.'],['Quando vai a dormire di solito?','la sera','a metà mattina','all’inizio del pranzo','Pensa alla giornata.'],['Cosa racconta un nonno della sua infanzia?','un ricordo','una previsione certa','una cosa che deve ancora accadere','Ha vissuto quel momento.'],['Quale evento avviene dopo che finisci la scuola del mattino?','il pranzo','la colazione dello stesso giorno','la sveglia dello stesso giorno','Segui l’ordine del giorno.'],['Quale parola indica il passato?','ieri','domani','fra un anno','Pensa al giorno prima di oggi.']
]);
add('scienze','medio','natura',[
 ['Quale piccolo animale diventa una farfalla?','bruco','pulcino','girino','Cresce e si trasforma.'],['Quale piccolo animale diventa una rana?','girino','gattino','bruco','Vive inizialmente nell’acqua.'],['Quale animale usa le pinne nell’acqua?','pesce','cane','aquila','Pensa a come nuota.'],['Quale animale mangia soprattutto erba?','mucca','leone','tigre','Pensa a chi pascola.'],['Quale animale produce il miele?','ape','farfalla','rana','Visita i fiori.'],['Quale materiale lascia passare la luce?','vetro trasparente','cartone spesso','legno','Guarda attraverso il vetro.'],['Che cosa diventa l’acqua in un congelatore?','ghiaccio','olio','sabbia','Pensa al freddo.'],['Quale oggetto attira una calamita?','chiodo di ferro','pezzo di legno','foglio di carta','Pensa a un metallo magnetico.'],['Quale cosa aiuta a osservare un insetto da vicino?','lente d’ingrandimento','cucchiaio','calendario','Fa vedere più grande.'],['Se il terreno di una piantina è molto asciutto, cosa puoi controllare?','se ha bisogno di acqua','se sa leggere','se ha bisogno di sassi','Le piante usano acqua.'],['Quale azione è utile per risparmiare acqua?','chiudere il rubinetto mentre ti lavi i denti','lasciarlo aperto sempre','rompere il tubo','Usa solo l’acqua necessaria.'],['Dopo una giornata di sole, una piccola pozzanghera diventa spesso…','più piccola','più grande senza altra acqua','una pietra','Parte dell’acqua passa nell’aria.']
]);
add('scienze','medio','corpo',[
 ['Dopo una corsa, il cuore batte di solito…','più velocemente','sempre identico','si ferma','Il corpo lavora di più.'],['Se una stanza è buia, quale cosa aiuta a vedere?','accendere una luce','chiudere gli occhi','tappare le orecchie','La vista ha bisogno di luce.'],['Se chiudi gli occhi, come puoi capire se un tessuto è morbido?','toccandolo','ascoltandolo soltanto','guardandolo','Usa il tatto.'],['Perché ci laviamo le mani dopo aver giocato nella terra?','per togliere sporco','per renderle più lunghe','per cambiare il colore degli occhi','Acqua e sapone puliscono.'],['Quale azione protegge la pelle quando il sole è molto forte?','stare anche all’ombra','restare al sole senza protezione tutto il giorno','coprirsi di sabbia','Cerca un posto riparato.'],['Quale organo senti battere quando appoggi la mano sul petto?','cuore','orecchio','dente','Ascolta il battito.'],['Quale parte del corpo ti aiuta a sostenerti?','ossa','capelli','unghie','Sono dure e formano lo scheletro.'],['Se devi fare sport, che cosa è utile portare?','acqua','solo caramelle','un sasso','Il corpo ha bisogno d’acqua.'],['Quale cosa aiuta il corpo a riprendersi dopo una lunga giornata?','dormire abbastanza','non riposare mai','stare sveglio tutta la notte','Il sonno aiuta a recuperare.'],['Quale senso usi quando annusi un fiore?','olfatto','vista','udito','Pensa al naso.']
]);
add('scienze','medio','tempo',[
 ['Metti in ordine: prima pianti un seme, poi…','cresce una piantina','il seme legge','diventa un sasso','Pensa alla crescita.'],['Quale oggetto ti aiuta a capire com’eri alcuni anni fa?','una vecchia foto di famiglia','un calendario del prossimo anno','un biglietto futuro','Mostra qualcosa già accaduto.'],['Prima degli smartphone, quale mezzo si usava per scrivere a una persona lontana?','lettera di carta','videochiamata','app di chat','Pensa alla posta.'],['Come puoi sapere com’era la scuola dei nonni?','chiedere loro di raccontarla','guardare soltanto il futuro','indovinare senza ascoltare','Una testimonianza racconta il passato.'],['Dopo l’inverno che stagione arriva di solito?','primavera','estate subito','autunno','Segui il ciclo delle stagioni.'],['Se oggi è venerdì, ieri era…','giovedì','sabato','lunedì','Conta indietro di un giorno.'],['Quale oggetto può mostrare quando sei nato?','certificato o foto datata','una foto di domani','il menu di oggi','Cerca una traccia del passato.'],['Metti in ordine: mi alzo, faccio colazione, poi…','vado a scuola','mi alzo di nuovo prima','dormo la notte precedente','Segui la mattina.'],['Quale stagione è solitamente più fredda in Ticino?','inverno','estate','primavera','Pensa alla neve e al freddo.'],['Quale parola indica una cosa che deve ancora succedere?','domani','ieri','l’anno scorso','Pensa al futuro.']
]);
add('scienze','difficile','osservazione',[
 ['Due piantine uguali: una riceve acqua e l’altra no. Che cosa puoi osservare dopo alcuni giorni?','quale cresce meglio','quale sa parlare','quale ha più scarpe','Confronta la crescita.'],['Metti due cubetti di ghiaccio, uno al sole e uno all’ombra. Quale dovrebbe sciogliersi prima?','quello al sole','quello all’ombra','nessuno si scioglie mai','Il sole scalda.'],['Una calamita attira un chiodo di ferro ma non un pezzo di legno. Che cosa puoi concludere?','non tutti i materiali sono attratti','tutte le cose sono attratte','il legno è sempre magnetico','Confronta i due risultati.'],['Un foglio di cartone davanti a una lampada crea un’ombra netta. Perché?','il cartone blocca molta luce','il cartone produce il sole','la luce passa tutta attraverso','Pensa al passaggio della luce.'],['Due piantine hanno acqua, ma una resta sempre al buio. Che cosa è utile confrontare dopo alcuni giorni?','il loro sviluppo','il nome del vaso','la velocità del vento del mese scorso','Osserva il cambiamento.'],['Una foglia secca si rompe facilmente, una fresca si piega. Che cosa hai osservato?','la foglia secca è più fragile','le foglie sono tutte identiche','la foglia fresca è di metallo','Confronta quello che succede.'],['Vuoi capire se un oggetto galleggia. Quale prova semplice puoi fare con un adulto?','metterlo in acqua e osservare','metterlo in un cassetto','misurare solo il colore','Osserva se resta sulla superficie.'],['Dopo aver bagnato due panni uguali, uno viene steso al sole e uno al chiuso. Che cosa confronti?','quale si asciuga prima','quale è scritto meglio','quale pesa esattamente un chilo senza misurare','Guarda l’asciugatura.'],['Per capire come cresce una pianta in una settimana, quale metodo è utile?','osservarla e disegnarla ogni giorno','guardarla una sola volta e indovinare','cambiarla ogni giorno con una diversa','Raccogli osservazioni nel tempo.'],['Piove e il terreno fuori è bagnato. Quale osservazione puoi fare?','il terreno ha ricevuto acqua','il terreno è sicuramente caldo','non può esserci acqua','Collega la pioggia al terreno.'],['Una pianta ha foglie mosce quando il terreno è secco. Cosa può aver bisogno di ricevere?','acqua','carta','sassi','Ricorda ciò che una pianta usa per crescere.'],['Due oggetti cambiano temperatura al sole e all’ombra. Che cosa puoi usare per confrontarli con un adulto?','termometro','righello','bussola','Serve a misurare la temperatura.']
]);
add('scienze','difficile','corpo',[
 ['Dopo aver giocato a calcio Ethan ha sete. Quale scelta lo aiuta?','bere acqua e riposare un po’','ignorare sempre la sete','bere sabbia','Ascolta il proprio corpo.'],['Un amico non riesce a leggere un cartello al buio. Per aiutarlo puoi…','illuminare il cartello','coprire il cartello','spegnere tutte le luci','Serve luce per leggere.'],['Un bambino vuole attraversare una strada. Quale scelta è più sicura?','andare con un adulto sulle strisce e controllare','correre tra le auto','attraversare senza guardare','Pensa alla sicurezza.'],['Hai le mani sporche di terra. Prima di fare merenda devi…','lavarle con acqua e sapone','toccare tutto il cibo','asciugarle senza pulirle','Togli lo sporco.'],['Un bambino è stanco dopo una corsa. Che cosa può fare?','fermarsi, respirare e riposare','continuare finché sta male','non bere mai','Ascolta il proprio corpo.'],['In una giornata fredda e piovosa devi uscire. Cosa porti?','giacca e ombrello','solo costume da bagno','nulla anche se hai freddo','Proteggiti da freddo e pioggia.'],['Se un compagno è triste, cosa puoi fare?','chiedergli se ha bisogno di aiuto','prenderlo in giro','ridere di lui','Rispetta le emozioni degli altri.'],['Perché è utile fare una pausa durante un lavoro lungo?','per riposare e ritrovare attenzione','per non imparare mai','per dimenticare tutto','Pensa al benessere.'],['Se senti un forte rumore, quale organo è coinvolto?','orecchie','occhi','lingua','Usi l’udito.'],['Per capire se una bevanda è calda senza bere subito, cosa fai?','chiedi a un adulto e aspetti che si raffreddi','la bevi di colpo','ci metti la mano dentro','Meglio essere prudenti.']
]);
add('scienze','difficile','tempo',[
 ['Tre foto mostrano Ethan neonato, a scuola dell’infanzia e in seconda. Quale viene prima?','Ethan neonato','Ethan in seconda','Ethan alla scuola dell’infanzia','Segui la crescita.'],['Vuoi confrontare com’era il parco prima e oggi. Quale coppia è utile?','una vecchia foto e una foto attuale dello stesso parco','due foto di posti diversi senza data','una foto del futuro','Confronta lo stesso luogo in due momenti.'],['Il nonno mostra il suo vecchio quaderno. Che cosa puoi capire?','come scriveva quando era bambino','cosa pensa ogni suo amico oggi','quando pioverà domani','È una traccia del passato.'],['Metti in ordine: seme, piantina, pianta grande. Quale fase è in mezzo?','piantina','seme','pianta grande','Segui la crescita.'],['Metti in ordine: fare un panino, mangiarlo, lavarsi le mani prima di prepararlo. Cosa fai per primo?','lavarsi le mani','mangiarlo','fare il panino','Pensa al prima e al dopo.'],['Prima avevi cinque anni, adesso ne hai sette. Che cosa è cambiato?','sei cresciuto','sei diventato più piccolo','il tempo è tornato indietro','Gli anni passano.'],['Per raccontare una gita fatta ieri, da cosa puoi iniziare?','dalla partenza della gita','dal ritorno prima della partenza senza spiegare','dalla gita che farai domani','Segui l’ordine degli eventi.'],['Un calendario mostra che oggi è martedì. La gita è giovedì. Quanti giorni mancano?','2','1','3','Conta mercoledì e giovedì.'],['Una piantina spunta lunedì e cresce martedì e mercoledì. In quale giorno la vedi per la prima volta?','lunedì','mercoledì','martedì','Cerca il momento iniziale.'],['Vuoi sapere come si giocava quando tua nonna era piccola. Quale azione è utile?','chiederle un racconto o vedere una foto','inventare la risposta come se fosse certa','leggere soltanto il calendario di domani','Raccogli una traccia del passato.'],['Prima si prepara lo zaino, poi si parte, infine si arriva a scuola. Cosa viene per ultimo?','arrivare a scuola','preparare lo zaino','partire da casa','Segui la sequenza.'],['Hai una foto dell’aula di un tempo e una di oggi. Come puoi confrontarle?','osserva ciò che è rimasto uguale e ciò che è cambiato','scegli solo la foto più bella','butta quella vecchia','Cerca somiglianze e differenze.']
]);

push('matematica','medio',Q('numeri','Quale numero viene subito dopo 99?',100,98,90,'Conta un numero avanti.'),Q('numeri','Quante decine contiene 100?',10,9,8,'Conta gruppi di dieci fino a cento.'));
for(let n=60;n<=95;n+=5)push('matematica','difficile',Q('quantità',`Quanti punti mancano da ${n} per arrivare a 100?`,100-n,101-n,99-n,'Conta fino a cento.'));
// Additional original questions: breadth across six or more missions at each level.
// Each row has one clear correct choice, two distractors and a short clue.
function more(s,l,k,lines){
 add(s,l,k,lines.trim().split('\n').map(line=>line.split('|')));
}
more('italiano','facile','lessico',`
Quale parola indica un veicolo?|bicicletta|pera|tetto|Serve per spostarsi.
Qual è il contrario di pieno?|vuoto|alto|rosso|Pensa a un bicchiere senza acqua.
Quale parola fa rima con fiore?|cuore|gatto|cielo|Ascolta il suono finale.
Quale parola indica una parte del corpo?|gomito|tavolo|casa|Pensa al braccio.
Qual è il contrario di lento?|veloce|piccolo|morbido|Pensa a chi corre.
Quale parola indica un indumento?|giacca|piatto|libro|La indossi.
`);
more('italiano','medio','lettura',`
«Nina chiude il rubinetto dopo essersi lavata le mani.» Cosa fa alla fine?|chiude il rubinetto|apre la finestra|si asciuga i capelli|Cerca l’azione dopo il lavaggio.
«Il gatto si nasconde quando sente un rumore forte.» Quando si nasconde?|quando sente un rumore forte|quando mangia|quando dorme|Cerca quando.
«In cucina ci sono una pera e due mele.» Quante mele ci sono?|due|una|tre|Conta soltanto le mele.
«Tom mette il quaderno accanto al dizionario.» Dove lo mette?|accanto al dizionario|sotto il letto|nel frigorifero|Cerca la posizione.
«Mia porta un fiore alla maestra.» A chi lo porta?|alla maestra|al papà|al vicino|Cerca a chi.
«Sofia sceglie un libro corto perché ha poco tempo.» Perché?|ha poco tempo|vuole dormire|non sa leggere|Cerca la causa dopo perché.
`);
more('italiano','difficile','comprensione',`
«Ethan sbaglia il tiro. Il compagno gli dice di riprovare.» Come lo aiuta?|lo incoraggia|gli nasconde la palla|gli chiede di smettere|Pensa alle parole del compagno.
«Lia prepara due bicchieri. Arriva un altro amico, così ne prende un terzo.» Perché?|è arrivato un altro amico|ha perso un bicchiere|ha fame|Collega le due frasi.
«Il vento ha fatto cadere le foglie. Nina le raccoglie.» Che cosa raccoglie?|le foglie|le nuvole|i rami ancora sull’albero|Cerca a cosa si riferisce le.
«Il treno sta per partire. Paolo sale subito.» Perché si affretta?|per non perdere il treno|perché il treno è già lontano|perché vuole scendere|Leggi la prima frase.
«La nonna racconta una storia. Il nipote le fa una domanda.» A chi fa la domanda?|alla nonna|al cane|alla maestra|Collega le alla persona.
«Il sole tramonta. La famiglia accende una lampada.» Perché accende la lampada?|per avere luce|per scaldare l’acqua|per fare una foto al sole|Pensa a cosa succede quando cala il sole.
«La scatola era troppo pesante per Leo. Sara lo aiuta a portarla.» Che cosa portano?|la scatola|il banco|lo zaino di Sara|La parola la indica la scatola.
«Mia trova un riccio nel prato. Lo osserva senza toccarlo.» Che cosa osserva?|il riccio|la sedia|il laghetto|Lo riprende il riccio.
«La partita comincia alle tre. Ethan arriva prima e si allena.» Che cosa fa prima della partita?|si allena|torna a casa|finisce la partita|Segui l’ordine.
«Il pane è finito. Luca va al negozio.» Che cosa potrebbe comprare?|pane|un quaderno|una palla|Collega il bisogno al negozio.
`);
more('italiano','difficile','frasi',`
Completa: Le rondini ___ in cielo.|volano|vola|volate|Sono più di una.
Completa: I fiori sono ___.|gialli|gialla|gialle|Fiori è maschile plurale.
Quale frase ha senso?|La pioggia bagna il prato.|Il prato beve la scarpa.|La pioggia legge un libro.|Immagina la scena reale.
Quale frase esprime una richiesta gentile?|Mi presti la matita, per favore?|La matita è rossa.|Ho perso la matita ieri.|Cerca una domanda cortese.
Completa: Il pesce ___ nell’acqua.|nuota|nuotano|nuotate|Il pesce è uno solo.
Quale frase ha le parole nell’ordine corretto?|La maestra apre la porta.|Maestra porta la apre la.|Apre la la maestra porta.|Chi fa l’azione?
Completa: Le scarpe sono ___.|nuove|nuovo|nuovi|Scarpe è femminile plurale.
Quale frase indica un fatto presente?|Adesso sto leggendo.|Ieri ho letto.|Domani leggerò.|Cerca adesso.
Completa: Il vento ___ le foglie.|sposta|spostano|spostate|Il vento è uno.
Quale frase è una domanda sul luogo?|Dove hai messo il libro?|Quando parti?|Che cosa mangi?|Dove chiede un luogo.
`);
more('italiano','difficile','ortografia',`
Completa: Il ca__anello suona.|mp|np|mb|Prima di P usa M.
Completa: La ta__a è sulla tavola.|zz|z|ss|Ascolta il suono lungo di tazza.
Quale frase è scritta bene?|La bicicletta è nuova.|la bicicletta è nuova.|La bicicleta è nuova.|Controlla maiuscola, doppia e punto.
Quale parola indica il frutto ed è scritta correttamente?|ciliegia|cilieggia|cilliegia|Ascolta le sillabe.
Completa: La nonna cuoce gli spa__etti.|gh|g|gg|Prima di E serve GH per il suono duro.
Quale frase ha la punteggiatura corretta?|Che bel gol!|Che bel gol?|Che. bel gol|Esprime entusiasmo.
Come si scrive l’oggetto con cui tagli la carta?|forbici|forbbici|forbichi|Pronuncia lentamente.
Quale parola è scritta correttamente?|scatola|scattola|schatola|Ascolta una sola T.
Completa: Il __igno nuota nel lago.|c|ch|k|Pensa alla parola cigno.
Quale frase separa tutte le parole?|Il sole scalda il mare.|Ilsole scalda il mare.|Il sole scaldail mare.|Osserva gli spazi.
`);
more('geometria','facile','forme',`
Quale forma ricorda una fetta triangolare di pizza?|triangolo|cerchio|quadrato|Ha tre lati.
Quale forma ricorda un orologio rotondo?|cerchio|rettangolo|triangolo|Non ha angoli.
Quanti vertici ha un quadrato?|4|3|5|Conta gli angoli.
Quanti lati dritti ha un rettangolo?|4|2|3|Conta i suoi bordi.
Quale oggetto ha una forma simile a una sfera?|pallone|libro|foglio|Pensa a una palla.
Quale forma ha un cartello triangolare?|triangolo|cerchio|quadrato|Osserva i tre lati.
Quale oggetto può rotolare come una palla?|arancia|quaderno|mattone|Pensa a una forma rotonda.
Quale forma ha un quadratino di carta?|quadrato|cerchio|triangolo|Quattro lati uguali.
`);
more('geometria','medio','forme',`
Quale figura ha tre angoli e tre lati?|triangolo|quadrato|cerchio|Conta gli angoli.
Quale oggetto ricorda un cubo?|dado|pallone|foglio|Ha facce quadrate.
Quale figura può avere due lati lunghi uguali e due corti uguali?|rettangolo|cerchio|triangolo|Pensa a una porta.
Quale oggetto ha una faccia circolare piatta?|lattina|pallone|quaderno|Guarda la base.
Quale figura ha esattamente quattro angoli retti e tutti i lati uguali?|quadrato|triangolo|cerchio|Pensa a un quadretto.
Quale figura non ha nessun lato dritto?|cerchio|quadrato|rettangolo|Il bordo è curvo.
Quale oggetto assomiglia a una scatola rettangolare?|scatola di scarpe|arancia|pallina|Ha facce piatte.
Quale coppia di forme ha quattro angoli ciascuna?|quadrato e rettangolo|cerchio e triangolo|triangolo e cerchio|Conta gli angoli.
`);
more('geometria','difficile','forme',`
Affianco due quadrati uguali senza sovrapporli, lungo un lato intero. Che forma ottengo?|rettangolo|cerchio|triangolo|Immagina due quadretti vicini.
Taglio un rettangolo lungo una diagonale da angolo ad angolo. Che figure ottengo?|due triangoli|due cerchi|due quadrati|La linea unisce angoli opposti.
Ruoto un quadrato senza deformarlo. Che cosa resta uguale?|la lunghezza dei lati|la posizione nel foglio|il colore del foglio cambia|Ruotare non cambia la forma.
Per coprire un tavolo rotondo con un pezzo della stessa forma, quale scegli?|cerchio|triangolo|rettangolo lungo|Confronta i bordi.
Una scatola a cubo viene girata. Quale forma hanno ancora le facce?|quadrata|circolare|triangolare|Girare non modifica una faccia.
Quale oggetto lascia un’impronta a cerchio se appoggi la base su carta?|un bicchiere a base tonda|una scatola quadrata|un libro rettangolare|Pensa alla forma della base.
Quale figura ha un angolo in meno di un quadrato?|triangolo|rettangolo|cerchio|Quattro meno uno.
Un quadrato disegnato su carta viene ingrandito mantenendo la forma. Che cosa resta vero?|ha quattro lati uguali|ha tre lati|non ha angoli|La forma non cambia.
`);
for(let n=3;n<=12;n++){
 push('geometria','facile',Q('misure',`Due strisce misurano ${n} e ${n+2} cm. Quale è più corta?`,`${n} cm`,`${n+2} cm`,'hanno la stessa lunghezza','Confronta le due misure.'));
 push('geometria','medio',num('misure',`Una matita va dalla tacca ${n} alla tacca ${n+4+n%6} del righello. Quanto è lunga in centimetri?`,4+n%6,'Conta gli intervalli fra le tacche.'));
 push('geometria','difficile',num('misure',`Hai un nastro di ${n+8+n%7} cm. Ne usi ${n} cm. Quanti centimetri restano?`,8+n%7,'Togli il pezzo usato dalla lunghezza.'));
}
const directions=[['↑','→','in alto a destra','in basso a destra','in alto a sinistra'],['↑','←','in alto a sinistra','in basso a sinistra','in alto a destra'],['↓','→','in basso a destra','in alto a destra','in basso a sinistra'],['↓','←','in basso a sinistra','in alto a sinistra','in basso a destra']];
for(const [a,b,ok,w1,w2] of directions) {
 push('geometria','medio',Q('spazio',`Su una griglia parti dal centro e fai ${b} poi ${a}. Dove arrivi?`,ok,w1,w2,'Segui le frecce dal punto iniziale.'));
 push('geometria','difficile',Q('spazio',`Dal centro della griglia fai ${b} ${a} ${b}. In quale zona arrivi?`,ok,w1,w2,'Segui tutti e tre i passi.'));
}
more('geometria','difficile','spazio',`
Sulla griglia fai due passi a destra e uno a sinistra. Dove sei rispetto alla partenza?|un passo a destra|un passo a sinistra|nello stesso punto|Due avanti, uno indietro.
Su una griglia sali di tre caselle e scendi di due. Dove sei rispetto alla partenza?|una casella sopra|una casella sotto|nella stessa casella|Conta la differenza.
Il libro è sopra la scatola e la scatola è sopra il tavolo. Dove si trova il libro rispetto al tavolo?|sopra|sotto|dentro|Immagina i tre oggetti impilati.
`);
more('geografia','facile','luoghi',`
Dove puoi consultare tanti libri senza comprarli?|biblioteca|stazione|campo da calcio|Pensa agli scaffali.
Dove puoi vedere i pesci nuotare all’aperto?|lago|palestra|parcheggio|Cerca l’acqua.
Dove si aspetta un autobus?|fermata|biblioteca|classe|Pensa al cartello della linea.
Dove puoi spedire una lettera?|ufficio postale|stadio|piscina|Pensa alla posta.
Dove si gioca spesso una partita di calcio?|campo sportivo|supermercato|museo|Cerca le porte.
Dove si comprano normalmente pane e frutta?|negozio alimentare|bosco|stazione|Pensa alla spesa.
Dove si può vedere un quadro in mostra?|museo|distributore|parco giochi|Pensa all’arte.
Dove si può attraversare un fiume senza bagnarsi?|ponte|prato|galleria sotto una montagna|Cerca una costruzione sopra l’acqua.
Dove puoi prendere in prestito un libro?|biblioteca|panetteria|officina|Cerca i libri.
Dove si trova di solito una pista con le corsie per correre?|impianto sportivo|biblioteca|ufficio postale|Pensa all’atletica.
`);
more('geografia','facile','paesaggio',`
Quale elemento ha acqua che scorre naturalmente?|torrente|marciapiede|strada|Pensa al corso d’acqua.
Quale elemento è costruito dalle persone?|ponte|roccia|nuvola|Serve ad attraversare.
Quale elemento è naturale?|bosco|garage|panchina|Ci crescono alberi.
Quale luogo ha spesso tante case vicine?|centro abitato|cima rocciosa|lago|Pensa a dove vivono molte persone.
Dove trovi di solito molta sabbia vicino all’acqua?|spiaggia|biblioteca|galleria|Immagina la riva.
Quale elemento è costruito per illuminare la strada?|lampione|sole|stella|Lo installano le persone.
Quale elemento naturale può essere coperto di neve in inverno?|montagna|semaforo|parcheggio sotterraneo|Pensa alle cime.
Quale elemento appartiene a un parco giochi costruito?|scivolo|nuvola|torrente|Serve per giocare.
Dove c’è più spazio per un sentiero tra gli alberi?|bosco|aula|ascensore|Pensa agli alberi.
Quale ambiente è ricco di acqua?|lago|piazza asfaltata|garage|Osserva il paesaggio.
`);
const mapObjects=[['🏠','casa'],['🌳','albero'],['🏫','scuola'],['📚','biblioteca'],['⛲','fontana'],['🌉','ponte'],['🚏','fermata'],['🏟️','campo'],['🚉','stazione'],['⚓','porto'],['🏪','negozio'],['🛝','parco giochi']];
for(let i=0;i<12;i++){
 const [a,b,c,d]=[mapObjects[i],mapObjects[(i+1)%12],mapObjects[(i+4)%12],mapObjects[(i+7)%12]];
 push('geografia','facile',Q('orientamento',`Da sinistra a destra: ${a[0]} ${a[1]}, ${b[0]} ${b[1]}, ${c[0]} ${c[1]}. Che cosa è a destra di tutto?`,c[1],a[1],b[1],'Guarda l’ultimo luogo.'));
 push('geografia','medio',Q('percorsi',`Percorso: ${a[1]} → ${b[1]} → ${c[1]} → ${d[1]}. Quale luogo incontri per secondo dopo la partenza?`,c[1],b[1],d[1],'Conta le tappe dopo la partenza.'));
 push('geografia','medio',Q('mappa',`Mappa: ${a[0]} = ${a[1]}, ${b[0]} = ${b[1]}, ${c[0]} = ${c[1]}. Che luogo indica ${b[0]}?`,b[1],a[1],c[1],'Abbina il simbolo alla parola.'));
 push('geografia','difficile',Q('percorsi',`Sentiero: ${a[1]} → ${b[1]} → ${c[1]} → ${d[1]}. Parti dall’ultimo luogo e torni indietro di due tappe. Dove arrivi?`,b[1],a[1],c[1],'Segui il sentiero al contrario per due tappe.'));
 push('geografia','difficile',Q('mappa',`Legenda: ${a[0]} = ${a[1]}, ${b[0]} = ${b[1]}, ${c[0]} = ${c[1]}. Vuoi raggiungere prima «${c[1]}», poi «${a[1]}». Quali simboli segui in ordine?`,`${c[0]} → ${a[0]}`,`${a[0]} → ${c[0]}`,`${b[0]} → ${c[0]}`,'Abbina entrambi i luoghi rispettando l’ordine.'));
}
for(let n=3;n<=10;n++){
 push('geografia','medio',Q('orientamento',`Dalla fontana alla scuola ci sono ${n+5} passi, alla casa ${n}. Quale luogo è più lontano dalla fontana?`,'scuola','casa','stessa distanza','Confronta le distanze.'));
 push('geografia','difficile',Q('orientamento',`Al parco puoi arrivare dal ponte con ${n+3} passi o dalla piazza con ${n} passi. Da quale punto fai meno passi per arrivare al parco?`,'piazza','ponte','uguale','Confronta i due percorsi.'));
}
more('scienze','facile','natura',`
Quale animale normalmente vive in acqua e respira con le branchie?|trota|gatto|rondine|Pensa a chi nuota sempre.
Che cosa cade spesso dal cielo in inverno quando fa molto freddo?|neve|foglie di carta|sabbia|È bianca e fredda.
Quale parte della pianta cresce nel terreno?|radice|foglia|fiore|Assorbe acqua dal suolo.
Quale animale ha sei zampe?|formica|cane|uccello|Pensa a un insetto.
Cosa può nascere da un seme di fagiolo?|pianta di fagiolo|sasso|piuma|Pensa alla crescita.
Quale animale fa un nido sugli alberi?|merlo|cane|cavallo|Ha le ali.
Quale cosa non è vivente?|sasso|albero|farfalla|Non cresce come un organismo.
Quale animale è coperto di penne?|passero|coniglio|gatto|Pensa a un uccello.
Che cosa si forma nel cielo dopo pioggia e sole?|arcobaleno|neve sempre|luna piena sempre|Ha tanti colori.
Che cosa aiuta una pianta a crescere?|acqua e luce|solo sabbia asciutta|solo plastica|Pensa a ciò che serve alle piante.
`);
more('scienze','facile','corpo',`
Con quale parte del corpo annusi un fiore?|naso|gomito|piede|Pensa all’olfatto.
Con quale parte del corpo mastichi?|denti|orecchie|ginocchia|Sono in bocca.
Con quale parte del corpo senti le voci?|orecchie|dita|gomiti|Pensa all’udito.
Che cosa proteggi con un casco da bici?|testa|mani|ginocchia|Il casco si mette sulla testa.
Che cosa fai quando hai sete?|bevi acqua|mangi carta|dormi in piedi|Pensa a una bevanda.
Cosa usi per lavarti le mani?|acqua e sapone|colla|terra|Aiuta a pulire.
Quale parte del corpo pieghi quando ti siedi?|ginocchia|orecchie|capelli|Pensa alle gambe.
Quale azione aiuta a riposare il corpo?|dormire|correre tutta la notte|saltare senza sosta|Pensa alla notte.
Con quale parte del corpo senti se una cosa è morbida?|pelle delle mani|orecchie|occhi chiusi senza toccare|Pensa al tatto.
Che cosa ti aiuta a proteggerti dal freddo?|un cappotto|un ventilatore acceso|un ghiacciolo|Pensa ai vestiti invernali.
`);
more('scienze','facile','tempo',`
Quale momento viene dopo la mattina?|pomeriggio|notte precedente|alba precedente|Segui la giornata.
Quale stagione arriva dopo l’inverno?|primavera|autunno|estate|Pensa ai fiori.
In quale stagione di solito cadono molte foglie?|autunno|primavera|estate|Pensa agli alberi.
Che cosa usi per vedere i giorni del mese?|calendario|bilancia|righello|Contiene date.
Quale momento è già accaduto?|ieri|domani|dopodomani|È nel passato.
Che cosa aiuta a ricordare un evento passato?|una foto dell’evento|un foglio vuoto|un numero casuale|Mostra qualcosa che è successo.
Chi di solito è più anziano fra questi familiari?|nonno|neonato|bambino di sette anni|Pensa alle età.
Quale giorno viene prima di venerdì?|giovedì|sabato|domenica|Conta i giorni.
Quando si vede spesso il sole alto?|di giorno|nel cuore della notte|quando si dorme al buio|Pensa alla luce.
Che cosa viene prima di diventare adulto?|essere bambino|diventare nonno|tornare neonato dopo essere adulto|Pensa alla crescita.
`);
more('scienze','medio','natura',`
Un cubetto di ghiaccio è lasciato al caldo. Cosa diventa?|acqua liquida|sabbia|metallo|Il ghiaccio si scioglie.
Quale materiale lascia passare la maggior parte della luce?|vetro trasparente|legno spesso|cartone opaco|Puoi vedere attraverso.
Una pianta è appassita e il terreno è secco. Di cosa potrebbe avere bisogno?|acqua|vernice|sale grosso|Controlla il terreno.
Quale animale va cercato in un ambiente con acqua dolce?|trota|gallina|pecora|Cerca il fiume o lago.
Dopo la pioggia, una pozzanghera al sole diventa più piccola. Perché?|parte dell’acqua evapora|l’acqua diventa sasso|la terra diventa vetro|Pensa al calore.
Quale materiale è adatto a un asciugamano?|tessuto assorbente|vetro|metallo liscio|Deve assorbire acqua.
Quale di questi oggetti è attirato da una calamita comune?|graffetta di ferro|matita di legno|pallina di carta|Pensa al ferro.
Quale organismo produce nuove foglie crescendo?|pianta|sasso|scarpa|Pensa agli esseri viventi.
Perché una lampada può creare un’ombra dietro una scatola?|la scatola blocca la luce|la luce è fatta di legno|la scatola si illumina da sola|La luce non passa attraverso la scatola.
Come cambia il terreno quando piove a lungo?|si bagna|si trasforma in vetro|diventa sempre caldo|Immagina il fango.
`);
more('scienze','medio','corpo',`
Perché è utile lavare le mani prima di mangiare?|per rimuovere sporco e molti microbi|per cambiare il colore degli occhi|per crescere subito|Pensa alla pulizia.
Dopo una corsa respiri più velocemente. Che cosa serve di più al corpo?|aria|sabbia|fogli di carta|Pensa alla respirazione.
Se senti un rumore molto forte vicino, cosa protegge le orecchie?|allontanarti dal rumore|avvicinarti ancora|urlare più forte|Riduci il rumore che arriva.
Perché è utile bere durante una lunga attività sportiva?|per reintegrare l’acqua persa|per non usare più i muscoli|per imparare una lingua|Pensa al sudore.
Per vedere meglio una pagina buia, che cosa puoi fare?|accendere una lampada|coprire gli occhi|chiudere il libro e indovinare|Serve luce.
Quale abitudine aiuta a mantenere i denti puliti?|lavarli regolarmente|mangiare solo caramelle|non bere mai acqua|Pensa allo spazzolino.
Perché in bicicletta serve un casco adatto?|protegge la testa in caso di caduta|fa diventare più veloce|protegge le scarpe|Pensa a dove lo indossi.
Quando fa caldo e sudi molto, cosa è utile fare?|bere acqua e riposare all’ombra|mettere molti cappotti|correre senza bere|Pensa a rinfrescarti.
Se la pagina è troppo vicina e non la vedi bene, cosa puoi provare?|allontanarla un poco|chiudere gli occhi|coprirla con la mano|Pensa alla distanza.
Dopo aver giocato nel fango, cosa fai prima della merenda?|lavi le mani|metti il fango nel panino|tocchi tutti i piatti con le mani sporche|Pensa alla pulizia.
`);
more('scienze','medio','tempo',`
Per ricordare la data di una festa, quale strumento è utile?|calendario|termometro|righello|Cerca i giorni del mese.
Cosa avviene prima: seminare o raccogliere i frutti della stessa pianta?|seminare|raccogliere|sempre contemporaneamente|Segui la crescita.
Vedi una vecchia foto della scuola. Cosa può mostrarti?|come appariva in passato|cosa succederà domani|il voto di tutti gli studenti|È una traccia del passato.
Un bambino impara prima ad andare in bici con aiuto e poi da solo. Cosa è successo?|ha imparato una nuova abilità|il tempo si è fermato|è diventato più piccolo|Pensa a cosa ha imparato.
Il gioco comincia al mattino e finisce nel pomeriggio. Quando inizia?|al mattino|la notte seguente|nel pomeriggio|Leggi l’inizio.
Quale evento ha luogo nel futuro?|la gita di domani|la cena di ieri|il compleanno dell’anno scorso|Non è ancora accaduto.
Se oggi è lunedì, quando era domenica?|ieri|domani|tra due giorni|Torna indietro di un giorno.
Quale stagione viene prima dell’autunno?|estate|inverno|primavera|Pensa all’ordine delle stagioni.
Per sapere come era una strada tanti anni fa, cosa può aiutare?|una foto d’epoca della strada|un cartone nuovo vuoto|il meteo di domani|Cerca una testimonianza.
Per preparare il succo, prima lavi la frutta e poi la spremi. Quale azione avviene dopo?|spremere la frutta|lavare la frutta|comprare la bottiglia il giorno dopo|Segui l’ordine.
`);
more('scienze','difficile','osservazione',`
Due piantine uguali ricevono la stessa acqua; una è alla luce, l’altra al buio. Che cosa hai cambiato?|la luce|la quantità d’acqua|il tipo di pianta|Cerca l’unica differenza.
Due cubetti di ghiaccio uguali: uno al sole, uno all’ombra più fresca. Quale dovrebbe sciogliersi più in fretta?|quello al sole|quello all’ombra più fresca|nessuno può sciogliersi|Pensa al calore.
Un cucchiaio di metallo e uno di legno restano in acqua tiepida. Cosa puoi confrontare?|come si scaldano i manici|quale pianta crescerà|quale pesa sulla Luna|Osserva gli oggetti nello stesso ambiente.
Vuoi confrontare due carta assorbenti. Come fai una prova equa?|usi la stessa quantità d’acqua su pezzi della stessa grandezza|usi quantità completamente diverse|ne bagni solo una|Cambia soltanto il tipo di carta.
Una scatola fa un’ombra. Sposti la lampada. Cosa puoi osservare?|come cambia la posizione dell’ombra|se la scatola diventa un animale|se cambia la stagione|La direzione della luce conta.
Una graffetta di ferro si avvicina alla calamita, una di plastica no. Che cosa puoi concludere?|la calamita attira la graffetta di ferro|tutta la plastica è attirata|nessun materiale è attirato|Confronta ciò che hai osservato.
Per sapere se un foglio lascia passare luce, quale prova fai?|metti una lampada dietro e osservi la luce dall’altro lato|ascolti il foglio|lo pesi soltanto|Devi osservare la luce.
Un seme non è ancora spuntato. Per seguire la crescita cosa puoi fare?|osservarlo ogni giorno e annotare i cambiamenti|osservarlo una sola volta e inventare il resto|toglierlo dal terreno ogni ora|Raccogli osservazioni nel tempo.
Due bottiglie identiche contengono acqua, una è al sole e una in un luogo fresco. Che cosa puoi confrontare dopo un po’?|la temperatura dell’acqua|il colore del cielo di ieri|il numero di animali nel bosco|Pensa all’effetto del calore.
Le foglie di un albero cambiano colore mentre passano le settimane. Come documenti il cambiamento?|scatti foto allo stesso albero in giorni diversi|cambi albero ogni giorno senza annotare nulla|usi soltanto una foto di una strada|Segui lo stesso albero.
`);
more('scienze','difficile','corpo',`
Dopo aver corso Ethan respira più velocemente; da seduto il respiro rallenta. Quale attività richiede più sforzo?|correre|stare seduto tranquillo|entrambe sempre uguali|Confronta il respiro.
Un bambino vede un oggetto e poi lo tocca a occhi chiusi. Quali sensi ha usato?|vista e tatto|olfatto e gusto soltanto|udito e gusto soltanto|Pensa agli occhi e alle mani.
Marta ha le mani sporche di terra e vuole preparare pane. Che azione deve venire prima?|lavarsi bene le mani|toccare prima il pane|mettere terra nel pane|Pensa all’igiene.
Un amico sente freddo anche con la giacca aperta. Quale scelta può aiutarlo?|chiudere la giacca|togliere i vestiti|bagnare i vestiti|Pensa a trattenere calore.
Se vuoi riconoscere una mela rossa e una verde senza toccarle, quale senso è utile?|vista|gusto|udito|Pensa al colore.
Due amici fanno sport al sole e stanno sudando. Quale pausa è utile?|bere acqua all’ombra|continuare senza mai fermarsi|coprirsi con un cappotto|Pensa a caldo e sudore.
Senti odore di pane ma non lo vedi. Quale senso ti ha dato l’informazione?|olfatto|vista|tatto|Pensa al naso.
Una mela è croccante e una banana morbida. Quale azione può aiutarti a notare la differenza?|toccarle e assaggiarle con cura|guardare soltanto un orologio|ascoltare una canzone|Pensa alla consistenza.
Un compagno ha bisogno di riposo dopo una corsa. Che cosa puoi fare?|dargli tempo per riposare e bere|spingerlo a correre subito ancora|nascondergli l’acqua|Pensa al recupero.
Per leggere in sicurezza prima di dormire, quale scelta è sensata?|usare una luce adatta e poi riposare|leggere senza luce|restare svegli tutta la notte ogni giorno|Pensa a vista e riposo.
`);
more('scienze','difficile','tempo',`
Una foto è del primo giorno di scuola, una della festa di fine anno. Quale è precedente?|primo giorno di scuola|festa di fine anno|non esiste un ordine|Pensa all’anno scolastico.
Vuoi capire come un quartiere è cambiato. Quale confronto è più utile?|due mappe dello stesso quartiere di anni diversi|una mappa e un disegno di un luogo diverso|due foto senza luogo né data|Confronta lo stesso posto.
Hai una foto di una pianta con gemme e una con frutti maturi. Quale fase viene prima?|gemme|frutti maturi|crescita conclusa prima delle gemme|Segui il ciclo della pianta.
Una persona racconta che da bambina andava a scuola a piedi. Che tipo di informazione è?|un racconto del passato|una misura di lunghezza|una previsione meteo|Ricorda qualcosa della sua infanzia.
Ethan semina il lunedì, annaffia il martedì e vede un germoglio il venerdì. Qual è l’ultimo evento?|vede il germoglio|semina|annaffia il martedì|Ordina i giorni.
Una foto della piazza mostra case già esistenti e un terreno senza parco. Oggi c’è un parco. Che cosa è cambiato?|è stato aggiunto il parco|sono sparite tutte le case per forza|la piazza non è mai esistita|Confronta le due informazioni.
Una festa è sabato e oggi è giovedì. Quanti giorni mancano?|2|1|3|Conta venerdì e sabato.
Prima impari a leggere parole, poi frasi brevi e infine una storia. Cosa viene dopo le parole?|frasi brevi|la storia prima delle frasi|non c’è nulla dopo|Segui l’ordine indicato.
Per ricostruire una giornata di scuola quale prova è utile?|un diario scritto quel giorno|una pietra senza informazioni|il menù di domani|Cerca una traccia della giornata.
Oggi il ponte è aperto; ieri era chiuso per lavori. Che cosa è successo tra ieri e oggi?|il ponte è stato riaperto|il ponte è sempre stato chiuso|oggi è ieri|Confronta prima e dopo.
`);

export const grade2Banks=Object.fromEntries(Object.entries(grade2).map(([id,levels])=>[id,Object.fromEntries(Object.entries(levels).map(([l,items])=>[l,[...new Map(items.map(q=>[q.q,q])).values()]]))]));
