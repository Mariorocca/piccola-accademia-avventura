// Short, objectively gradeable production tasks at Ticino first-cycle level.
// The cue is complete on its own: no hidden multiple-choice dependencies.
const levels=['facile','medio','difficile'];
const banks=Object.fromEntries(['matematica','italiano','logica','geometria','geografia','scienze'].map(s=>[s,Object.fromEntries(levels.map(l=>[l,[]]))]));
const add=(s,l,kind,q,correctText,hint,opts={})=>banks[s][l].push({kind,q,correctText:String(correctText),hint,responseMode:'written',inputKind:'text',...opts});
const number=(s,l,kind,q,n,h)=>add(s,l,kind,q,n,h,{inputKind:'number'});
const word=(s,l,kind,q,a,h,accepted=[])=>add(s,l,kind,q,a,h,{acceptedAnswers:accepted,ignoreAccent:s!=='italiano'});
const rows=(l,k,items)=>items.forEach(([q,a,h,alts])=>word('italiano',l,k,q,a,h,alts));
export const writtenCount=(subject,level)=>subject==='italiano'?(level==='facile'?3:4):subject==='scienze'||subject==='geografia'?1:subject==='inglese'?(level==='facile'?0:1):2;

for(let i=1;i<=24;i++){
 const a=1+i%9,b=1+Math.floor(i/3);
 number('matematica','facile','calcolo',`Scrivi il risultato: ${a} + ${b} = ?`,a+b,'Unisci i due numeri contando in avanti.');
 number('matematica','facile','numeri',`Completa il numero mancante: ${i}, __, ${i+2}.`,i+1,'Conta un numero alla volta.');
 const m=15+i*2,n=4+i%10;
 number('matematica','medio','calcolo',`Completa: ${m} − ${n} = __.`,m-n,'Togli prima le unità, poi conta indietro.');
 number('matematica','medio','problemi',`Nel cestino ci sono ${m} palline. Ne aggiungi ${n}. Scrivi quante palline ci sono in tutto.`,m+n,'Somma i due gruppi.');
 const x=25+i*2,y=2+i%7,z=1+i%5;
 number('matematica','difficile','problemi',`Hai ${x} figurine, ne ricevi ${y} e ne regali ${z}. Scrivi quante figurine restano.`,x+y-z,'Prima aggiungi, poi togli.');
 number('matematica','difficile','quantità',`Completa fino a 100: ${x} + __ = 100.`,100-x,'Conta quanto manca a cento.');
}
const easyWords=[['g_tt_','gatto','L’animale che fa miao.'],['p_ll_','palla','La calci a calcio.'],['c_s_','casa','Il luogo in cui abiti.'],['f__re','fiore','Cresce nel prato.'],['m__e','mare','È grande e salato.'],['s_le','sole','Illumina il giorno.'],['l_br_','libro','Lo leggi.'],['r_n_','rana','Salta vicino all’acqua.'],['l_n_','luna','La vedi spesso di notte.'],['m_l_','mela','Un frutto che può essere rosso.'],['c_n_','cane','Fa bau.'],['t_v_l_','tavolo','Ci appoggi il piatto.']];
for(const [mask,w,h] of easyWords)word('italiano','facile','scrittura',`Chi o che cosa è? ${h} Completa «${mask}»: scrivi la parola intera.`,w,'Pronuncia la parola lentamente e completa le lettere mancanti.');
const plurals=[['cane','cani'],['gatto','gatti'],['albero','alberi'],['libro','libri'],['sedia','sedie'],['casa','case'],['palla','palle'],['mela','mele'],['matita','matite'],['fiore','fiori'],['treno','treni'],['stella','stelle']];
for(const [sg,pl] of plurals)word('italiano','facile','lessico',`Da uno a tanti: «${sg}». Scrivi soltanto la parola al plurale.`,pl,'Immagina che ce ne siano molti.');
rows('facile','lettura',[
 ['«Luca gioca nel prato.» Chi gioca? Scrivi il nome.','Luca','Cerca il nome all’inizio della frase.'],
 ['«Anna legge un libro.» Che cosa legge? Scrivi la parola senza articolo.','libro','Cerca l’oggetto dopo legge.'],
 ['«Mia mangia una pera.» Che frutto mangia? Scrivi la parola senza articolo.','pera','Leggi l’ultima parola.'],
 ['«Leo ha un cane.» Quale animale ha? Scrivi la parola senza articolo.','cane','Leggi dopo un.'],
 ['«Il pallone è blu.» Di che colore è?','blu','Cerca il colore nella frase.'],
 ['«Sara corre veloce.» Chi corre? Scrivi il nome.','Sara','Leggi la prima parola.']
]);
const spell=[
 ['Ho sete, bevo un bicchiere d’a__ua.','acqua','Usa il gruppo CQU.'],['Ho perso la __iave della porta.','chiave','Il suono di CH è duro.'],['Il coni__io mangia una carota.','coniglio','Ascolta il suono GLI.'],['La fo__ia cade dall’albero.','foglia','Cerca GLI.'],['Il _hiaccio si scioglie al caldo.','ghiaccio','Il suono GH è duro.'],['Sul prato c’è un pic_olo fiore.','piccolo','Ascolta la doppia C.'],['La ma__a cucina la cena.','mamma','Attenzione alla doppia M.'],['Ethan indossa il ca__ello.','cappello','Ascolta le consonanti doppie.'],['La ta__a è piena di latte.','tazza','Ascolta la doppia Z.'],['Il pa__one rotola sul campo.','pallone','Cerca la doppia L.'],['Scrivo sul qua_erno.','quaderno','La parola inizia con QU.'],['Un __omo vive nella fiaba.','gnomo','Ascolta il suono GN.'],['La bici__etta ha due ruote.','bicicletta','Ascolta la sillaba CLE.'],['La for__etta è accanto al piatto.','forchetta','Ricorda CH.'],['La co__ta passa nel cielo notturno.','cometa','Pronuncia le sillabe.'],['Nel bosco cade una pi__a.','pigna','Ascolta GN.']
];
for(const [q,a,h] of spell)word('italiano','medio','ortografia',q+' Scrivi la parola intera.',a,h);
rows('medio','parole',[
 ['Completa la frase: «Un bambino, due ___.» Scrivi la parola.','bambini','Passa dal singolare al plurale.'],['«Un amico, tanti ___.» Scrivi la parola.','amici','Ricorda il plurale di amico.'],['«Una foglia, molte ___.» Scrivi la parola.','foglie','Mettine più di una.'],['«Un pesce, tanti ___.» Scrivi la parola.','pesci','Cambia la fine della parola.'],['«Una mano, due ___.» Scrivi la parola.','mani','Pensa alle tue mani.'],['«Una finestra, molte ___.» Scrivi la parola.','finestre','Cambia la vocale finale.'],['«Un gioco, tanti ___.» Scrivi la parola.','giochi','Attenzione al suono CH.'],['«Una scarpa, due ___.» Scrivi la parola.','scarpe','Cambia la fine.']
]);
rows('medio','lettura',[
 ['«Il gatto è sotto il letto.» Scrivi il nome del mobile sotto cui si trova (senza articolo).','letto','Cerca dove si nasconde.'],['«Ethan porta uno zaino rosso.» Scrivi il colore.','rosso','Leggi dopo zaino.'],['«Nina regala un fiore a Leo.» Chi riceve il fiore? Scrivi il nome.','Leo','Cerca a chi è dato.'],['«Mia usa le forbici per tagliare la carta.» Con quale oggetto taglia? Scrivi la parola senza articolo.','forbici','Cerca l’oggetto usato.'],['«Il treno arriva alla stazione.» Dove arriva? Scrivi il luogo senza articolo.','stazione','Cerca la destinazione.'],['«Giulia mette la penna in tasca.» Dove mette la penna? Scrivi il luogo senza articolo.','tasca','Leggi l’ultima parola.'],['«Il bambino ha freddo, indossa un cappotto.» Scrivi il nome del vestito senza articolo.','cappotto','Cerca cosa indossa.'],['«Marco ascolta la musica.» Chi ascolta? Scrivi solo il nome.','Marco','La frase inizia con il nome.']
]);
rows('difficile','ortografia',[
 ['Completa con la parola intera: «Il ba__ino corre nel prato.»','bambino','Prima di B usa M.'],['Completa con la parola intera: «Il ca__o da calcio è verde.»','campo','Prima di P usa M.'],['Completa con la parola intera: «Il ca__anello suona.»','campanello','Prima di P usa M.'],['Completa con la parola intera: «Il ta__uro fa rumore.»','tamburo','Prima di B usa M.'],['Completa: «Ieri ho mangiato gli spa__etti.» Scrivi la parola intera.','spaghetti','GH davanti a E.'],['Completa: «Il __elo è azzurro.» Scrivi la parola intera.','cielo','Ricorda il gruppo CIE.'],['Completa: «Il bicchiere è pieno d’a__ua.» Scrivi la parola intera.','acqua','Ricorda CQU.'],['Completa: «Il bambi_o gioca con la palla.» Scrivi la parola intera.','bambino','Ascolta la consonante prima di O.'],['Inserisci solo il segno che chiude la domanda: Dove vai__','?','Il segno indica una domanda.'],['Inserisci solo il segno di esclamazione: Che bel gol__','!','Esprime sorpresa o entusiasmo.'],['Inserisci il punto che chiude la frase: Il cane dorme__','.', 'Serve per finire una frase affermativa.'],['Scrivi la parola mancante con l’accento: «Oggi è lunedì, domani è mar__dì.»','martedì','Attenzione all’accento finale.']
]);
rows('difficile','frasi',[
 ['Completa: «Il bambino corre. I bambini ___.»','corrono','Il soggetto diventa plurale.'],['Completa: «La ragazza legge. Le ragazze ___.»','leggono','Sono più di una.'],['Completa: «Il gatto dorme. I gatti ___.»','dormono','Pensa al plurale di dorme.'],['Completa: «La mela è rossa. Le mele sono ___.»','rosse','L’aggettivo si accorda con mele.'],['Completa: «Il fiore è giallo. I fiori sono ___.»','gialli','Fiori è maschile plurale.'],['Completa: «La scarpa è nuova. Le scarpe sono ___.»','nuove','Scarpe è femminile plurale.'],['Completa: «Il cane salta. I cani ___.»','saltano','Sono tanti cani.'],['Completa: «L’uccello vola. Gli uccelli ___.»','volano','Sono più uccelli.'],['Completa: «Il quaderno è verde. I quaderni sono ___.»','verdi','Pensa all’accordo al plurale.'],['Completa: «La porta è aperta. Le porte sono ___.»','aperte','Porte è femminile plurale.']
]);
rows('difficile','comprensione',[
 ['«Ethan cerca una matita. La trova nello zaino.» Dove la trova? Scrivi solo il nome del contenitore.','zaino','La riprende la matita.'],['«Leo vede una farfalla. La osserva mentre vola.» Scrivi il nome dell’animale senza articolo.','farfalla','Collega la alla prima frase.'],['«Anna ha fame. La mamma le offre una mela.» Scrivi il frutto senza articolo.','mela','Leggi che cosa le offre.'],['«Marta prepara il tè. Aggiunge lo zucchero.» Scrivi ciò che aggiunge, senza articolo.','zucchero','Leggi la seconda frase.'],['«Luca e Sara giocano. Sara segna un gol.» Chi segna? Scrivi solo il nome.','Sara','Cerca il nome nella seconda frase.'],['«Il libro era sul letto. Ethan lo mette sul tavolo.» Dove si trova ora? Scrivi il nome del mobile senza articolo.','tavolo','Segui lo spostamento.'],['«Mia trova due conchiglie. Ne regala una a Tom.» Chi riceve la conchiglia? Scrivi solo il nome.','Tom','Leggi a chi la regala.'],['«Il cane abbaia. Il gatto si nasconde.» Quale animale si nasconde? Scrivi la parola senza articolo.','gatto','Leggi la seconda frase.'],['«Il nonno indica una stella. Ethan la guarda.» Che cosa guarda? Scrivi la parola senza articolo.','stella','La riprende un nome della prima frase.'],['«Paolo apre la scatola. Dentro trova un pallone.» Che cosa trova? Scrivi la parola senza articolo.','pallone','Cerca l’oggetto nella seconda frase.']
]);

