import {grade2Banks} from './grade2.js';
import {generateEnglishQuestions,ENGLISH_LEVEL_COUNT,englishWord} from './english.js';
import {writtenBanks,writtenCount} from './written-bank.js';
import {isWritten} from './answer.js';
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
// Supplementary questions are appended after the original shuffled deck so an
// existing round or draft keeps its original question set wherever possible.
const extraBanks={
geografia:bank([
 ['La biblioteca è a destra della scuola. Dove vai uscendo dalla scuola per raggiungerla?','a destra','a sinistra','all’indietro','Segui la direzione indicata.'],
 ['L’ingresso è davanti a te e la porta è dietro di te. Per vedere la porta devi …','girarti','alzare lo sguardo','restare immobile','Pensa a qualcosa che non vedi perché è alle tue spalle.'],
 ['Il ponte è tra la biblioteca e il porto, lungo lo stesso sentiero. Parti dalla biblioteca: cosa incontri prima del porto?','il ponte','la scuola','la grotta','Il luogo cercato è in mezzo.'],
 ['Dal campo al cancello ci sono 3 passi, dal campo alla panchina 7. Quale posto è più vicino al campo?','cancello','panchina','sono alla stessa distanza','Confronta tre e sette.'],
 ['Una strada sale dalla valle fino alla cima. Chi la percorre verso la cima va …','in salita','in discesa','sempre in piano','La cima è più alta della valle.'],
 ['Un paese si trova ai piedi di una montagna. La cima è …','più in alto del paese','più in basso del paese','alla stessa altezza','I piedi della montagna sono in basso.'],
 ['Un sentiero porta al fiume e poi al bosco. Quale luogo attraversi per primo dopo la partenza?','fiume','bosco','entrambi nello stesso momento','Leggi i due luoghi nell’ordine.'],
 ['Il negozio è di fronte alla scuola, dall’altro lato della strada. Dove lo cerchi?','sul lato opposto','all’interno della scuola','sul tetto della scuola','Guarda dall’altra parte della strada.'],
 ['Se una mappa ha una freccia con la lettera N, quale direzione indica?','Nord','Sud','Est','Leggi l’iniziale.'],
 ['Sulla mappa il Nord è in alto. Quale direzione è a destra?','Est','Ovest','Sud','Immagina una rosa dei venti.'],
 ['Sulla mappa il Nord è in alto. Quale direzione è a sinistra?','Ovest','Est','Nord','È dalla parte opposta all’Est.'],
 ['La legenda dice che una croce verde indica una farmacia. Cosa cerchi sulla mappa?','una croce verde','un triangolo blu','un cerchio rosso','Cerca proprio il simbolo descritto dalla legenda.'],
 ['La linea tratteggiata sulla tua mappa indica un sentiero. Per una passeggiata a piedi, cosa segui?','la linea tratteggiata','un quadrato grigio','il bordo della carta','La legenda spiega il significato dei simboli.'],
 ['Quale cosa indica la legenda di una mappa?','il significato dei simboli','la temperatura di oggi','il nome di chi la legge','Aiuta a capire colori e segni.'],
 ['Per disegnare la tua aula come una pianta, da dove la immagini osservando?','dall’alto','dalla porta a occhi chiusi','da sotto il pavimento','È la vista che usano spesso le mappe.'],
 ['Quale elemento è costruito dalle persone?','strada','nuvola','montagna','Pensa a ciò che si costruisce per spostarsi.'],
 ['Quale elemento di un paesaggio è naturale?','torrente','parcheggio','palazzo','Si forma senza bisogno di essere costruito.'],
 ['Una pista ciclabile serve soprattutto a chi si sposta …','in bicicletta','in treno','in aereo','Il nome contiene la parola ciclo.'],
 ['Per attraversare una montagna senza salire in cima, una strada può passare in …','una galleria','una fontana','un marciapiede','Si scava un passaggio nella roccia.'],
 ['Quale luogo collega la terraferma alle imbarcazioni?','porto','aeroporto','stazione degli autobus','Lì le barche possono attraccare.'],
 ['Quale zona ha di solito più edifici e strade vicine?','centro urbano','ghiacciaio','prato alpino','Pensa a una città.'],
 ['Quale attività si svolge spesso in campagna?','coltivare ortaggi','pilotare un aereo','vendere biglietti del metrò','Serve un terreno da coltivare.'],
 ['Un altopiano è una zona …','abbastanza piana e sopraelevata','sempre sotto il mare','fatta solo di acqua','Il nome contiene alto e piano.'],
 ['Come si chiama una grande distesa di terra quasi piatta?','pianura','vetta','baia','Il terreno ha pochi dislivelli.'],
 ['Come si chiama il lato inclinato di una montagna?','pendio','foce','laguna','È la parte su cui si può salire o scendere.'],
 ['Dove scorre l’acqua di un torrente per effetto della pendenza?','verso il basso','verso la cima','sempre in un cerchio','L’acqua segue la discesa.'],
 ['Dove si trova la riva di un lago?','sul bordo tra acqua e terra','sulla cima più alta','nel cielo sopra il lago','È il punto in cui la terra incontra l’acqua.'],
 ['Una penisola è un pezzo di terra che …','è quasi circondato dall’acqua ma unito ad altra terra','è tutto sommerso','è completamente staccato dalla terra','A differenza di un’isola, resta un collegamento terrestre.'],
 ['Se guardi una mappa e vuoi sapere quanto è lontano un luogo, quale elemento ti aiuta a stimarlo?','scala della mappa','titolo della canzone','orologio','Confronta la distanza disegnata con quella reale.'],
 ['Il parco è a metà strada tra casa e scuola. Se vai da casa a scuola, puoi passare …','dal parco','dal punto di partenza dopo l’arrivo','solo attraverso un lago','A metà significa tra i due punti.']
]),
scienze:bank([
 ['Quale parte del corpo sostiene il corpo e protegge molti organi?','scheletro','capelli','pelle delle labbra','È fatto di ossa.'],
 ['Con quale organo vediamo i colori?','occhi','orecchie','naso','Usiamo il senso della vista.'],
 ['Quale senso usiamo per capire se una pietra è liscia o ruvida?','tatto','udito','olfatto','Tocchiamo la superficie.'],
 ['Quale abitudine aiuta a mantenere i denti puliti?','lavarli con lo spazzolino','mangiare solo dolci','non lavarli mai','Rimuove i residui di cibo.'],
 ['Perché laviamo le mani prima di mangiare?','per togliere sporco e molti microbi','per cambiare il colore delle dita','per far crescere le unghie','Acqua e sapone aiutano a pulirle.'],
 ['Dopo aver corso, quale parte del corpo batte più velocemente?','cuore','ginocchio','orecchio','Deve portare più sangue ai muscoli.'],
 ['Quale animale nasce da un uovo?','gallina','cavallo','cane','È un uccello.'],
 ['Da quale animale giovane nasce poi una farfalla adulta?','bruco','girino','pulcino','Prima si trasforma in crisalide.'],
 ['Quale piccolo animale diventa una rana?','girino','gattino','bruco','Vive normalmente nell’acqua nelle prime fasi.'],
 ['Quale animale ha una conchiglia che porta sul corpo?','chiocciola','passero','cavallo','Si muove molto lentamente.'],
 ['Quale animale ha una pelliccia che lo aiuta a trattenere il calore?','volpe','trota','lucertola','È un mammifero.'],
 ['Che cosa usa un uccello per prendere il cibo?','becco','corna','pinne','È la parte davanti alla testa.'],
 ['Quale animale usa le pinne per spostarsi nell’acqua?','carpa','cane','aquila','È un pesce.'],
 ['Che cosa può nascere da un seme quando trova buone condizioni?','piantina','sassolino','moneta','È l’inizio della crescita di una pianta.'],
 ['A che cosa possono servire i fiori di una pianta?','alla formazione dei semi','a produrre neve','a far diventare le radici di metallo','Molte piante producono semi dopo la fioritura.'],
 ['Perché una foglia secca si rompe più facilmente di una fresca?','ha perso molta acqua','è diventata una calamita','ha imparato a piegarsi','Pensa al cambiamento quando si secca.'],
 ['Che cosa accade se metti acqua nel congelatore abbastanza a lungo?','si trasforma in ghiaccio','si trasforma in sabbia','diventa olio','Il freddo la fa solidificare.'],
 ['Quale materiale attira normalmente una calamita?','ferro','legno','carta','Molti oggetti di questo metallo sono magnetici.'],
 ['Quale materiale è spesso trasparente?','vetro pulito','cartone spesso','pietra','Lascia passare la luce.'],
 ['Quale oggetto opaco produce un’ombra ben visibile davanti a una lampada?','libro opaco','aria della stanza','foglio di plastica trasparente','Serve qualcosa che non lasci passare gran parte della luce.'],
 ['Di notte, se il cielo è sereno, possiamo spesso osservare …','stelle','arcobaleni diurni','il Sole alto','Sono punti luminosi nel cielo.'],
 ['Un anno comprende quante stagioni, nel nostro clima?','quattro','due','sei','Primavera, estate, autunno e inverno.'],
 ['Quale evento avviene per primo: martedì, mercoledì o giovedì della stessa settimana?','martedì','mercoledì','giovedì','Segui l’ordine dei giorni.'],
 ['Se oggi è venerdì, che giorno era ieri?','giovedì','sabato','lunedì','Vai indietro di un giorno.'],
 ['Quale oggetto aiuta a mettere in ordine le date di una storia?','calendario','bottiglia','forchetta','Mostra giorni, mesi e anni.'],
 ['Il nonno mostra un suo disegno di quando aveva sette anni. Che cosa possiamo capire?','che cosa disegnava da bambino','che cosa farà domani con certezza','la misura esatta della scuola di oggi','Il disegno è una traccia del suo passato.'],
 ['Prima che esistessero le automobili, quale mezzo poteva portare persone sulle strade?','carro trainato da cavalli','elicottero','metropolitana elettrica','Veniva spostato con la forza degli animali.'],
 ['Quale oggetto appartiene alla storia della scrittura su carta?','penna d’oca','mouse del computer','joystick','Un tempo si intingeva nell’inchiostro.']
]),
geometria:bank([
 ['Quale linea ha una parte curva?','onda','segmento diritto','lato di un quadrato','Cerca quella che si piega senza angoli.'],
 ['Quale figura è chiusa?','un anello','una linea spezzata aperta','un arco con le estremità separate','Il bordo torna al punto di partenza.'],
 ['Quale movimento mantiene identica la forma di un triangolo di carta?','girarlo sul tavolo','strappare un angolo','tagliarlo in due','Spostare o ruotare non cambia la forma.'],
 ['Quale coppia di figure ha la stessa forma anche se di dimensioni diverse?','due cerchi','un triangolo e un quadrato','un rettangolo e un cerchio','La grandezza può cambiare senza cambiare il tipo di figura.'],
 ['Quante punte ha la forma di una stella a cinque punte?','5','4','6','Conta le punte indicate nel nome.'],
 ['Quanti diventano i lati di un quadrato se tagli un angolo con un solo taglio diritto?','5','3','4','Il taglio crea un nuovo lato tra due lati esistenti.'],
 ['Quale figura piana ha tre lati tutti della stessa lunghezza?','triangolo equilatero','quadrato','cerchio','Ha proprio tre lati uguali.'],
 ['Quale forma ha la faccia piatta della base di un cono gelato?','cerchio','rettangolo','triangolo','È la parte rotonda più larga.'],
 ['Una scatola a forma di cubo ha quanti vertici?','8','6','12','Quattro angoli sopra e quattro sotto.'],
 ['Un cubo ha quanti spigoli?','12','8','6','Conta quattro in alto, quattro in basso e quattro verticali.'],
 ['Quale unità useresti per misurare la lunghezza di un campo da calcio?','metri','millimetri','grammi','È una lunghezza piuttosto grande.'],
 ['Quale unità useresti per misurare lo spessore di una moneta?','millimetri','chilometri','litri','È una lunghezza molto piccola.'],
 ['Su un righello, un segmento inizia allo 0 e finisce al 6. Quanto misura?','6 cm','0 cm','7 cm','Leggi la tacca in cui finisce.'],
 ['Su un righello, un segmento inizia al 2 e finisce al 7. Quanto misura?','5 cm','7 cm','9 cm','Conta gli intervalli tra 2 e 7.'],
 ['Se percorri tutti i quattro lati di un quadrato di lato 3 cm, qual è la lunghezza totale del percorso?','12 cm','9 cm','6 cm','Somma quattro volte 3.'],
 ['Pieghi un rettangolo lungo la linea che unisce il centro di due lati opposti. Se le due metà combaciano, quella linea è …','un asse di simmetria','una circonferenza','una diagonale tra vertici','Due parti specchiate si sovrappongono.']
])
};

