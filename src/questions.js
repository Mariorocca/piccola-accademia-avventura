export const QUESTIONS_PER_MISSION = 10;
const make = (q, correct, wrong1, wrong2, hint) => ({q, a:[String(correct),String(wrong1),String(wrong2)], ok:0, hint});
const bank = rows => rows.map(row => make(...row));
const math=[];
for(let a=4;a<=49;a++){ for(let b=2;b<=12;b++){
  math.push(make(`Quanto fa ${a} + ${b}?`,a+b,a+b-1,a+b+1,'Conta in avanti, partendo dal numero più grande.'));
  math.push(make(`Quanto fa ${a+b} − ${b}?`,a,a+1,a-1,'Conta indietro tante volte quanto il numero da togliere.'));
}}
for(let n=11;n<99;n++){ math.push(make(`Quale numero viene subito dopo ${n}?`,n+1,n-1,n+2,'Prova a contare da quel numero.'));
 math.push(make(`Quante decine intere ci sono nel numero ${n}?`,Math.floor(n/10),Math.floor(n/10)+1,Math.floor(n/10)-1,'Una decina è un gruppo di dieci.'));
}
for(let a=2;a<=9;a++)for(let b=2;b<=9;b++)math.push(make(`Alla partita ci sono ${a} palloni e ne arrivano altri ${b}. Quanti palloni ci sono ora?`,a+b,a+b+2,a+b-2,'Unisci i due gruppi.'));
const logic=[];
for(let start=1;start<=22;start++)for(let step=2;step<=5;step++){
 logic.push(make(`Completa la serie: ${start}, ${start+step}, ${start+step*2}, …`,start+step*3,start+step*3+1,start+step*3-1,'Scopri di quanto aumenta ogni numero.'));
 logic.push(make(`Quale numero manca? ${start}, …, ${start+step*2}, ${start+step*3}`,start+step,start+step+1,start+step-1,'Osserva la distanza tra gli ultimi numeri.'));
}
const days=['lunedì','martedì','mercoledì','giovedì','venerdì','sabato','domenica'];
days.forEach((d,i)=>{logic.push(make(`Se oggi è ${d}, quale giorno viene domani?`,days[(i+1)%7],days[(i+2)%7],days[(i+6)%7],'Segui l’ordine dei giorni della settimana.'));logic.push(make(`Se oggi è ${d}, quale giorno era ieri?`,days[(i+6)%7],days[(i+1)%7],days[(i+5)%7],'Vai un giorno indietro.'));});
logic.push(...bank([
['Quale elemento non appartiene al gruppo: mela, pera, sedia?','sedia','mela','pera','Due elementi sono frutti.'],
['Quale oggetto serve per scrivere?','matita','cucchiaio','palla','Pensa all’astuccio.'],
['Sara è davanti a Luca. Luca è davanti a Leo. Chi è l’ultimo?','Leo','Sara','Luca','Immagina tre persone in fila.'],
['Continua il ritmo: sole, luna, sole, luna, …','sole','stella','luna','Osserva il gruppo di due simboli.'],
['Continua il ritmo: A, B, B, A, B, B, …','A','B','C','Si ripete un gruppo di tre lettere.'],
['Ho due paia di calze. Quante calze ho?','4','2','3','Un paio contiene due elementi.'],
]));
const plurals=[['cane','cani','cane','canes'],['gatto','gatti','gatto','gattes'],['fiore','fiori','fiore','fiores'],['libro','libri','libro','libres'],['albero','alberi','albero','alberes'],['amico','amici','amico','amicos'],['casa','case','casa','casi'],['sedia','sedie','sedia','sedii'],['palla','palle','palla','palli'],['pesce','pesci','pesce','pesces'],['mano','mani','mano','mane'],['matita','matite','matita','matiti'],['tavolo','tavoli','tavolo','tavole'],['stella','stelle','stella','stelli'],['scarpa','scarpe','scarpa','scarpi'],['montagna','montagne','montagna','montagni'],['finestra','finestre','finestra','finestri'],['bambino','bambini','bambino','bambine'],['foglia','foglie','foglia','fogli'],['treno','treni','treno','trenes']];
const italiano=plurals.flatMap(([sing,pl,w1,w2])=>[make(`Qual è il plurale di “${sing}”?`,pl,w1,w2,'Pensa a più di un oggetto.'),make(`Qual è il singolare di “${pl}”?`,sing,pl,w2,'Pensa a un solo oggetto.')]);
italiano.push(...bank([
['Quale parola indica un’azione?','correre','tavolo','blu','Un verbo racconta che cosa si fa.'],
['Quale parola è un verbo?','dormire','giallo','matita','Cerca una parola che racconta un’azione.'],
['Quale parola indica un animale?','volpe','collina','panchina','È un essere vivente.'],
['Quale parola descrive un colore?','verde','albero','saltare','Pensa ai colori dei prati.'],
['Quale parola è scritta correttamente?','scuola','sq uola','scuolla','La parola contiene “scu”.'],
['Come si scrive correttamente?','acqua','aqua','acua','Attenzione al gruppo “cqu”.'],
['Completa: ___ zaino.','lo','la','il','Il nome comincia con z.'],
['Completa: ___ sedia.','la','lo','il','Il nome è femminile singolare.'],
['Completa: ___ libri.','i','la','lo','Il nome è maschile plurale.'],
['Completa: ___ mela.','la','il','lo','Il nome è femminile singolare.'],
['Quale parola fa rima con “gatto”?','matto','cane','casa','Ascolta il suono finale.'],
['Quale parola fa rima con “sole”?','parole','vento','luna','Ascolta il suono finale.'],
['Quale parola fa rima con “mare”?','fare','vento','monti','Ascolta il suono finale.'],
['Qual è il contrario di “alto”?','basso','grande','lungo','Pensa alla statura.'],
['Qual è il contrario di “lento”?','veloce','calmo','piccolo','Pensa a uno sprint.'],
['Qual è il contrario di “freddo”?','caldo','neve','rosso','Pensa a una giornata estiva.'],
['Qual è il contrario di “aperto”?','chiuso','chiaro','dritto','Pensa a una porta.'],
['Quale lettera apre la parola “palla”?','P','B','L','Pronuncia l’inizio della parola.'],
['Quale lettera apre la parola “mare”?','M','N','R','Pronuncia l’inizio della parola.'],
['Qual è una frase completa?','Il cane corre.','Il cane.','Corre il.','Serve almeno chi fa qualcosa e che cosa fa.'],
]));
const geometria=bank([
['Quanti lati ha un triangolo?','3','4','5','Conta i segmenti del contorno.'],
['Quanti lati ha un quadrato?','4','3','6','Pensa ai lati di una piastrella quadrata.'],
['Quanti vertici ha un rettangolo?','4','3','6','Un vertice è il punto dove si incontrano due lati.'],
['Quanti lati ha un pentagono?','5','4','6','Il nome ricorda il numero cinque.'],
['Quanti lati ha un esagono?','6','5','8','Pensa alla forma di una cella del miele.'],
['Quale figura non ha angoli?','cerchio','triangolo','quadrato','Il bordo è tutto curvo.'],
['Quale oggetto assomiglia a una sfera?','pallone','libro','scatola','È rotondo in tutte le direzioni.'],
['Quale oggetto assomiglia a un cubo?','dado','matita','arancia','Ha sei facce quadrate.'],
['Quale oggetto assomiglia a un cilindro?','lattina','pallone','quaderno','Ha due basi circolari.'],
['Quante facce ha un cubo?','6','4','8','Pensa a tutte le facce di un dado.'],
['Quale figura ha quattro lati uguali e quattro angoli retti?','quadrato','cerchio','triangolo','È come una piastrella quadrata.'],
['Quale figura assomiglia a un segnale di pericolo stradale?','triangolo','cerchio','pentagono','Osserva la forma con tre lati.'],
['Quanti angoli ha un triangolo?','3','4','2','Conta i punti dove si incontrano due lati.'],
['Quante ruote ha una bicicletta? Quale forma hanno?','due cerchi','due quadrati','tre triangoli','Pensa alla forma dei pneumatici.'],
['Quale figura ha entrambi i lati lunghi uguali e entrambi i lati corti uguali?','rettangolo','cerchio','triangolo','Pensa alla forma di una porta.'],
['Quale strumento usi per misurare la lunghezza di una matita?','righello','bussola','termometro','Ha delle tacche con numeri.'],
['Quale misura è più lunga?','1 metro','1 centimetro','1 millimetro','Un metro contiene molti centimetri.'],
['Quale figura ha più lati?','esagono','triangolo','quadrato','Confronta 6, 3 e 4 lati.'],
['Quale figura ha meno lati?','triangolo','quadrato','pentagono','Conta i lati di ogni figura.'],
['Quale oggetto ha una faccia rettangolare?','quaderno','palla','biglia','Osserva la copertina.'],
['Quale oggetto sarebbe più facile far rotolare?','pallina','cubo di legno','libro','Serve una superficie curva.'],
['Un quadrato diviso lungo una diagonale forma due …','triangoli','cerchi','pentagoni','Immagina un taglio da un angolo a quello opposto.'],
['Una scatola da scarpe assomiglia a un …','parallelepipedo','sfera','cono','Ha facce rettangolari.'],
['Quale oggetto assomiglia a un cono?','cono gelato','dado','pallone','Una base rotonda e una punta.'],
['Un foglio A4 ha una forma simile a un …','rettangolo','triangolo','cerchio','Guarda i suoi quattro lati.'],
['Quale delle tre figure è simmetrica come una moneta?','cerchio','freccia storta','macchia irregolare','Pensa a una figura perfettamente rotonda.'],
['Quale segmento è più lungo?','8 cm','3 cm','5 cm','Confronta i numeri.'],
['Quale segmento è più corto?','2 cm','7 cm','4 cm','Cerca il numero più piccolo.'],
['Quanti lati hanno insieme due triangoli separati?','6','5','4','Ogni triangolo ha tre lati.'],
['Quanti lati hanno insieme due quadrati separati?','8','6','5','Ogni quadrato ha quattro lati.'],
]);
for(let n=2;n<=15;n++)geometria.push(make(`Un nastro misura ${n} cm e un altro ${n+3} cm. Qual è il più lungo?`,`${n+3} cm`,`${n} cm`,`${n+1} cm`,'Confronta le misure.'));
const geografia=bank([
['Il Ticino appartiene a quale Paese?','Svizzera','Italia','Francia','È un cantone della Confederazione.'],
['Quale città è il capoluogo del Ticino?','Bellinzona','Lugano','Locarno','È nota per i suoi castelli.'],
['Quale città si affaccia sul Ceresio?','Lugano','Bellinzona','Airolo','È chiamato anche Lago di Lugano.'],
['Quale lago bagna Locarno e Ascona?','Lago Maggiore','Lago di Zurigo','Lago Lemano','È il grande lago del Locarnese.'],
['Quale lingua si parla soprattutto in Ticino?','italiano','tedesco','inglese','È la lingua di questa domanda.'],
['Qual è la città federale della Svizzera?','Berna','Zurigo','Lugano','Il Parlamento federale si riunisce lì.'],
['Quale oggetto aiuta a orientarsi?','bussola','forchetta','cuscino','Indica il Nord.'],
['Quale punto cardinale è opposto al Nord?','Sud','Est','Ovest','Immagina il basso di una rosa dei venti.'],
['Quale punto cardinale è opposto all’Est?','Ovest','Sud','Nord','È la direzione opposta al sorgere del sole.'],
['Dove si trova normalmente la sorgente di un fiume?','all’inizio del suo corso','alla foce','solo nel mare','È il luogo in cui l’acqua nasce.'],
['Come si chiama il luogo dove un fiume sfocia in un lago o nel mare?','foce','vetta','sorgente','È la fine del suo percorso.'],
['Dove trovi più spesso molta sabbia vicino all’acqua?','spiaggia','vetta','bosco','Pensa a una vacanza al mare.'],
['Quale ambiente ha molti alberi?','bosco','strada','piazza','È un ambiente naturale.'],
['Quale ambiente è più elevato?','montagna','lago','pianura','Ha cime e pendii.'],
['Quale mezzo si usa sui binari?','treno','automobile','barca','Viaggia sulla ferrovia.'],
['Come si chiama un piccolo paese vicino alle montagne?','villaggio','oceano','continente','Ci vivono delle persone.'],
['Come si chiama l’acqua circondata da terra?','lago','montagna','valle','È uno specchio d’acqua.'],
['Come si chiama la terra circondata da acqua?','isola','fiume','valle','Come l’isola dell’Accademia.'],
['Quale luogo puoi visitare per prendere un treno?','stazione','piscina','farmacia','Ci sono binari e marciapiedi.'],
['Quale Paese confina con il Ticino a sud?','Italia','Spagna','Portogallo','Condivide con noi la lingua italiana.'],
['Una mappa della scuola ci aiuta a …','trovare un’aula','cuocere il pane','misurare la febbre','Serve per orientarci.'],
['Cosa rappresentano di solito le linee blu su una carta geografica?','corsi d’acqua','strade asfaltate','edifici','Il blu indica spesso l’acqua.'],
['Come si chiama il punto più alto di una montagna?','vetta','foce','riva','È la cima.'],
['Quale parte della valle si trova fra due montagne?','fondovalle','vetta','isola marina','È la zona più bassa.'],
['Su quale superficie viaggia normalmente una barca?','acqua','strada','neve','Pensa al lago.'],
['Quale costruzione permette di passare sopra un fiume?','ponte','tunnel subacqueo','campanile','Collega le due rive.'],
['Quale simbolo può indicare una scuola sulla mappa?','edificio scolastico','onda del mare','cima innevata','È un edificio in cui si impara.'],
['Quale luogo è normalmente nel centro di un paese?','piazza','oceano','ghiacciaio','È uno spazio comune.'],
['Quale oggetto mostra la Terra come una palla?','mappamondo','righello','calendario','È un modello del pianeta.'],
['Quale paesaggio è più tipico delle Alpi?','montagne','deserto sabbioso tropicale','barriera corallina','Pensa alle cime svizzere.'],
]);
const scienze=bank([
['Di che cosa hanno bisogno le piante verdi per crescere?','luce e acqua','solo sassi','caramelle','Pensa al sole e alla pioggia.'],
['Quale parte della pianta assorbe acqua dal terreno?','radici','fiori','petali','Si trova sotto terra.'],
['Quale parte della pianta si trova spesso sopra il fusto?','foglia','radice','sasso','Può essere verde.'],
['Quale animale vive normalmente nell’acqua?','trota','gatto','gallina','Respira con le branchie.'],
['Quale animale ha le penne?','piccione','gatto','rana','È un uccello.'],
['Quale animale è un mammifero?','delfino','rana','trota','Respira aria e allatta i piccoli.'],
['Quale animale ha sei zampe?','formica','cane','ragno','È un insetto.'],
['Quale animale ha otto zampe?','ragno','ape','gatto','Non è un insetto.'],
['Quale animale produce miele?','ape','farfalla','lucertola','Visita i fiori.'],
['Quale animale è erbivoro?','mucca','leone','tigre','Mangia soprattutto erba.'],
['Quale animale è carnivoro?','leone','coniglio','mucca','Mangia soprattutto altri animali.'],
['Quale organo ci aiuta a respirare?','polmoni','stomaco','ginocchia','Si trova nel torace.'],
['Quale organo pompa il sangue?','cuore','orecchio','dente','Lo senti battere.'],
['Con quale parte del corpo sentiamo i suoni?','orecchie','occhi','mani','Pensa all’ascolto della musica.'],
['Con quale senso riconosciamo un profumo?','olfatto','vista','udito','Usiamo il naso.'],
['Con quale parte riconosciamo il sapore del cibo?','lingua','gomito','piede','Si trova nella bocca.'],
['In quale stato è un cubetto di ghiaccio?','solido','liquido','gas','Mantiene la propria forma.'],
['Che cosa diventa il ghiaccio quando si scioglie?','acqua liquida','sabbia','sale','Si scalda e cambia stato.'],
['Quando il Sole scalda una pozzanghera, parte dell’acqua può …','evaporare','diventare pietra','diventare ferro','Può passare nell’aria come vapore.'],
['Che cosa cade dalle nuvole quando piove?','gocce d’acqua','sassi','foglie','Sono fatte di acqua.'],
['In quale stagione cadono molte foglie?','autunno','primavera','estate','Arriva dopo l’estate.'],
['In quale stagione di solito germogliano molte piante?','primavera','inverno','autunno','Arriva dopo l’inverno.'],
['Da dove arriva la maggior parte della luce durante il giorno?','Sole','Luna','lampione','È la nostra stella.'],
['Quale azione aiuta a risparmiare acqua?','chiudere il rubinetto','lasciarlo aperto','rompere il tubo','Usa solo l’acqua necessaria.'],
['Dove va una bottiglia di vetro vuota da riciclare?','raccolta del vetro','nel bosco','nel lago','Si può riutilizzare il materiale.'],
['Quale oggetto aiuta a conoscere il passato?','fotografia antica','telecomando appena comprato','palla nuova','Mostra qualcosa accaduto prima.'],
['Cosa può raccontare un anziano della sua infanzia?','un ricordo','una previsione certa','una misura matematica','Ha vissuto quegli anni.'],
['Quale evento avviene prima?','nascere','andare a scuola','diventare adulto','Segui l’ordine della vita.'],
['Quale oggetto si usava prima dell’invenzione del telefono?','lettera di carta','smartphone','videochiamata','Si spediva per posta.'],
['Gli archeologi studiano spesso …','oggetti del passato','solo videogiochi','solo ricette','Cercano tracce di chi viveva prima.'],
['Quale oggetto era comune prima delle lampadine elettriche?','candela','tablet','televisore','Produce luce con una fiamma.'],
['Quale fonte racconta com’era un luogo molto tempo fa?','vecchia mappa','biglietto nuovo','borsa vuota','Rappresenta il territorio in un momento passato.'],
]);
const vocabulary=[['gatto','cat'],['cane','dog'],['uccello','bird'],['pesce','fish'],['cavallo','horse'],['mucca','cow'],['coniglio','rabbit'],['orso','bear'],['leone','lion'],['mela','apple'],['banana','banana'],['pane','bread'],['latte','milk'],['acqua','water'],['palla','ball'],['libro','book'],['matita','pencil'],['sedia','chair'],['tavolo','table'],['porta','door'],['finestra','window'],['scarpa','shoe'],['stella','star'],['sole','sun'],['luna','moon'],['casa','house'],['albero','tree'],['fiore','flower'],['auto','car'],['treno','train'],['rosso','red'],['blu','blue'],['verde','green'],['bianco','white'],['nero','black'],['giallo','yellow'],['uno','one'],['due','two'],['tre','three'],['quattro','four'],['cinque','five'],['sei','six'],['sette','seven'],['otto','eight'],['nove','nine'],['dieci','ten'],['ciao','hello'],['grazie','thank you'],['per favore','please'],['buongiorno','good morning']];
const inglese=vocabulary.flatMap(([it,en],i)=>{const j=(i+1)%vocabulary.length,k=(i+2)%vocabulary.length;return [make(`Come si dice “${it}” in inglese?`,en,vocabulary[j][1],vocabulary[k][1],'Leggi lentamente le parole inglesi.'),make(`Che cosa significa “${en}”?`,it,vocabulary[j][0],vocabulary[k][0],'Ricorda il significato della parola.')]});
const banks={matematica:math,italiano,logica:logic,geometria,geografia,scienze,inglese};
function rng(seed) {let s=seed>>>0;return ()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296;};}
function shuffled(array, random){const out=[...array];for(let i=out.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[out[i],out[j]]=[out[j],out[i]];}return out;}
const decks=Object.fromEntries(Object.entries(banks).map(([id,items],i)=>{const unique=[...new Map(items.map(x=>[x.q,x])).values()];return [id,shuffled(unique,rng(11731+i*433))];}));
export const questionCounts=Object.fromEntries(Object.entries(decks).map(([id,items])=>[id,items.length]));
export function generateQuestions(subject, round=0){
 const id=typeof subject==='string'?subject:subject.id;
 const deck=decks[id];if(!deck) throw new Error('Materia non riconosciuta');
 const r=Math.max(0,Math.trunc(Number(round)||0));const random=rng(10007+r*541+id.length*103);
 const items=Array.from({length:QUESTIONS_PER_MISSION},(_,i)=>deck[(r*QUESTIONS_PER_MISSION+i)%deck.length]);
 return shuffled(items,random).map(item=>{const correct=item.a[item.ok];const a=shuffled(item.a,random);return {...item,a,ok:a.indexOf(correct)};});
}