for(let n=1;n<=20;n++){
 number('logica','facile','ritmi',`Completa la sequenza: ${n}, ${n+1}, ${n+2}, __.`,n+3,'Aggiungi sempre uno.');
 number('logica','medio','sequenze',`Quale numero manca nella serie ${n}, ${n+3}, __, ${n+9}?`,n+6,'Ogni salto vale tre.');
 number('logica','difficile','ritmi',`Completa: ${n}, ${n+2}, ${n+3}, ${n+5}, ${n+6}, __.`,n+8,'Alterna un salto di due e uno di uno.');
 number('geometria','facile','misure',`Una torre è alta ${n} cubetti uguali. Ne aggiungi un cubetto. Scrivi l’altezza in cubetti.`,n+1,'Aggiungi un cubetto.');
 number('geometria','medio','misure',`Una linea va dalla tacca ${n} alla tacca ${n+3+n%5} del righello. Scrivi la lunghezza in centimetri.`,3+n%5,'Conta gli intervalli tra le tacche.');
 number('geometria','difficile','misure',`Due nastri sono lunghi ${n+4+n%6} e ${n} centimetri. Scrivi di quanti centimetri il primo è più lungo.`,4+n%6,'Confronta le due lunghezze.');
}
for(const [fig,n] of [['triangolo',3],['quadrato',4],['rettangolo',4],['cerchio',0]]){
 number('geometria','facile','forme',`Scrivi il numero di lati dritti di un ${fig}.`,n,'Immagina la figura e conta i bordi dritti.');
 number('geometria','medio','forme',`Scrivi il numero di angoli di un ${fig}.`,n,'Conta gli angoli della figura.');
}
const places=['casa','scuola','biblioteca','fontana','ponte','parco','stazione','porto','negozio','campo','fermata','bosco'];
const placeArticles={casa:'la',scuola:'la',biblioteca:'la',fontana:'la',ponte:'il',parco:'il',stazione:'la',porto:'il',negozio:'il',campo:'il',fermata:'la',bosco:'il'};
for(let i=0;i<places.length;i++){
 const [a,b,c,d]=[places[i],places[(i+1)%12],places[(i+3)%12],places[(i+6)%12]];
 const alts=w=>[placeArticles[w]+' '+w];
 word('geografia','facile','orientamento',`Da sinistra a destra: ${a} – ${b} – ${c}. Scrivi il luogo al centro.`,b,'Leggi il secondo luogo.',alts(b));
 word('geografia','medio','percorsi',`Segui il percorso: ${a} → ${b} → ${c} → ${d}. Scrivi la prima tappa dopo la partenza.`,b,'Segui la prima freccia.',alts(b));
 word('geografia','difficile','percorsi',`Sentiero: ${a} → ${b} → ${c} → ${d}. Parti dall’ultimo luogo e torna indietro di due tappe. Scrivi il luogo in cui arrivi.`,b,'Conta due frecce al contrario.',alts(b));
}
const days=['lunedì','martedì','mercoledì','giovedì','venerdì','sabato','domenica'];
const dayWithArticle=day=>(day==='domenica'?'la ':'il ')+day;
for(let i=0;i<days.length;i++){
 word('scienze','facile','tempo',`Oggi è ${days[i]}. Scrivi il giorno di domani.`,days[(i+1)%7],'Vai avanti di un giorno.',[dayWithArticle(days[(i+1)%7])]);
 word('scienze','medio','tempo',`Oggi è ${days[i]}. Scrivi il giorno di ieri.`,days[(i+6)%7],'Torna indietro di un giorno.',[dayWithArticle(days[(i+6)%7])]);
 word('scienze','difficile','tempo',`Oggi è ${days[i]}. La gita sarà fra due giorni. Scrivi il giorno della gita.`,days[(i+2)%7],'Conta due giorni dopo oggi.',[dayWithArticle(days[(i+2)%7])]);
}
const seasons=['primavera','estate','autunno','inverno'];
const seasonWithArticle=season=>season==='primavera'?'la primavera':'l’'+season;
for(let i=0;i<seasons.length;i++){
 word('scienze','facile','tempo',`Scrivi il nome della stagione che viene dopo ${seasons[i]}.`,seasons[(i+1)%4],'Pensa al ciclo delle stagioni.',[seasonWithArticle(seasons[(i+1)%4])]);
 word('scienze','medio','tempo',`Scrivi il nome della stagione che viene prima di ${seasons[i]}.`,seasons[(i+3)%4],'Pensa al ciclo delle stagioni.',[seasonWithArticle(seasons[(i+3)%4])]);
 word('scienze','difficile','tempo',`Se siamo in ${seasons[i]}, quale stagione avremo dopo due cambi di stagione? Scrivi il nome.`,seasons[(i+2)%4],'Conta due stagioni in avanti.',[seasonWithArticle(seasons[(i+2)%4])]);
}
for(const l of levels){
 word('scienze',l,'corpo',`Scrivi il nome dell’organo con cui annusiamo un fiore (${l==='facile'?'una parte del viso':l==='medio'?'il senso dell’olfatto':'ci aiuta a riconoscere gli odori'}).`,'naso','Pensa a come senti il profumo.',['il naso']);
 word('scienze',l,'natura',`Scrivi il nome dell’${l==='facile'?'astro che illumina il giorno':l==='medio'?'astro che scalda la Terra durante il giorno':'astro la cui luce permette alle piante di crescere durante il giorno'}.`,'sole','Lo vedi in cielo durante la giornata.',['il sole']);
}
export const writtenBanks=Object.fromEntries(Object.entries(banks).map(([s,ls])=>[s,Object.fromEntries(Object.entries(ls).map(([l,items])=>[l,[...new Map(items.map(q=>[q.q,q])).values()]]))]));
