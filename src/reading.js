// Original short informational passages for Italian reading comprehension.
// Sources are recorded per story; artwork is an original illustration, not a photograph.
const M=(q,answer,b,c,hint)=>({q,a:[answer,b,c].map(String),ok:0,hint,kind:'comprensione'});
const W=(q,correctText,hint,acceptedAnswers=[])=>({q,correctText:String(correctText),acceptedAnswers,hint,responseMode:'written',inputKind:'text',kind:'comprensione'});
const S=(id,theme,title,paragraphs,source,facts,writes,reasons)=>({id,theme,title,paragraphs,source,illustration:'/reading/'+id+'.webp',facts:facts.map(x=>M(...x)),writes:writes.map(x=>W(...x)),reasons:reasons.map(x=>M(...x))});
export const STORIES=[
 S('ronaldo','Calcio','Il gol che fece applaudire tutti',[
 'Nel 2018 Cristiano Ronaldo giocava nel Real Madrid. A Torino la sua squadra sfidò la Juventus. Il pallone arrivò dall’alto, dopo un passaggio di un compagno.',
 'Cristiano saltò, si girò in aria e colpì il pallone con il piede: una rovesciata! La palla entrò in porta. Anche i tifosi della Juventus applaudirono quel grande gesto. Il Real Madrid vinse la partita per 3 a 0.'
 ],'https://www.uefa.com/uefachampionsleague/news/0244-0e989b9563c5-167422db4f1e-1000--ronaldo-on-that-goal-it-was-a-great-night/',[
 ['In quale città si giocò la partita?','Torino','Madrid','Roma','Cerca la città nel primo paragrafo.'],['Per quale squadra giocava Cristiano?','Real Madrid','Juventus','Brasile','Leggi la prima frase.'],['Come finì la partita?','3 a 0','1 a 1','0 a 2','Cerca il risultato alla fine.']
 ],[['Scrivi il nome della squadra avversaria.','Juventus','Cerca chi sfidò il Real Madrid.',['la Juventus']],['Come si chiama il gesto fatto in aria? Scrivi una parola.','rovesciata','La parola è nel secondo paragrafo.',['una rovesciata','la rovesciata']]],[
 ['Che cosa accadde prima del gol?','Arrivò un passaggio dall’alto.','La partita era già finita.','I tifosi lasciarono lo stadio.','Rileggi l’inizio del racconto.'],['Perché è speciale l’applauso dei tifosi?','Apprezzarono il gesto anche se era della squadra avversaria.','Applaudirono perché la Juventus aveva segnato.','Applaudirono soltanto il risultato.','Chi stava giocando contro la loro squadra?']
 ]),
 S('marta','Calcio','Marta, la regina del pallone',[
 'Marta è una calciatrice brasiliana. Il Brasile è il suo Paese e lei gioca con la maglia gialla della nazionale. Ha partecipato a molti grandi tornei di calcio.',
 'La FIFA l’ha premiata sei volte come migliore giocatrice del mondo. In due edizioni dei Giochi olimpici ha conquistato una medaglia d’argento con il Brasile. I suoi successi hanno ispirato tante bambine e tanti bambini a giocare.'
 ],'https://www.fifa.com/en/the-best-fifa-football-awards/articles/incredible-marta-honoured-with-special-award',[
 ['Di quale Paese è Marta?','Brasile','Svizzera','Portogallo','Rileggi il primo paragrafo.'],['Di che colore è la maglia della nazionale descritta?','Gialla','Blu','Rossa','Il colore compare all’inizio.'],['Quante volte è stata premiata come migliore giocatrice?','Sei','Due','Dieci','Cerca il numero nel secondo paragrafo.']
 ],[['Scrivi il nome della calciatrice.','Marta','Il suo nome è all’inizio.'],['Di quale metallo erano le medaglie olimpiche? Scrivi una parola.','argento','Leggi la frase sulle medaglie.',['d’argento',"d'argento"]]],[
 ['Quale premio conquistò con la nazionale alle Olimpiadi?','Medaglie d’argento','Una gara di corsa','Una coppa di nuoto','Cerca le Olimpiadi nel testo.'],['Quale idea emerge alla fine?','I successi possono incoraggiare altri bambini a giocare.','Solo chi è già campione può giocare.','Il calcio si gioca senza squadra.','Leggi l’ultima frase.']
 ]),
 S('pele','Calcio','Pelé e le tre coppe',[
 'Pelé era un grande calciatore del Brasile. Nel 1958 era ancora molto giovane quando disputò il suo primo Mondiale. Quell’anno il Brasile vinse il torneo in Svezia.',
 'In seguito Pelé conquistò altre due Coppe del Mondo, nel 1962 e nel 1970. La squadra brasiliana festeggiò con lui. Per arrivare a tre vittorie ci vollero diversi anni: ogni torneo era una nuova sfida.'
 ],'https://www.fifa.com/en/tournaments/mens/worldcup/articles/pele-three-world-cup-titles-only-player',[
 ['Per quale Paese giocava Pelé?','Brasile','Italia','Francia','Leggi la prima frase.'],['Dove si svolse il Mondiale del 1958?','Svezia','Messico','Svizzera','Cerca il luogo nel primo paragrafo.'],['Quante Coppe del Mondo conquistò in tutto?','Tre','Una','Cinque','Leggi l’ultima parte.']
 ],[['Scrivi il nome del campione (con l’accento).','Pelé','Rileggi l’inizio.'],['Scrivi l’anno del suo primo Mondiale.','1958','È il primo anno nella storia.']],[
 ['Quale vittoria avvenne dopo quella del 1958?','Quella del 1962','Quella del 1950','Quella del 1940','Cerca l’ordine degli anni.'],['Che cosa significa “ogni torneo era una nuova sfida”?','Doveva affrontare ogni nuova competizione.','Aveva già vinto senza giocare ogni gara.','Non giocò più dopo il 1958.','Pensa alla differenza tra una vittoria passata e una nuova gara.']
 ]),
 S('messi','Calcio','Messi e una coppa attesa',[
 'Nel 2022 Lionel Messi giocò il Mondiale con l’Argentina. La finale fu contro la Francia. Le due squadre segnarono tre gol ciascuna e la partita finì in parità.',
 'Per decidere chi avrebbe vinto, i giocatori tirarono i calci di rigore. L’Argentina ebbe la meglio. Messi e i compagni alzarono la Coppa del Mondo. Fu una festa per tutta la squadra.'
 ],'https://www.fifa.com/en/tournaments/mens/worldcup/qatar2022/articles/france-argentina-lionel-messi-kylian-mbappe-fifa-world-cup-qatar-2022',[
 ['Con quale nazionale giocava Messi?','Argentina','Francia','Brasile','Rileggi la prima frase.'],['Contro chi giocò la finale?','Francia','Italia','Spagna','Cerca la squadra avversaria.'],['Quanti gol segnò ciascuna squadra prima dei rigori?','Tre','Due','Cinque','La partita finì in parità.']
 ],[['Scrivi l’anno del Mondiale raccontato.','2022','Cerca il numero all’inizio.'],['Come si chiamano i tiri che decisero la finale? Scrivi solo il nome.','rigori','Leggi il secondo paragrafo.',['calci di rigore','i rigori']]],[
 ['Perché si dovettero tirare i rigori?','Le squadre avevano lo stesso risultato.','La prima squadra non era arrivata allo stadio.','La finale non era ancora cominciata.','Che cosa significa parità?'],['Chi festeggiò la vittoria secondo il testo?','Messi e i suoi compagni','Soltanto il portiere francese','Nessun calciatore','Leggi l’ultima parte.']
 ]),
 S('huracan','Automobili','Come nacque la Lamborghini Huracán',[
 'A Sant’Agata Bolognese, in Italia, Lamborghini progettò una nuova automobile sportiva. Doveva prendere il posto della Gallardo. Nel 2014 la presentò al pubblico con il nome Huracán.',
 'La vettura aveva linee basse e spigolose. Gli ingegneri usarono alluminio e fibra di carbonio per costruire una struttura leggera. Il motore aveva dieci cilindri. L’idea era creare una sportiva moderna, unendo il lavoro dei progettisti a quello degli ingegneri.'
 ],'https://www.lamborghini.com/it-en/storia/le-pietre-miliari',[
 ['In quale anno fu presentata la Huracán?','2014','1966','1957','Cerca l’anno nel primo paragrafo.'],['Quale auto sostituiva?','Gallardo','Fiat 500','Miura','Leggi quale auto c’era prima.'],['Quanti cilindri aveva il motore?','Dieci','Quattro','Due','Cerca il numero nel secondo paragrafo.']
 ],[['Scrivi il nome della casa automobilistica.','Lamborghini','È la prima parola del primo paragrafo dopo il luogo.'],['Quale materiale leggero è nominato insieme alla fibra di carbonio? Scrivi una parola.','alluminio','Rileggi la frase sui materiali.',['l’alluminio',"l'alluminio"]]],[
 ['Perché gli ingegneri usarono quei materiali?','Per costruire una struttura leggera.','Per far diventare l’auto più pesante.','Per trasformarla in una nave.','Cerca la parola leggera.'],['Chi collaborò alla nascita della vettura?','Progettisti e ingegneri','Soltanto i tifosi allo stadio','Soltanto un fotografo','Leggi l’ultima frase.']
 ]),
 S('miura','Automobili','La piccola meraviglia chiamata Miura',[
 'Nel 1966 Lamborghini mostrò una nuova auto al Salone di Ginevra, in Svizzera. Si chiamava Miura. Era molto bassa, con una parte anteriore lunga e fari rotondi.',
 'Il motore aveva dodici cilindri e si trovava dietro i sedili, verso il centro dell’auto. Questa disposizione distingue la Miura da molte auto comuni. La sua forma elegante fece conoscere il modello a molti appassionati.'
 ],'https://www.lamborghini.com/en-en/history/miura',[
 ['Dove fu mostrata la Miura?','Ginevra','Lugano','Milano','Cerca la città nel primo paragrafo.'],['In quale anno?','1966','2014','2000','Leggi il primo numero.'],['Come erano i fari?','Rotondi','Triangolari','Quadrati','Leggi la descrizione dell’auto.']
 ],[['Scrivi il nome dell’auto.','Miura','Il nome è nel titolo e nella prima parte.'],['Scrivi il numero di cilindri del motore (a cifre o in lettere).','12','Leggi il secondo paragrafo.',['dodici']]],[
 ['Dove si trovava il motore?','Dietro i sedili, verso il centro','Sul tetto','Davanti al guidatore','Rileggi il secondo paragrafo.'],['Quale dettaglio la distingueva da molte auto comuni?','La posizione del motore','Il fatto che fosse una bicicletta','L’assenza di ruote','Cerca ciò che la rendeva diversa.']
 ]),
 S('fiat500','Automobili','La piccola Cinquecento',[
 'Nel 1957 la Fiat presentò una piccola automobile italiana: la Nuova 500. L’ingegnere Dante Giacosa l’aveva progettata per essere compatta e poco costosa.',
 'Aveva fari tondi e una carrozzeria arrotondata. Era pensata per aiutare tante famiglie a spostarsi. Diversamente da una grande vettura sportiva, il suo obiettivo era occupare poco spazio e rendere l’automobile più accessibile.'
 ],'https://www.media.stellantis.com/it-it/fiat/press/buon-compleanno-fiat-500-67-anni-di-iconico-design-italiano',[
 ['In quale anno fu presentata?','1957','1966','2014','Leggi la prima frase.'],['Come erano i fari?','Tondi','Triangolari','Lunghi e quadrati','Cerca la forma dei fari.'],['Per chi era pensata?','Tante famiglie','Solo piloti di corsa','Soltanto astronauti','Rileggi il secondo paragrafo.']
 ],[['Scrivi il cognome dell’ingegnere che la progettò.','Giacosa','Leggi il nome nel primo paragrafo.'],['Scrivi il nome della casa automobilistica.','Fiat','È nominata nella prima frase.']],[
 ['Perché doveva essere compatta e poco costosa?','Per aiutare tante famiglie a spostarsi.','Per partecipare soltanto alle gare.','Per occupare più spazio possibile.','Leggi lo scopo della macchina.'],['Che cosa significa “più accessibile” in questa storia?','Più persone potevano permettersela.','Si poteva guidare sott’acqua.','Era riservata a pochissime persone.','Pensa al costo e alle famiglie.']
 ]),
 S('porsche','Automobili','Da 901 a 911',[
 'Nel 1963 Porsche portò una nuova automobile sportiva al Salone di Francoforte, in Germania. Inizialmente il modello si chiamava 901. Aveva una forma elegante e un motore a sei cilindri.',
 'Prima dell’arrivo sul mercato il nome cambiò: diventò 911. Negli anni seguirono nuove versioni. I progettisti modificarono molti particolari senza abbandonare la forma riconoscibile della vettura. È un esempio di come un progetto possa crescere nel tempo.'
 ],'https://newsroom.porsche.com/it_CH/2023/history/porsche-60-anni-porsche-911-32921.html',[
 ['In quale città fu mostrata?','Francoforte','Ginevra','Roma','Cerca la città nel primo paragrafo.'],['Quanti cilindri aveva il motore?','Sei','Dieci','Tre','Leggi il numero vicino alla parola cilindri.'],['Qual era il nome iniziale?','901','911','500','Leggi attentamente all’inizio.']
 ],[['Scrivi il nuovo nome della vettura.','911','Leggi il secondo paragrafo.'],['Scrivi il nome della casa automobilistica.','Porsche','Cerca la prima frase.']],[
 ['Quale nome venne per primo?','901, poi 911','911, poi 901','500, poi 911','Segui l’ordine della storia.'],['Che cosa fecero i progettisti con le versioni successive?','Aggiornarono particolari mantenendo una forma riconoscibile.','Non cambiarono mai nulla.','Trasformarono la vettura in un treno.','Leggi l’ultima parte.']
 ]),
 S('galileo','Scoperte','Galileo guarda il cielo',[
 'Tanto tempo fa lo scienziato italiano Galileo Galilei migliorò uno strumento per guardare lontano: il cannocchiale. Nel 1609 cominciò a usarlo per osservare il cielo.',
 'Nel 1610 vide quattro piccoli punti vicino al pianeta Giove. Li osservò più volte e capì che erano lune che giravano intorno al pianeta. La scoperta dimostrò quanto fosse importante guardare con attenzione, controllare e osservare ancora.'
 ],'https://catalogue.museogalileo.it/multimedia/JovilabeBis.html',[
 ['Quale strumento usava Galileo?','Cannocchiale','Termometro','Bilancia','Cerca lo strumento nel primo paragrafo.'],['Vicino a quale pianeta vide i punti?','Giove','Terra','Marte','Cerca il pianeta nel secondo paragrafo.'],['Quanti punti vide Galileo?','Quattro','Due','Dieci','Leggi il numero.']
 ],[['Scrivi il cognome dello scienziato.','Galilei','Leggi il suo nome completo.'],['Come si chiamano i corpi che giravano intorno a Giove? Scrivi una parola.','lune','Rileggi la scoperta.',['satelliti','le lune','i satelliti']]],[
 ['Come capì che i puntini erano lune?','Li osservò più volte.','Non li guardò mai.','Li scambiò per una macchina.','Leggi ciò che fece dopo averli visti.'],['Che cosa ci insegna il racconto?','Osservare e controllare può aiutare a scoprire qualcosa.','Bisogna indovinare senza osservare.','C’è una sola stella nel cielo.','Rileggi l’ultima frase.']
 ]),
 S('volta','Scoperte','Volta e la prima pila',[
 'Alessandro Volta era uno scienziato italiano che studiava l’elettricità. Intorno al 1800 inventò un apparecchio chiamato pila.',
 'La pila era formata da dischetti di metallo sovrapposti, separati da materiale bagnato con acqua salata. Il dispositivo poteva fornire corrente elettrica. Oggi le pile che troviamo nei telecomandi sono diverse da quella di Volta, ma la sua invenzione aprì la strada a nuovi studi.'
 ],'https://museotecnica.unipv.eu/collezioni/',[
 ['Che cosa studiava Volta?','Elettricità','Calcio','Montagne','Rileggi la prima frase.'],['Intorno a quale anno inventò la pila?','1800','2014','1957','Cerca l’anno nella storia.'],['Con che cosa erano bagnati i materiali tra i dischi?','Acqua salata','Succo di mela','Olio','Leggi il secondo paragrafo.']
 ],[['Scrivi il nome dell’apparecchio inventato da Volta.','pila','È nominato nel primo paragrafo.',['la pila']],['Scrivi il cognome dello scienziato.','Volta','Cerca il suo nome all’inizio.']],[
 ['A cosa serviva la pila?','A fornire corrente elettrica','A fare gol','A misurare le montagne','Leggi la frase sul dispositivo.'],['In che modo le pile di oggi sono collegate alla sua invenzione?','Sono diverse, ma nacquero nuovi studi grazie alla sua invenzione.','Sono identiche in ogni dettaglio.','Non hanno alcun rapporto con l’elettricità.','Rileggi l’ultima frase.']
 ]),
 S('curie','Scoperte','Marie Curie e la curiosità',[
 'Marie Curie, una scienziata nata in Polonia, lavorò a lungo in un laboratorio. Insieme a Pierre Curie studiò materiali che emettevano una forma di energia chiamata radiazione.',
 'Scoprì con i suoi collaboratori due nuovi elementi: il polonio e il radio. Le loro ricerche furono premiate con importanti riconoscimenti scientifici. Per capire i materiali non bastava guardarli: occorrevano misurazioni, pazienza e molte prove.'
 ],'https://www.nobelprize.org/uploads/2018/06/pierre-curie-lecture.pdf',[
 ['Dove nacque Marie Curie?','Polonia','Italia','Brasile','Cerca il Paese nella prima frase.'],['Con chi lavorò?','Pierre Curie','Galileo Galilei','Alessandro Volta','Leggi il nome del collaboratore.'],['Quanti nuovi elementi scoprì con i collaboratori?','Due','Cinque','Dieci','Cerca il numero nel secondo paragrafo.']
 ],[['Scrivi il nome dell’elemento citato insieme al radio.','polonio','Rileggi la frase sui due elementi.',['il polonio']],['Scrivi il cognome della scienziata.','Curie','Leggi il suo nome all’inizio.']],[
 ['Che cosa non bastava fare per capire i materiali?','Guardarli soltanto','Misurarli e studiarli','Fare prove con pazienza','Leggi l’ultima frase.'],['Quale qualità aiutò la ricerca?','La pazienza di fare molte prove','La fretta di non misurare nulla','La voglia di smettere subito','Cerca la parola pazienza.']
 ]),
 S('web','Scoperte','Un’idea che collegò il mondo',[
 'Nel 1989 Tim Berners-Lee lavorava al CERN, vicino a Ginevra. Voleva aiutare gli scienziati a condividere informazioni tra computer diversi. Inventò il World Wide Web, chiamato anche Web.',
 'Costruì una prima pagina che spiegava il suo progetto. Le persone potevano passare da una pagina all’altra seguendo dei collegamenti. Oggi usiamo il Web per leggere, imparare e trovare notizie. Anche questa Accademia è fatta di pagine web.'
 ],'https://home.cern/science/computing/the-birth-of-the-web/',[
 ['Dove lavorava Tim?','CERN','Stadio Juventus','Fabbrica Fiat','Leggi la prima frase.'],['In quale anno inventò il Web?','1989','1800','2014','Cerca il numero all’inizio.'],['Che cosa spiegava la prima pagina?','Il progetto del Web','Le regole del calcio','La ricetta di una torta','Rileggi il secondo paragrafo.']
 ],[['Scrivi il nome breve dell’invenzione.','Web','È indicato alla fine del primo paragrafo.',['World Wide Web','il Web','WWW']],['Scrivi il nome del centro in cui lavorava.','CERN','Cerca il luogo all’inizio.',['il CERN']]],[
 ['Perché voleva inventare il Web?','Per aiutare gli scienziati a condividere informazioni.','Per spegnere tutti i computer.','Per costruire un’auto sportiva.','Leggi lo scopo nel primo paragrafo.'],['Quale esempio vicino a te viene citato alla fine?','L’Accademia stessa usa pagine web.','La pila di una torcia è una pagina web.','Un pallone è un computer.','Leggi l’ultima frase.']
 ])
];

