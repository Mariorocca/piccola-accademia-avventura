// Original self-paced beginner course. The keyboard hint follows the selected layout,
// while exercises use actual event.key characters and therefore work with both CH and IT.
export const TYPING_LESSONS=[
 {title:'Gli indici, F e J',skill:'Posizione di partenza',tip:'Cerca i piccoli rilievi sui tasti F e J. Appoggia gli indici e tieni le altre dita morbide sui tasti accanto.',lines:['fffjjj','fjfjffjj','jjffjffjfj']},
 {title:'Medio e anulare',skill:'D, K, S, L',tip:'Muovi solo il dito del tasto. Dopo ogni lettera, torna sulla fila di partenza.',lines:['ddkkddkk','ssllssll','fdsjklfjdksl']},
 {title:'La fila di casa',skill:'A, G, H e spazio',tip:'Usa il mignolo sinistro per A e gli indici per G e H. Lo spazio si preme con un pollice. Il mignolo destro riposa subito dopo L.',lines:['asdf jkl gh','faga jaha sala','galla asdfa halla']},
 {title:'Raggiungiamo la fila alta',skill:'E, R, U, I',tip:'Allunga gli indici su R e U e i medi su E e I. Torna sempre alla fila di casa.',lines:['frfr juju dede kiki','er ri ue ir','lira riga sera giura']},
 {title:'Ancora più in alto',skill:'T, O',tip:'T si raggiunge con l’indice sinistro; O con l’anulare destro. Non spostare tutta la mano.',lines:['ftft lolo toto','orto lato toro','il faro alto']},
 {title:'I mignoli esploratori',skill:'Q, W, P',tip:'Q e P sono ai lati della fila alta. Li raggiungono i mignoli. W usa l’anulare sinistro.',lines:['aqaq ppp swsw','qui la palla','qui puoi fare quattro passi']},
 {title:'La fila bassa',skill:'C, V, N, M',tip:'C usa il medio sinistro; V, N e M gli indici. Scendi e poi torna a riposo.',lines:['dc dc fv fv jn jm','cava mano cima nave','una nave va con calma']},
 {title:'Le ultime lettere',skill:'X, B, Y, Z',tip:'Osserva dove sono Y e Z sulla tua tastiera. X usa l’anulare sinistro e B l’indice sinistro.',lines:['sx sx fb fb yz zy','box zaino zebra yoga','la zebra va nel box']},
 {title:'Parole da campione',skill:'Tutto l’alfabeto',tip:'Prova a guardare lo schermo, non le mani. Scrivi lentamente e senza fretta.',lines:['calcio squadra pallone','ponte barca mappa viaggio','oggi faccio un bel gol']},
 {title:'Frasi e maiuscole',skill:'Maiusc, virgola e punto',tip:'Per una maiuscola, tieni premuto Maiusc con il mignolo della mano opposta e premi la lettera. Rilascia Maiusc dopo.',lines:['Ciao, Ethan.','Ryan gioca a calcio.','Jason guarda il mare.']},
 {title:'La fila dei numeri',skill:'Da 1 a 0',tip:'I tasti dei numeri si raggiungono con le stesse dita colorate. Torna alla fila di casa ogni volta.',lines:['12345 67890','10 dita e 5 stelle','La squadra ha 11 giocatori.']},
 {title:'Il diario del capitano',skill:'Ripasso finale',tip:'È una vera mini-scrittura! Fai una pausa se le mani sono stanche. Conta la precisione, non la velocità.',lines:['Oggi salpo con la mia nave.','Ho trovato 7 isole e 2 amici.','Scrivo con 10 dita, piano e bene.']}
];

