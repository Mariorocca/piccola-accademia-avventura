import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

const KEY = 'piccola-accademia-v1';
const subjects = [
  { id:'matematica', name:'Matematica', icon:'🔢', place:'Castello dei Numeri', color:'#f5c66b', unlockStars:0,
    questions:[
      {q:'Quanto fa 8 + 7?', a:['14','15','16'], ok:1, hint:'Parti da 8 e aggiungi 7.'},
      {q:'Quanto fa 23 − 9?', a:['12','14','16'], ok:1, hint:'Togli prima 3 per arrivare a 20, poi altri 6.'},
      {q:'Quale numero viene dopo 49?', a:['48','50','59'], ok:1, hint:'Dopo 49 viene il numero successivo.'},
      {q:'Hai 3 sacchetti con 4 biglie ciascuno. Quante biglie?', a:['7','12','16'], ok:1, hint:'Somma 4 + 4 + 4.'}
    ]},
  { id:'italiano', name:'Italiano', icon:'📚', place:'Biblioteca Incantata', color:'#e8a1a1', unlockStars:0,
    questions:[
      {q:'Qual è il plurale di “fiore”?',a:['fiori','fiore','fiore-i'],ok:0,hint:'La parola cambia la sua desinenza.'},
      {q:'Completa: “L’___ vola nel cielo”.',a:['uccello','uccella','uccelli'],ok:0,hint:'Serve un nome al singolare.'},
      {q:'Quale parola è un verbo?',a:['albero','correre','azzurro'],ok:1,hint:'Un verbo indica un’azione o uno stato.'},
      {q:'Qual è scritta correttamente?',a:['scuola','sq uola','scuolla'],ok:0,hint:'Si scrive con “scu”.'}
    ]},
  { id:'logica', name:'Logica', icon:'🧩', place:'Grotta degli Enigmi', color:'#b5a4df', unlockStars:1,
    questions:[
      {q:'Completa la sequenza: 2, 4, 6, __',a:['7','8','10'],ok:1,hint:'Ogni volta aggiungi 2.'},
      {q:'Quale elemento è diverso?',a:['mela','pera','sedia'],ok:2,hint:'Due sono frutti.'},
      {q:'Se oggi è martedì, che giorno sarà domani?',a:['lunedì','mercoledì','giovedì'],ok:1,hint:'Pensa al giorno che viene subito dopo.'},
      {q:'Luca è più alto di Mia. Mia è più alta di Teo. Chi è il più basso?',a:['Luca','Mia','Teo'],ok:2,hint:'Metti in ordine le tre persone.'}
    ]},
  { id:'geometria', name:'Geometria', icon:'📐', place:'Baia delle Forme', color:'#88c8d0', unlockStars:2,
    questions:[
      {q:'Quanti lati ha un triangolo?',a:['3','4','5'],ok:0,hint:'Il prefisso “tri” significa tre.'},
      {q:'Quale forma ha quattro lati uguali e quattro angoli retti?',a:['cerchio','quadrato','triangolo'],ok:1,hint:'È una forma con quattro lati uguali.'},
      {q:'Quante facce ha un cubo?',a:['4','6','8'],ok:1,hint:'Conta tutte le sue facce quadrate.'},
      {q:'Quale figura non ha angoli?',a:['cerchio','rettangolo','pentagono'],ok:0,hint:'Il suo bordo è tutto curvo.'}
    ]},
  { id:'geografia', name:'Geografia', icon:'🗺️', place:'Monte delle Mappe', color:'#a5c99c', unlockStars:3,
    questions:[
      {q:'In quale Paese si trova il Ticino?',a:['Italia','Svizzera','Francia'],ok:1,hint:'È uno dei cantoni della Confederazione.'},
      {q:'Qual è la capitale della Svizzera?',a:['Berna','Lugano','Zurigo'],ok:0,hint:'È una città del Canton Berna.'},
      {q:'Quale strumento indica il Nord?',a:['termometro','bussola','righello'],ok:1,hint:'Ha un ago magnetico.'},
      {q:'Dove nasce normalmente un fiume?',a:['alla sorgente','nel mare','nel deserto'],ok:0,hint:'Spesso nasce in montagna.'}
    ]},
  { id:'scienze', name:'Scienze e storia', icon:'🌱', place:'Foresta delle Scoperte', color:'#9cc7a2', unlockStars:4,
    questions:[
      {q:'Di che cosa hanno bisogno le piante per crescere?',a:['luce e acqua','solo sassi','caramelle'],ok:0,hint:'Pensa a ciò che ricevono dal sole e dal terreno.'},
      {q:'Quale animale è un mammifero?',a:['rana','delfino','trota'],ok:1,hint:'Anche se vive in mare, respira aria.'},
      {q:'Quale parte del corpo usiamo per respirare?',a:['polmoni','stomaco','ginocchia'],ok:0,hint:'Si trovano nel torace.'},
      {q:'Quale oggetto ci aiuta a conoscere il passato?',a:['reperto antico','telecomando nuovo','palla da tennis'],ok:0,hint:'Può essere trovato dagli archeologi.'}
    ]},
  { id:'inglese', name:'Inglese', icon:'🇬🇧', place:'Porto delle Lingue', color:'#91aee0', unlockStars:5,
    questions:[
      {q:'Come si dice “ciao” in inglese?',a:['Hello','Goodbye','Please'],ok:0,hint:'È il saluto più comune.'},
      {q:'Che colore significa “blue”?',a:['rosso','blu','verde'],ok:1,hint:'È il colore del cielo sereno.'},
      {q:'Come si dice “gatto”?',a:['dog','bird','cat'],ok:2,hint:'Inizia con la lettera C.'},
      {q:'Che numero è “five”?',a:['4','5','6'],ok:1,hint:'Viene dopo four.'}
    ]}
];
const places = ['🏰','📖','🕳️','🏖️','⛰️','🌳','⛵'];