const publicStory=({id,theme,title,paragraphs,illustration,source})=>({id,theme,title,paragraphs,illustration,source});
const lookup=Object.fromEntries(STORIES.map(s=>[s.id,s]));
const STORY_ORDER=['ronaldo','huracan','galileo','marta','miura','volta','pele','fiat500','curie','messi','porsche','web'];
const rng=seed=>{let x=seed>>>0;return()=>{x=(x*1664525+1013904223)>>>0;return x/4294967296}};
function shuffle(items,random){const a=[...items];for(let i=a.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a;}
// Two different stories from different themes per ten-question worksheet.
// All twelve are used before recycling; exclude the immediately preceding pair.
export function generateReadingMission(level='facile',previousAttempts=[]){
 const ordered=STORY_ORDER.map((id,i)=>({s:lookup[id],i,last:-1}));
 previousAttempts.forEach((a,i)=>(Array.isArray(a.readingStories)?a.readingStories:[]).forEach(st=>{const found=ordered.find(x=>x.s.id===st.id);if(found)found.last=i;}));
 const latest=new Set((Array.isArray(previousAttempts.at(-1)?.readingStories)?previousAttempts.at(-1).readingStories:[]).map(s=>s.id));
 const eligible=ordered.filter(x=>!latest.has(x.s.id)).sort((a,b)=>a.last-b.last||a.i-b.i);
 // Pick the least-recent story, then the least-recent of a different theme.
 const first=eligible[0],second=eligible.find(x=>x!==first&&x.last===first.last&&x.s.theme!==first.s.theme)||eligible[1];
 const selected=[first.s,second.s],random=rng(70431+previousAttempts.length*739+level.length*47);
 const questions=selected.flatMap(s=>{
  const [a,b,c]=s.facts,[x,y]=s.writes,[r,t]=s.reasons;
  const items=level==='facile'?[a,b,c,x,r]:level==='medio'?[b,c,x,y,r]:[c,x,y,r,t];
  return items.map(q=>{if(q.responseMode==='written')return {...q,storyId:s.id};const options=shuffle(q.a,random);return {...q,a:options,ok:options.indexOf(q.a[q.ok]),storyId:s.id};});
 });
 return {questions,readingStories:selected.map(publicStory),readingSeen:[]};
}
export const readingStory=(draft,question)=>draft?.readingStories?.find(s=>s.id===question?.storyId)||null;