export const FINGERS={
 lp:{hand:'sinistra',finger:'mignolo',color:'#c55467',soft:'#fbe5e9',home:'A'},
 lr:{hand:'sinistra',finger:'anulare',color:'#ac6c2c',soft:'#f7e7d3',home:'S'},
 lm:{hand:'sinistra',finger:'medio',color:'#478039',soft:'#e2efd9',home:'D'},
 li:{hand:'sinistra',finger:'indice',color:'#257c83',soft:'#d9f0ef',home:'F'},
 lt:{hand:'sinistra',finger:'pollice',color:'#8e6b26',soft:'#fff2c9',home:'Spazio'},
 rt:{hand:'destra',finger:'pollice',color:'#8e6b26',soft:'#fff2c9',home:'Spazio'},
 ri:{hand:'destra',finger:'indice',color:'#3165af',soft:'#dce9fd',home:'J'},
 rm:{hand:'destra',finger:'medio',color:'#7150a4',soft:'#ede3fa',home:'K'},
 rr:{hand:'destra',finger:'anulare',color:'#b3538f',soft:'#f8deef',home:'L'},
 rp:{hand:'destra',finger:'mignolo',color:'#9b5243',soft:'#f9e4d9',home:'Tasto dopo L'}
};
export const LAYOUTS={ch:{label:'Svizzera QWERTZ (CH)',top:'qwertzuiop',bottom:'yxcvbnm',afterL:'é / ö'},it:{label:'QWERTY (Italia / internazionale)',top:'qwertyuiop',bottom:'zxcvbnm',afterL:'ò / ;'}};
const numeric='1234567890',home='asdfghjkl';
const topF=['lp','lr','lm','li','li','ri','ri','rm','rr','rp'];
const homeF=['lp','lr','lm','li','li','ri','ri','rm','rr'];
const bottomF=['lp','lr','lm','li','li','ri','ri','rm','rr','rp'];
const make=(chars,fingers)=>[...chars].map((key,i)=>({key,label:key.toUpperCase(),finger:fingers[i]}));
export function keyboardRows(layout){
 const keys=LAYOUTS[layout]||LAYOUTS.ch;
 return [make(numeric,topF),make(keys.top,topF),[...make(home,homeF),{key:'right-home',label:keys.afterL,finger:'rp'}],[{key:'shift-left',label:'Maiusc',finger:'lp'},...make(keys.bottom+',.-',bottomF),{key:'shift-right',label:'Maiusc',finger:'rp'}],[{key:' ',label:'SPAZIO',finger:'lt'}]];
}
export function hintFor(key,layout){
 if(key===' ')return {finger:'lt',secondary:'rt',key:' ',label:'SPAZIO',message:'Premi la barra spaziatrice con un pollice.'};
 const lower=key?.toLowerCase(),entry=keyboardRows(layout).flat().find(e=>e.key===lower);
 if(!entry)return null;
 const cap=key!==lower&&/^[A-Z]$/.test(key);
 const shift=cap?(entry.finger[0]==='l'?'shift-right':'shift-left'):null;
 const f=FINGERS[entry.finger];
 return {finger:entry.finger,key:lower,label:key,shift,message:(cap?'Tieni premuto Maiusc con il mignolo '+(entry.finger[0]==='l'?'destro':'sinistro')+', poi usa il ':'Usa il ')+f.finger+' della mano '+f.hand+' per '+key+'.'};
}
const n=TYPING_LESSONS.length;
export const REQUIRED_ACCURACY=90;
export const freshDraft=()=>({line:0,pos:0,errors:0});
export function emptyTyping(){return {version:1,layout:'ch',passed:{},drafts:{}};}
export function lessonUnlocked(state,index){return Number.isInteger(index)&&index>=0&&index<n&&(index===0||Object.hasOwn(state.passed,index-1));}
export function acceptedCount(lesson,draft){return lesson.lines.slice(0,draft.line).reduce((sum,s)=>sum+s.length,0)+draft.pos;}
export function accuracy(lesson,draft){const correct=acceptedCount(lesson,draft),attempts=correct+draft.errors;return attempts?Math.floor(correct/attempts*100):100;}
export function lessonDone(lesson,draft){return draft.line>=lesson.lines.length;}
export function cloneTyping(raw){
 const state=emptyTyping();
 if(!raw||raw.version!==1)return state;
 if(Object.hasOwn(LAYOUTS,raw.layout))state.layout=raw.layout;
 for(let i=0;i<n;i++){
  if(!lessonUnlocked(state,i))break;
  const best=raw.passed?.[i];
  if(Number.isInteger(best)&&best>=REQUIRED_ACCURACY&&best<=100)state.passed[i]=best;
 }
 for(let i=0;i<n;i++){
  if(!lessonUnlocked(state,i))continue;
  const d=raw.drafts?.[i],len=TYPING_LESSONS[i].lines.length;
  if(!d||!Number.isInteger(d.line)||d.line<0||d.line>len||!Number.isInteger(d.pos)||d.pos<0||
    (d.line<len&&d.pos>=TYPING_LESSONS[i].lines[d.line].length)||(d.line===len&&d.pos!==0)||!Number.isInteger(d.errors)||d.errors<0)continue;
  state.drafts[i]={line:d.line,pos:d.pos,errors:Math.min(d.errors,9999)};
 }
 return state;
}
export function applyTypingKey(state,index,key){
 const lesson=TYPING_LESSONS[index],draft=state.drafts[index];
 if(!lesson||!lessonUnlocked(state,index)||!draft||lessonDone(lesson,draft)||typeof key!=='string'||key.length!==1)return {state,kind:'ignored'};
 const expected=lesson.lines[draft.line][draft.pos];
 if(key!==expected){return {kind:'wrong',state:{...state,drafts:{...state.drafts,[index]:{...draft,errors:Math.min(9999,draft.errors+1)}}}};}
 const next={...draft,pos:draft.pos+1};
 const endLine=next.pos===lesson.lines[next.line].length;
 if(endLine){next.line++;next.pos=0;}
 const end=lessonDone(lesson,next),score=accuracy(lesson,next);
 const passed=end&&score>=REQUIRED_ACCURACY?{...state.passed,[index]:Math.max(state.passed[index]||0,score)}:state.passed;
 return {kind:end?'finished':endLine?'line':'right',state:{...state,passed,drafts:{...state.drafts,[index]:next}}};
}
export function readTyping(key){try{return cloneTyping(JSON.parse(localStorage.getItem(key)||'null'));}catch{return emptyTyping();}}