function generateQuestions(s,round=0){
 const n=round+1, out=[];
 const add=(q,a,ok,h)=>{const correct=String(a[ok]);const options=[...new Set(a.map(String))];const fillers=['Nessuna delle altre','Tutte le risposte','Non si può sapere'];while(options.length<3)options.push(fillers[options.length-1]);options.splice(3);for(let i=options.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[options[i],options[j]]=[options[j],options[i]];}out.push({q,a:options,ok:options.indexOf(correct),hint:h});};
 const pick=(a,k)=>a[k%a.length];
 if(s.id==='matematica'){
  const a=7+(n*5)%35,b=2+(n*3)%18,t=2+n%8,m=3+(n*2)%9,x=15+(n*11)%70;
  add(`Quanto fa ${a} + ${b}?`,[`${a+b-1}`,`${a+b}`,`${a+b+2}`],1,'Aggiungi prima le unità, poi controlla il risultato.');
  add(`Quanto fa ${a+20} − ${b}?`,[`${a+20-b+1}`,`${a+20-b}`,`${a+20-b-2}`],1,'Togli una parte alla volta.');
  add(`Ci sono ${m} scatole con ${t} matite ciascuna. Quante matite?`,[`${m+t}`,`${m*t}`,`${m*t+t}`],1,'Somma lo stesso numero tante volte.');
  add(`Completa: ${x}, ${x+5}, __, ${x+15}`,[`${x+8}`,`${x+10}`,`${x+12}`],1,'La sequenza cresce sempre dello stesso numero.');
 }else if(s.id==='italiano'){
  const p=pick([['cane','cani','cane-i'],['fiore','fiori','fiore-i'],['libro','libri','libres'],['albero','alberi','albero-i'],['amico','amici','amicos']],n);
  const v=pick([['correre','tavolo','blu'],['dormire','gentile','matita'],['saltare','rosso','sedia']],n+1);
  const sp=pick([['scuola','scuolla','sq uola'],['acqua','aqua','acq ua'],['gnomo','niomo','gniomo'],['foglia','folia','follia']],n+2);
  const art=pick([['___ zaino','lo','la','il'],['___ amica','l’','il','lo'],['___ libri','i','la','lo']],n+3);
  add(`Qual è il plurale di “${p[0]}”?`,[p[2],p[1],p[0]],1,'Quando sono tanti, il nome cambia forma.');
  add('Quale parola indica un’azione?',[v[1],v[0],v[2]],1,'Un verbo racconta che cosa si fa.');
  add('Quale parola è scritta correttamente?',[sp[1],sp[0],sp[2]],1,'Osserva bene tutte le lettere.');
  add(`Completa: “${art[0]}”`,[art[2],art[1],art[3]],1,'Controlla genere e numero del nome.');
 }else if(s.id==='logica'){
  const x=1+(n*3)%15,step=2+n%5,days=['lunedì','martedì','mercoledì','giovedì','venerdì','sabato','domenica'],d=n%7;
  const odd=pick([['mela','pera','sedia'],['aquila','gatto','bicicletta'],['forchetta','cucchiaio','banana']],n);
  add(`Completa: ${x}, ${x+step}, ${x+2*step}, __`,[`${x+4*step}`,`${x+3*step}`,`${x+2*step+1}`],1,'Scopri di quanto aumenta ogni numero.');
  add('Quale elemento è diverso?',[odd[0],odd[2],odd[1]],1,'Due elementi appartengono allo stesso gruppo.');
  add(`Se oggi è ${days[d]}, che giorno sarà domani?`,[days[(d+2)%7],days[(d+1)%7],days[(d+6)%7]],1,'Segui l’ordine dei giorni.');
  add(`Lia ha ${x} figurine. Ne riceve ${step} in più. Quante ne ha?`,[`${x-step}`,`${x+step}`,`${x+step+1}`],1,'“In più” significa aggiungere.');
 }else if(s.id==='geometria'){
  const sides=3+n%4,names=['triangolo','quadrato','pentagono','esagono'];
  add(`Quanti lati ha un ${names[sides-3]}?`,[`${sides+1}`,`${sides}`,`${sides-1}`],1,'Conta i segmenti del contorno.');
  add('Quale figura ha quattro lati uguali e quattro angoli retti?',['rettangolo','quadrato','rombo'],1,'Ha quattro lati uguali e angoli retti.');
  add('Quante facce ha un cubo?',['4','6','8'],1,'Pensa a un dado.');
  add('Quale oggetto assomiglia a una sfera?',['scatola','palla','libro'],1,'È completamente rotondo.');
 }else if(s.id==='geografia'){
  const bank=[
   {q:'Il Ticino è un cantone di quale Paese?',a:['Italia','Svizzera','Francia'],ok:1,h:'Il Ticino è uno dei cantoni della Confederazione.'},
   {q:'Il lago Ceresio si trova vicino a quale città?',a:['Lugano','Bellinzona','Locarno'],ok:0,h:'Pensa alla città che si affaccia sul lago.'},
   {q:'Il Monte Ceneri si trova in quale cantone?',a:['Vallese','Ticino','Grigioni'],ok:1,h:'È un luogo che collega il Sopraceneri e il Sottoceneri.'},
   {q:'Qual è la capitale della Svizzera?',a:['Zurigo','Berna','Ginevra'],ok:1,h:'È la città federale.'},
   {q:'Quale strumento indica il Nord?',a:['termometro','bussola','righello'],ok:1,h:'Ha un ago magnetico.'},
   {q:'Dove nasce normalmente un fiume?',a:['alla sorgente','nel mare','nel deserto'],ok:0,h:'Spesso nasce in montagna.'},
   {q:'Quale direzione è opposta al Nord?',a:['Est','Ovest','Sud'],ok:2,h:'È il punto cardinale opposto.'},
   {q:'Quale lago si trova tra Locarno e Ascona?',a:['Lago Maggiore','Lago di Zurigo','Lago di Ginevra'],ok:0,h:'È il grande lago nella parte occidentale del Ticino.'},
   {q:'Quale città è la capitale del Canton Ticino?',a:['Lugano','Bellinzona','Mendrisio'],ok:1,h:'I suoi castelli sono famosi e patrimonio UNESCO.'}
  ];
  for(let j=0;j<4;j++){const geo=bank[(n*4+j-4)%bank.length];add(geo.q,geo.a,geo.ok,geo.h);} }else if(s.id==='scienze'){
  const p=pick([['luce e acqua','solo sabbia','caramelle'],['acqua e sole','plastica','solo buio'],['terra, acqua e luce','vetro','solo vento']],n);
  add('Di che cosa hanno bisogno molte piante per crescere?',[p[1],p[0],p[2]],1,'Pensa a ciò che ricevono dal sole e dal terreno.');
  add('Quale animale è un mammifero?',['rana','delfino','trota'],1,'Anche se vive in mare, respira aria.');
  add('Quale parte del corpo usiamo per respirare?',['polmoni','stomaco','ginocchia'],0,'Si trovano nel torace.');
  add('Quale oggetto ci aiuta a conoscere il passato?',['reperto antico','telecomando nuovo','palla'],0,'Gli archeologi studiano oggetti antichi.');
 }else{
  const g=pick([['ciao','Hello','Goodbye','Please'],['grazie','Thank you','Sorry','Good night'],['per favore','Please','Cat','Blue'],['buongiorno','Good morning','Goodbye','Dog']],n);
  const co=pick([['blue','blu','rosso','verde'],['green','verde','giallo','blu'],['red','rosso','nero','bianco'],['yellow','giallo','viola','marrone']],n+1);
  const an=pick([['gatto','cat','dog','bird'],['cane','dog','bird','fish'],['uccello','bird','fish','cat'],['pesce','fish','cat','dog']],n+2);
  const en=['one','two','three','four','five','six','seven','eight','nine'],num=1+(n%9);
  add(`Come si dice “${g[0]}” in inglese?`,[g[2],g[1],g[3]],1,'Pensa a una parola che usi ogni giorno.');
  add(`Che colore significa “${co[0]}”?`,[co[2],co[1],co[3]],1,'Collega la parola inglese al colore.');
  add(`Come si dice “${an[0]}” in inglese?`,[an[2],an[1],an[3]],1,'Ricorda il nome inglese dell’animale.');
  add(`Che numero è “${en[num-1]}”?`,[`${num+1}`,`${num}`,`${num===1?3:num-1}`],1,'Conta sulle dita e ricorda l’ordine.');
 }
 return out;
}