const decks=Object.fromEntries(Object.entries(banks).map(([id,items],i)=>{const unique=[...new Map(items.map(x=>[x.q,x])).values()];const original=shuffled(unique,rng(11731+i*433));const seen=new Set(original.map(x=>x.q));const extra=(extraBanks[id]||[]).filter(q=>!seen.has(q.q));return [id,[...original,...shuffled([...new Map(extra.map(x=>[x.q,x])).values()],rng(32091+i*677))]];}));
export const questionCounts=Object.fromEntries(Object.entries(decks).map(([id,items])=>[id,items.length]));
export function generateQuestions(subject, round=0){
 const id=typeof subject==='string'?subject:subject.id;
 const deck=decks[id];if(!deck) throw new Error('Materia non riconosciuta');
 const r=Math.max(0,Math.trunc(Number(round)||0));const random=rng(10007+r*541+id.length*103);
 const items=Array.from({length:QUESTIONS_PER_MISSION},(_,i)=>deck[(r*QUESTIONS_PER_MISSION+i)%deck.length]);
 return shuffled(items,random).map(item=>{const correct=item.a[item.ok];const a=shuffled(item.a,random);return {...item,a,ok:a.indexOf(correct)};});
}


// Difficulty is independent of the island and of its unlocking stars.  Each
// level has its own deterministic rotating pool; a draft saves exact questions.
export const DIFFICULTIES=[
 {id:'facile',label:'Facile',multiplier:1,description:'Ripassa le basi, una cosa alla volta.',icon:'🌱'},
 {id:'medio',label:'Medio',multiplier:2,description:'Usa ciò che sai in situazioni familiari.',icon:'⚡'},
 {id:'difficile',label:'Difficile',multiplier:3,description:'Ragiona di più, sullo stesso programma.',icon:'🏆'}
];
export const difficultyOf=id=>DIFFICULTIES.find(x=>x.id===id)||DIFFICULTIES[0];
const pick=(arr,indices)=>indices.map(i=>arr[i]).filter(Boolean);
const numeric=(q,n,h)=>make(q,n,n+1,n>0?n-1:n+2,h);
const easyMath=[],mediumMath=[],hardMath=[],easyLogic=[],mediumLogic=[],hardLogic=[];
for(let a=1;a<=10;a++)for(let b=1;b<=10;b++){
 easyMath.push(numeric(`Quanto fa ${a} + ${b}?`,a+b,'Conta in avanti.'));
 easyMath.push(numeric(`Quanto fa ${a+b} − ${b}?`,a,'Conta indietro.'));
 mediumMath.push(numeric(`Quanto fa ${a*5+7} + ${b+10}?`,a*5+b+17,'Somma prima le decine, poi le unità.'));
 mediumMath.push(numeric(`Quanto fa ${a*5+b+17} − ${b+10}?`,a*5+7,'Togli prima le decine, poi le unità.'));
 hardMath.push(numeric(`Ethan ha ${a*3+15} figurine, ne trova ${b+3} e ne regala ${a+1}. Quante ne ha alla fine?`,a*2+b+17,'Prima aggiungi, poi togli.'));
 hardMath.push(numeric(`In campo ci sono ${a*2+25} bambini. ${b+2} escono, poi entrano ${a+3}. Quanti bambini ci sono ora?`,a*3-b+26,'Togli chi esce e aggiungi chi entra.'));
}
for(let n=1;n<=30;n++){
 easyLogic.push(numeric(`Completa: ${n}, ${n+1}, ${n+2}, …`,n+3,'Aggiungi uno.'));
 easyLogic.push(numeric(`Quale numero manca? ${n}, …, ${n+2}`,n+1,'Conta un numero alla volta.'));
 for(let step=2;step<=5;step++){
  mediumLogic.push(numeric(`Completa la serie: ${n}, ${n+step}, ${n+step*2}, …`,n+step*3,'Cerca il passo che si ripete.'));
  hardLogic.push(numeric(`Completa: ${n}, ${n+step}, ${n+step+1}, ${n+step*2+1}, ${n+step*2+2}, …`,n+step*3+2,`Alterna un salto di ${step} e uno di 1.`));
 }
}
easyLogic.push(...logic.slice(-20));
mediumLogic.push(...logic.slice(0,176));
const italianHard=bank([
 ['«Il pallone rotolò sotto la panchina.» Dove si trova il pallone?','sotto la panchina','sopra il tavolo','dentro lo zaino','Leggi la posizione nella frase.'],
 ['«Luca ha prestato il libro a Sara.» Chi ha ricevuto il libro?','Sara','Luca','il maestro','Chi riceve qualcosa è indicato dopo “a”.'],
 ['«Ethan corre perché è in ritardo.» Per quale motivo corre?','è in ritardo','ha freddo','vuole dormire','La parola “perché” introduce il motivo.'],
 ['«Prima faccio i compiti, poi gioco.» Che cosa faccio per primo?','i compiti','il gioco','la merenda','Cerca la parola prima.'],
 ['Qual è la frase con le parole nell’ordine corretto?','La rana salta nel prato.','Prato la rana nel salta.','Salta nel la prato rana.','Chi? Che cosa fa? Dove?'],
 ['Completa: «I bambini ___ nel cortile.»','giocano','gioca','giocate','I bambini sono più di uno.'],
 ['Completa: «La bambina ___ una storia.»','legge','leggono','leggete','La bambina è una sola.'],
 ['Completa: «Le mele sono ___.»','rosse','rosso','rossa','Mele è femminile plurale.'],
 ['Completa: «Il gatto è ___.»','nero','nere','neri','Gatto è maschile singolare.'],
 ['Quale parola significa quasi la stessa cosa di felice?','contento','stanco','triste','Pensa a come ti senti quando vinci.'],
 ['Quale parola significa quasi la stessa cosa di iniziare?','cominciare','finire','dormire','È il primo momento di un’attività.'],
 ['«La strada è bagnata, perciò cammino piano.» Perché cammino piano?','la strada è bagnata','la strada è asciutta','devo correre','Leggi la prima parte della frase.'],
 ['Quale frase è una domanda?','Dove vai?','Vado a casa.','Che bel giorno!','Cerca il punto interrogativo.'],
 ['Quale frase esprime una sorpresa?','Che meraviglia!','Dove vai?','Oggi è lunedì.','Il punto esclamativo può esprimere emozione.'],
 ['Quale parola ha una doppia consonante?','palla','cane','sole','Cerca due lettere uguali vicine.'],
 ['Quale parola ha la doppia T?','gatto','gato','gallo','Ascolta il suono lungo della T.'],
 ['Quale frase descrive qualcosa accaduto ieri?','Ieri ho giocato.','Domani giocherò.','Ora gioco.','Cerca il momento passato.'],
 ['Quale frase descrive qualcosa che accadrà domani?','Domani andrò al parco.','Ieri ero al parco.','Ora sono al parco.','Domani indica il futuro.'],
 ['In «Il cane rincorre la palla», quale parola indica l’azione?','rincorre','cane','palla','Cerca il verbo.'],
 ['In «La grande nave parte», quale parola dice com’è la nave?','grande','nave','parte','Cerca la parola che descrive.'],
 ['«Marta non ha sete.» Che cosa significa?','Marta non vuole bere perché non ha sete','Marta ha molta sete','Marta sta bevendo sicuramente','La parola non nega il fatto.'],
 ['Quale frase ha il punto al posto giusto?','Oggi c’è il sole.','Oggi. c’è il sole','Oggi c’è. il sole','Il punto chiude la frase completa.']
]);
const hardGeometry=[];
for(let n=2;n<=16;n++){
 hardGeometry.push(numeric(`Qual è la lunghezza del contorno di un quadrato con lato ${n} cm?`,n*4,'Somma i suoi quattro lati.'));
 hardGeometry.push(numeric(`Un rettangolo ha lati di ${n} cm e ${n+2} cm. Quanto misura il contorno?`,n*4+4,'Somma i due lati lunghi e i due corti.'));
 hardGeometry.push(numeric(`Un segmento va dalla tacca ${n} alla tacca ${n+5} del righello. Quanti centimetri misura?`,5,'Sottrai il numero iniziale da quello finale.'));
}
const geoHard=extraBanks.geografia.filter(q=>/mappa|sentiero|strada|penisola|altopiano|fondovalle|pendio|torrente|parco|porta|ponte|scuola|centro urbano|campagna|galleria|porto|pianura|riva/i.test(q.q));
const scienceHard=extraBanks.scienze.filter(q=>/perché|dopo|prima|accade|futuro|ieri|giorno|settimana|ombra|calamita|trasparente|seme|fiori|foglia|nasce|diventa|nonno|calendario|scrittura|antich|congelatore/i.test(q.q));
const englishHard=[];
for(const [it,en] of vocabulary.slice(0,30)){
 const article=/^[aeiou]/i.test(en)?'an':'a';
 if(['water','milk','bread','sun','moon','star'].includes(en))continue;
 englishHard.push(make(`Che cosa significa “I have ${article} ${en}”?`,`Ho ${it==='auto'?'un’auto':(['mela','banana','palla','matita','sedia','porta','finestra','scarpa','casa'].includes(it)?'una':'un')+' '+it}`,'Non ho niente','Vado a scuola','“I have” significa “io ho”.'));
}
englishHard.push(...bank([
 ['Che cosa significa “I am happy”?','Sono felice','Ho fame','Sono stanco','Happy significa felice.'],
 ['Che cosa significa “Open the door”?','Apri la porta','Chiudi la finestra','Bevi l’acqua','Door significa porta.'],
 ['Che cosa significa “The ball is red”?','La palla è rossa','Il libro è blu','La palla è verde','Ball è palla, red è rosso.'],
 ['Quale frase significa “Mi piace il calcio”?','I like football','I am tired','I have a book','I like significa mi piace.'],
 ['Che cosa significa “Good night”?','Buonanotte','Buongiorno','Per favore','Night significa notte.'],
 ['Che cosa significa “Thank you very much”?','Grazie mille','Scusa','Ciao','Thank you significa grazie.']
]));
// Explicit pedagogical groupings: basics, recognition/application, and
// reasoning in context.  At least twenty distinct prompts per subject/level.
const levelBanks={
 matematica:{facile:easyMath,medio:mediumMath,difficile:hardMath},
 logica:{facile:easyLogic,medio:mediumLogic,difficile:hardLogic},
 italiano:{facile:[...pick(italiano,Array.from({length:20},(_,i)=>2*i)),...italiano.slice(42,44),...italiano.slice(50,59)],medio:[...pick(italiano,Array.from({length:20},(_,i)=>2*i+1)),...italiano.slice(40,42),...italiano.slice(44,50),...italiano.slice(59)],difficile:italianHard},
 geometria:{facile:pick(geometria,[0,1,2,5,6,7,8,11,12,13,14,15,16,17,18,19,20,23,24,26,27]),medio:[...pick(geometria,[3,4,9,10,21,22,25,28,29]),...geometria.slice(30),...extraBanks.geometria.slice(0,5)],difficile:[...hardGeometry,...extraBanks.geometria.slice(5)]},
 geografia:{facile:pick(geografia,[0,1,2,3,4,6,11,12,13,14,15,16,17,18,19,23,24,25,26,27,28,29]),medio:[...geografia.slice(5,11),...geografia.slice(20,23),...extraBanks.geografia.slice(7,23)],difficile:geoHard},
 scienze:{facile:pick(scienze,[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,19,20,21,22,23,24]),medio:[...scienze.slice(16),...extraBanks.scienze.slice(0,14)],difficile:[...scienceHard,...scienze.slice(25,32)]},
 inglese:{facile:inglese.filter((_,i)=>i%2===0),medio:[...inglese.filter((_,i)=>i%2===1),...inglese.slice(-12)],difficile:englishHard}
};
const levelDecks=Object.fromEntries(Object.entries(levelBanks).map(([id,levels],i)=>[id,Object.fromEntries(Object.entries(levels).map(([level,items],j)=>[level,shuffled([...new Map(items.map(q=>[q.q,q])).values()],rng(41281+i*907+j*179))]))]));
export const levelQuestionCounts=Object.fromEntries(Object.entries(levelDecks).map(([id,levels])=>[id,Object.fromEntries(Object.entries(levels).map(([l,q])=>[l,q.length]))]));
for(const [subject,levels] of Object.entries(grade2Banks))for(const [level,items] of Object.entries(levels))levelQuestionCounts[subject][level]=items.length+writtenBanks[subject][level].length;
for(const level of DIFFICULTIES)levelQuestionCounts.inglese[level.id]=ENGLISH_LEVEL_COUNT;
// Use the complete subject history, not just the latest worksheet. Recycle only
// when the unused pool cannot fill the sheet, choosing the oldest prompts first.
function grade2Mission(id,level,round,previous,history){
 const deck=grade2Banks[id]?.[level],writing=writtenBanks[id]?.[level];if(!deck||!writing)throw Error('Materia non riconosciuta');
 const r=Math.max(0,Math.trunc(Number(round)||0));
 const prompt=q=>typeof q==='string'?q:q?.q;
 const excluded=new Set(previous.map(prompt)),lastSeen=new Map();
 for(const [index,q] of history.entries())if(prompt(q))lastSeen.set(prompt(q),index);
 const seed=45613+id.charCodeAt(0)*421+level.length*733;
 const random=rng(seed+r*541);
 const pools=[shuffled(writing.filter(q=>!excluded.has(q.q)),random),shuffled(deck.filter(q=>!excluded.has(q.q)),random)];
 const items=[],used=new Set(),counts=new Map();
 const age=q=>lastSeen.has(q.q)?lastSeen.get(q.q):-1;
 // Preserve both formats and prioritize unseen prompts within each pool.
 // Share skill counts so the ten-item mixed sheet remains varied.
 for(const [phase,pool] of pools.entries()){const target=phase===0?writtenCount(id,level):QUESTIONS_PER_MISSION;
 while(items.length<target){
  const available=pool.filter(q=>!used.has(q.q));
  const fresh=available.filter(q=>!lastSeen.has(q.q));
  const candidates=fresh.length?fresh:available;
  if(!candidates.length)throw Error('Scheda incompleta');
  const byKind=new Map();
  for(const q of candidates){if(!byKind.has(q.kind))byKind.set(q.kind,[]);byKind.get(q.kind).push(q);}
  const groups=[...byKind.values()];
  groups.sort((a,b)=>{
   const ac=counts.get(a[0].kind)||0,bc=counts.get(b[0].kind)||0;
   if(!fresh.length){
    // On recycling, first include multiple skills; then take least-recently-used.
    if((ac===0)!==(bc===0)&&counts.size<3)return ac===0?-1:1;
    return Math.min(...a.map(age))-Math.min(...b.map(age));
   }
   if((ac===0)!==(bc===0)&&counts.size<3)return ac===0?-1:1;
   return b.length/(bc+1)-a.length/(ac+1);
  });
  const chosen=groups[0].reduce((old,q)=>age(q)<age(old)?q:old);
  items.push(chosen);used.add(chosen.q);counts.set(chosen.kind,(counts.get(chosen.kind)||0)+1);
 }}
 return shuffled(items,random).map(q=>{if(isWritten(q))return {...q};const a=shuffled(q.a,random);return {...q,a,ok:a.indexOf(q.a[q.ok])};});
}
export function generateLevelQuestions(subject,level='facile',round=0,previous=[],history=previous){
 const id=typeof subject==='string'?subject:subject.id,selected=difficultyOf(level).id;
 if(id==='inglese'){
  const sheet=generateEnglishQuestions(selected,round,previous);
  if(!writtenCount(id,selected))return sheet;
  const at=sheet.findIndex(q=>q.answerLanguage==='en'&&englishWord(q.wordId));
  if(at<0)return sheet;
  const {a,ok,correct,extraHints,...old}=sheet[at],w=englishWord(old.wordId);
  const prompt=`Scrivi in inglese la parola «${w.it}» (solo la parola imparata).`;
  sheet[at]={...old,q:prompt,responseMode:'written',inputKind:'text',correctText:w.en,englishText:w.en,italianText:w.it,audioPrompt:null,hint:'Ripensa alla parola che hai ascoltato nella lezione.',extraHints:[`Inizia con «${w.en[0].toUpperCase()}».`,'Ascolta e ripeti la parola.',`La risposta è «${w.en}».`]};
  return sheet;
 }

 if(grade2Banks[id])return grade2Mission(id,selected,round,previous,history);
 const deck=levelDecks[id]?.[selected];
 if(!deck||deck.length<20)throw new Error('Banca domande insufficiente');
 const r=Math.max(0,Math.trunc(Number(round)||0)),random=rng(7001+r*523+id.length*102+selected.length*127),excluded=new Set(previous.map(q=>typeof q==='string'?q:q.q));
 const items=[];
 for(let i=0;i<deck.length&&items.length<QUESTIONS_PER_MISSION;i++){const q=deck[(r*QUESTIONS_PER_MISSION+i)%deck.length];if(!excluded.has(q.q))items.push(q);}
 if(items.length!==QUESTIONS_PER_MISSION)throw new Error('Scheda incompleta');
 return shuffled(items,random).map(q=>{const a=shuffled(q.a,random);return {...q,a,ok:a.indexOf(q.a[q.ok])};});
}