const defaultData = { completed:{}, rounds:{}, attempts:[], rewards:[], nickname:'Ethan', parentPin:'1239', lastVisit:null };
function loadData(){ try { const parsed=JSON.parse(localStorage.getItem(KEY)||'null'); if(!parsed||typeof parsed!=='object') return {...defaultData}; return {...defaultData,...parsed,completed:parsed.completed&&typeof parsed.completed==='object'?parsed.completed:{},rounds:parsed.rounds&&typeof parsed.rounds==='object'?parsed.rounds:{},attempts:Array.isArray(parsed.attempts)?parsed.attempts:[],rewards:Array.isArray(parsed.rewards)?parsed.rewards:[],parentPin:/^[0-9]{4,8}$/.test(String(parsed.parentPin??''))?String(parsed.parentPin):defaultData.parentPin}; } catch { return {...defaultData}; } }
function App(){
  const [data,setData]=useState(loadData);
  const [view,setView]=useState('isola');
  const [active,setActive]=useState(null);
  const [answers,setAnswers]=useState({});
  const [hintCounts,setHintCounts]=useState({});
  const [hintVisible,setHintVisible]=useState(null);
  const [hintEscalation,setHintEscalation]=useState(null);
  const [newPin,setNewPin]=useState('');
  const [confirmPin,setConfirmPin]=useState('');
  const [pinNotice,setPinNotice]=useState('');
  const [backupNotice,setBackupNotice]=useState('');
  const [feedback,setFeedback]=useState(false);
  const [parentOpen,setParentOpen]=useState(false);
  const [pin,setPin]=useState('');
  const [pinError,setPinError]=useState('');
  const [rewardText,setRewardText]=useState('');
  const [mascotMessage,setMascotMessage]=useState('Ciao Ethan! L’isola nasconde tante missioni. Da quale vuoi cominciare?');
  useEffect(()=>{ const next={...data,lastVisit:new Date().toISOString()}; try{localStorage.setItem(KEY,JSON.stringify(next));}catch{setBackupNotice('Il browser non è riuscito a salvare i progressi. Esporta una copia di sicurezza.');} },[data]);
  const totalStars=Object.values(data.completed).reduce((n,x)=>n+(x.stars||0),0);
  const totalDone=Object.keys(data.completed).length;
  const start=(s)=>{const round=data.rounds?.[s.id]||0;setActive({...s,questions:generateQuestions(s,round)});setAnswers({});setHintCounts({});setHintVisible(null);setHintEscalation(null);setFeedback(false);setView('quiz');};
  const finish=()=>{
    const s=active; const correct=s.questions.reduce((n,q,i)=>n+(answers[i]===q.ok?1:0),0);
    const pct=Math.round(correct/s.questions.length*100); const stars=pct>80?1:0;
    const prev=data.completed[s.id]||{best:0,stars:0};
    const result={best:Math.max(prev.best,pct),stars:Math.max(prev.stars,stars),last:pct};
    setData(d=>({...d,completed:{...d.completed,[s.id]:result},rounds:{...d.rounds,[s.id]:(d.rounds?.[s.id]||0)+1},attempts:[...d.attempts,{subject:s.name,correct,total:s.questions.length,pct,date:new Date().toISOString(),wrong:s.questions.filter((q,i)=>answers[i]!==q.ok).map(q=>q.q)}]}));
    setFeedback({correct,pct,stars});
  };
  const openParents=()=>{setPin('');setPinError('');setPinNotice('');setParentOpen(true);};
  const checkPin=()=>{if(pin===data.parentPin){setParentOpen(false);setView('genitori');}else setPinError('PIN non corretto. Riprova.');};
  const resetProgress=()=>{if(confirm('Vuoi davvero cancellare tutti i progressi di Ethan da questo dispositivo?')){setData(d=>({...defaultData,parentPin:d.parentPin}));setView('isola');}};
  const changePin=()=>{if(newPin.length<4||newPin.length>8||!/^[0-9]+$/.test(newPin)){setPinNotice('Il PIN deve contenere da 4 a 8 cifre.');return;}if(newPin!==confirmPin){setPinNotice('I due PIN non coincidono.');return;}setData(d=>({...d,parentPin:newPin}));setNewPin('');setConfirmPin('');setPinNotice('PIN aggiornato su questo dispositivo.');};
  const exportBackup=()=>{try{const payload={app:'piccola-accademia-avventura',schemaVersion:1,exportedAt:new Date().toISOString(),data:{...data,parentPin:undefined}};const blob=new Blob([JSON.stringify(payload,null,2)],{type:'application/json'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='piccola-accademia-backup-'+new Date().toISOString().slice(0,10)+'.json';document.body.appendChild(a);a.click();a.remove();URL.revokeObjectURL(url);setBackupNotice('Copia di sicurezza scaricata. Conservala in un posto sicuro.');}catch{setBackupNotice('Non è stato possibile creare la copia di sicurezza.');}};
  const importBackup=async(file)=>{if(!file)return;try{const payload=JSON.parse(await file.text());const d=payload?.data;if(payload?.app!=='piccola-accademia-avventura'||payload?.schemaVersion!==1||!d||typeof d!=='object'||!d.completed||!Array.isArray(d.attempts)||!Array.isArray(d.rewards))throw new Error('Formato non valido');setData({...defaultData,...d,completed:d.completed,rounds:d.rounds||{},attempts:d.attempts,rewards:d.rewards,parentPin:data.parentPin});setBackupNotice('Copia di sicurezza ripristinata correttamente.');}catch{setBackupNotice('File non valido. Scegli una copia esportata da questa Accademia.');}};

  return <div className="app-shell">
    <header className="topbar"><div className="brand"><span className="brand-mark">✦</span><div><strong>Piccola Accademia</strong><small>dell’Avventura</small></div></div><div className="top-actions"><span className="progress-pill">⭐ {totalStars} stelle</span><button className="parent-button" onClick={openParents}>Area genitori</button></div></header>
    <main>
      {view==='isola' && <><section className="welcome"><div><p className="eyebrow">LA TUA AVVENTURA TI ASPETTA</p><h1>Ciao {data.nickname}! 🌞</h1><p>Scegli una missione tra i luoghi che hai già scoperto. Ogni risposta giusta ti avvicina a nuove parti dell’isola.</p></div><div className="mascot" onClick={()=>setMascotMessage('Forza esploratore! Leggi con calma, prova e divertiti. Io sono qui per incoraggiarti!')} onKeyDown={e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();setMascotMessage('Forza esploratore! Leggi con calma, prova e divertiti. Io sono qui per incoraggiarti!');}}} role="button" tabIndex="0" aria-label="Chiedi incoraggiamento alla mascotte"><div className="mascot-head">⚽</div><div className="mascot-shirt">10</div><small>Il tuo compagno</small></div></section>
      <section className="map-panel"><div className="map-heading"><div><p className="eyebrow">MAPPA DELL’ISOLA</p><h2>Esplora e impara</h2></div><span className="map-note">Le zone si sbloccano con le stelle</span></div><div className="island-map" aria-label="Mappa illustrata dell’isola"><div className="sea-label">O C E A N O   D E L L E   I D E E</div><div className="ocean-current current-a"></div><div className="ocean-current current-b"></div><div className="island-shape"><div className="island-beach"></div><div className="island-mountain-range"><span>⛰️</span><span>🏔️</span><span>⛰️</span></div><div className="island-flower-field">🌼 🌸 🌼</div><div className="island-river"></div><div className="island-palms">🌴　🌴</div><div className="island-cove"></div><div className="island-hill hill-a"></div><div className="island-hill hill-b"></div><div className="island-lagoon"></div><div className="island-forest">🌲 🌳 🌲<br/>🌳 🌲 🌳</div><div className="island-waterfall">〰</div><div className="island-compass">N<br/>✦</div><div className="map-landmark volcano">🌋</div><div className="map-landmark ruins">🏛️</div><div className="map-landmark bridge">🌉</div><div className="map-landmark waterfall-pool">💧</div><div className="map-village">🏡 🏠</div><div className="map-path path-one"></div><div className="map-path path-two"></div></div><div className="map-decoration deco-boat">⛵</div><div className="map-decoration deco-cloud cloud-a">☁</div><div className="map-decoration deco-cloud cloud-b">☁</div><div className="map-decoration deco-birds">⌁ ⌁</div><div className="map-decoration deco-island-name">ISOLA DELLE MERAVIGLIE</div><div className="map-decoration deco-shell">🐚</div><div className="map-decoration deco-palm">🌴</div><div className="map-decoration deco-fish">🐠</div>{subjects.map((s,i)=>{const open=s.unlockStars<=totalStars;return <button key={s.id} className={'map-place place-'+i+(open?'':' locked')} onClick={()=>open?start(s):setMascotMessage('Questa zona è ancora avvolta dalla nebbia. Completa altre missioni per scoprirla!')}><span className="place-icon">{open?places[i]:'☁️'}</span><b>{open?s.place:'Zona misteriosa'}</b><small>{data.completed[s.id]?.stars?'⭐ Missione completata':open?'Missione disponibile':'Ancora da scoprire'}</small></button>})}</div></section>
      <section className="mission-section"><div className="section-heading"><div><p className="eyebrow">IL TUO PERCORSO</p><h2>Le missioni</h2></div><span>{totalDone} su {subjects.length} esplorate</span></div><div className="mission-grid">{subjects.map(s=>{const open=s.unlockStars<=totalStars;const done=data.completed[s.id];return <button key={s.id} className={'mission-card '+(!open?'disabled':'')} onClick={()=>open&&start(s)} disabled={!open}><span className="mission-icon" style={{background:s.color}}>{s.icon}</span><span className="mission-copy"><b>{s.name}</b><small>{open?s.place:'Da sbloccare'}</small></span><span className="mission-stars">{done?.stars?'⭐':'☆'}</span></button>})}</div></section>
      <div className="mascot-bubble"><span>🧭</span>{mascotMessage}</div></>}
      {view==='quiz'&&active&&<section className="quiz-panel"><button className="back-link" onClick={()=>setView('isola')}>← Torna all’isola</button><div className="quiz-title"><span className="mission-icon" style={{background:active.color}}>{active.icon}</span><div><p className="eyebrow">MISSIONE</p><h1>{active.name}</h1></div></div>{feedback===false?<><div className="quiz-progress">Sfida n. {(data.rounds?.[active.id]||0)+1} · 4 domande · {Object.keys(answers).length}/4</div>{active.questions.map((q,i)=><article className="question-card" key={i}><h3><span>{i+1}</span>{q.q}</h3><div className="answer-grid">{q.a.map((a,j)=><button key={j} className={'answer '+(answers[i]===j?'selected':'')} onClick={()=>setAnswers(x=>({...x,[i]:j}))}>{a}</button>)}</div>{(hintCounts[i]||0)<2?<button className="hint-link" onClick={()=>{setHintCounts(x=>({...x,[i]:(x[i]||0)+1}));setHintVisible(i);setHintEscalation(null);}}>💡 Chiedi un aiuto ({2-(hintCounts[i]||0)} disponibili)</button>:<button className="hint-link" onClick={()=>{setHintEscalation(i);setHintVisible(i);}}>🙋 Chiedi ancora aiuto</button>}{hintVisible===i&&(hintEscalation===i?<p className="hint-text">Hai già usato i due suggerimenti per questa domanda. È il momento di chiedere una mano a un genitore! ❤️</p>:<p className="hint-text">{(hintCounts[i]||0)===1?q.hint:'Rileggi la domanda con calma. Prova a dividere il problema in un piccolo passaggio alla volta.'}</p>)}</article>)}<button className="primary-button" disabled={Object.keys(answers).length!==4} onClick={finish}>Controlla le risposte ✨</button></>:<div className="result-card"><div className="result-icon">{feedback.stars?'🏆':'🌟'}</div><h2>{feedback.stars?'Missione superata!':'Bel tentativo, esploratore!'}</h2><p>Hai risposto correttamente a <b>{feedback.correct} domande su 4</b> ({feedback.pct}%).</p><div className="result-stars">{feedback.stars?'⭐ Hai conquistato una stella!':'Continua ad allenarti: la stella arriva con più dell’80%.'}</div><button className="primary-button" onClick={()=>start(subjects.find(x=>x.id===active.id))}>Nuova missione ✨</button><button className="back-link" onClick={()=>setView('isola')}>Torna all’isola</button></div>}</section>}
      {view==='genitori'&&<section className="parent-dashboard"><button className="back-link" onClick={()=>setView('isola')}>← Torna all’isola</button><p className="eyebrow">AREA RISERVATA</p><h1>Il diario dell’esploratore</h1><div className="stats-grid"><div><b>{totalStars}</b><small>Stelle conquistate</small></div><div><b>{totalDone}</b><small>Missioni completate</small></div><div><b>{data.attempts.length}</b><small>Tentativi registrati</small></div></div><h2>Progressi per materia</h2><div className="parent-list">{subjects.map(s=><div className="parent-row" key={s.id}><span>{s.icon} {s.name}</span><b>{data.completed[s.id]?data.completed[s.id].best+'%':'Non ancora svolta'}</b></div>)}</div><h2>Risposte da ripassare</h2>{data.attempts.length===0?<p>Non ci sono ancora tentativi registrati.</p>:<div className="attempt-list">{[...data.attempts].reverse().slice(0,12).map((a,i)=><div className="attempt" key={i}><b>{a.subject} · {a.pct}%</b><small>{new Date(a.date).toLocaleString('it-CH')}</small>{a.wrong.length>0&&<p>Da ripassare: {a.wrong.join(' · ')}</p>}</div>)}</div>}<h2>Piccole ricompense</h2><p>Le ricompense vengono decise e consegnate dai genitori.</p><div className="reward-form"><input value={rewardText} onChange={e=>setRewardText(e.target.value)} placeholder="Es. Scegliere un gioco in famiglia" /><button onClick={()=>{if(rewardText.trim()){setData(d=>({...d,rewards:[...d.rewards,{text:rewardText.trim(),date:new Date().toISOString()}]}));setRewardText('');}}}>Aggiungi</button></div>{data.rewards.map((r,i)=><div className="parent-row" key={i}>🎁 {r.text}</div>)}<details className="settings"><summary>Impostazioni genitori</summary><h3 className="settings-subtitle">Cambia PIN genitori</h3><div className="pin-change-form"><input type="password" inputMode="numeric" maxLength="8" value={newPin} onChange={e=>setNewPin(e.target.value.replace(/[^0-9]/g,'').slice(0,8))} placeholder="Nuovo PIN (4–8 cifre)" aria-label="Nuovo PIN"/><input type="password" inputMode="numeric" maxLength="8" value={confirmPin} onChange={e=>setConfirmPin(e.target.value.replace(/[^0-9]/g,'').slice(0,8))} placeholder="Conferma nuovo PIN" aria-label="Conferma nuovo PIN"/><button onClick={changePin}>Salva PIN</button></div>{pinNotice&&<p className="pin-notice" role="status">{pinNotice}</p>}<button className="danger-button" onClick={resetProgress}>Azzera i progressi su questo dispositivo</button><h3 className="settings-subtitle">Copia di sicurezza</h3><div className="backup-actions"><button type="button" onClick={exportBackup}>Esporta progressi</button><label className="backup-import">Ripristina da file<input type="file" accept="application/json,.json" onChange={e=>{importBackup(e.target.files?.[0]);e.target.value="";}}/></label></div>{backupNotice&&<p className="pin-notice" role="status">{backupNotice}</p>}<p className="fine-print">Il PIN viene salvato localmente in questo browser. Non è una protezione server-side. I progressi non si sincronizzano automaticamente tra dispositivi. Conserva una copia di sicurezza. Il PIN non viene incluso nel file di backup: dopo il ripristino resta quello già impostato su questo dispositivo.</p></details></section>}
    </main><footer>Un’avventura alla volta. Ogni scoperta è una conquista. 🌿</footer>
    {parentOpen&&<div className="modal-backdrop"><div className="pin-modal"><button className="modal-close" onClick={()=>setParentOpen(false)}>×</button><span className="lock-icon">🔐</span><h2>Area genitori</h2><p>Inserisci il PIN per vedere i progressi.</p><input type="password" inputMode="numeric" maxLength="8" value={pin} onChange={e=>setPin(e.target.value)} placeholder="PIN genitori" onKeyDown={e=>e.key==='Enter'&&checkPin()}/>{pinError&&<small className="error">{pinError}</small>}<button className="primary-button" onClick={checkPin}>Entra</button></div></div>}
  </div>
}
createRoot(document.getElementById('root')).render(<App/>);