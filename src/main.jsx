import React,{useEffect,useRef,useState} from 'react';
import {createRoot} from 'react-dom/client';
import {generateLevelQuestions,QUESTIONS_PER_MISSION,DIFFICULTIES,difficultyOf} from './questions.js';
import {privatePortrait} from './portrait.js';
import {englishLesson,englishWord,englishAudioPath} from './english.js';
import AnimatedGuide,{welcomeMessage,missionMessage} from './animated-guide.jsx';
import Tutorial from './tutorial.jsx';
import UsageTimer from './usage-timer.jsx';
import AdventureMap,{SeasonalThumb} from './adventure-map.jsx';
import Celebration from './celebration.jsx';
import {isWritten,answerPresent,answerCorrect,validQuestion,countAnswers,correctAnswer} from './answer.js';
import {storageKeys,LEGACY_PROGRESS_KEY} from './storage-keys.js';
import {generateReadingMission,readingStory} from './reading.js';
import {START_ISLANDS,hasStamp,stampIds,normalizePassport,passportAfterMission} from './passport.js';
import './style.css';
import ParentNonni,{updateOnlineParentPin} from './parent-nonni.jsx';
import FamilyAlbum,{AlbumButton,useProgressSync} from './family-album.jsx';
import LittleWorld,{FamilySelector} from './family.jsx';
import {FAMILY_PROFILES} from './family-profiles.js';

const TypingCourse=React.lazy(()=>import('./typing-course.jsx'));
const STORAGE=storageKeys(),KEY=STORAGE.progress;
const subjects=[
 {id:'matematica',name:'Matematica',icon:'🏰',place:'Castello dei Numeri',color:'#ffd57b',x:21,y:27},
 {id:'italiano',name:'Italiano',icon:'📚',place:'Biblioteca Incantata',color:'#f0a6ab',x:17,y:56},
 {id:'logica',name:'Logica',icon:'💎',place:'Grotta degli Enigmi',color:'#b6b0f9',x:49,y:52},
 {id:'geometria',name:'Geometria',icon:'⛺',place:'Isola delle Forme',color:'#8ce1eb',x:82,y:57},
 {id:'geografia',name:'Geografia',icon:'🏔️',place:'Monte delle Mappe',color:'#cce59a',x:76,y:29},
 {id:'scienze',name:'Scienze e storia',icon:'🌳',place:'Foresta delle Scoperte',color:'#a6d7a5',x:24,y:87},
 {id:'inglese',name:'Inglese',icon:'⛵',place:'Porto delle Lingue',color:'#a5caff',x:72,y:89}
];
const empty=()=>({completed:{},rounds:{},attempts:[],rewards:[],drafts:{},nickname:'Ethan',parentPin:'1239',lastVisit:null,guidePaused:false,passportUnlocked:[...START_ISLANDS],tutorialSeen:false,typingEnabled:false});
const own=(x)=>x&&typeof x==='object'&&!Array.isArray(x)?x:{};
function normalize(data){const {guideVoice:removedGuideVoice,...d}=own(data);const clean={...empty(),...d,completed:own(d.completed),rounds:own(d.rounds),drafts:own(d.drafts),attempts:Array.isArray(d.attempts)?d.attempts:[],rewards:Array.isArray(d.rewards)?d.rewards:[],parentPin:/^[0-9]{4,8}$/.test(String(d.parentPin??''))?String(d.parentPin):empty().parentPin,tutorialSeen:d.tutorialSeen===true,typingEnabled:d.typingEnabled===true};return {...clean,passportUnlocked:normalizePassport({...clean,passportUnlocked:d.passportUnlocked})};}
function load(){
 try{
  const current=localStorage.getItem(KEY);
  if(current!==null)return normalize(JSON.parse(current));
  // The clean launch resets learning progress, not a parent's chosen PIN.
  // Keep the old record intact; copy only a valid existing PIN, never attempts,
  // stars, drafts, rewards, unlocked islands, tutorial state or daily time.
  if(STORAGE.production){
   const pin=JSON.parse(localStorage.getItem(LEGACY_PROGRESS_KEY)||'null')?.parentPin;
   if(/^[0-9]{4,8}$/.test(String(pin??'')))return {...empty(),parentPin:String(pin)};
  }
  return empty();
 }catch{return empty()}
}
function validDraft(d){return d&&Array.isArray(d.questions)&&d.questions.length===QUESTIONS_PER_MISSION&&d.questions.every(validQuestion)&&d.answers&&typeof d.answers==='object'&&(d.mode!=='reading'||(Array.isArray(d.readingStories)&&d.readingStories.length===2&&d.readingStories.every(st=>st&&typeof st.id==='string'&&Array.isArray(st.paragraphs)&&typeof st.illustration==='string')&&d.questions.every(q=>d.readingStories.some(st=>st.id===q.storyId))));}
const award=(correct,total)=>correct/total>=.7;
const POINT_GOAL=300;
function EnglishVisual({visual,label,small=false}){
 if(!visual)return null;
 return <div className={'english-visual '+(small?'small':'')} role="img" aria-label={label||'Illustrazione'}>
  {visual.kind==='photo'?<img src={visual.src} alt={label||''} draggable="false"/>:visual.kind==='color'?<span className="color-swatch" style={{background:visual.value}}/>:visual.kind==='number'?<div className="number-dots">{Array.from({length:visual.value},(_,i)=><i key={i}/>)}</div>:<span className="english-emoji">{visual.value}</span>}
 </div>
}
const englishForms=(word,difficulty)=>difficulty==='medio'?[word.medium,word.mediumIt]:difficulty==='difficile'?[word.hard,word.hardIt]:[word.en,word.it];

const correctCount=a=>Math.min(10,Math.max(0,Number(a?.correct)||0));
const attemptPoints=a=>correctCount(a)*difficultyOf(a?.difficulty).multiplier;
const subjectAttempt=a=>a?.subjectId||subjects.find(s=>s.name===a?.subject)?.id;
function Journey({points,explored,onOpen,compact=false}){
 const pct=Math.min(100,points/POINT_GOAL*100),done=points>=POINT_GOAL&&explored===subjects.length;
 return <section className={'journey '+(compact?'compact':'')} aria-label="Il tuo percorso verso il traguardo">
  <div className="journey-head"><div><p className="eyebrow">IL TUO PERCORSO DA CAMPIONE</p><h2>{done?'🏆 Traguardo conquistato!':'Conquista il trofeo dell’arcipelago'}</h2></div><strong className="point-total">🪙 {points} <small>punti</small></strong></div>
  <div className="journey-meter" role="progressbar" aria-label="Punti verso il trofeo" aria-valuemin={0} aria-valuemax={POINT_GOAL} aria-valuenow={Math.min(points,POINT_GOAL)}><div style={{width:pct+'%'}}/></div>
  <div className="journey-milestones"><span>0 · Partenza</span><span>100</span><span>200</span><span>300 · 🏆</span></div>
  <p className="journey-goal">Traguardo: 300 punti e tutte le 7 isole esplorate.</p><div className="journey-foot"><span>{points<POINT_GOAL?`Ti mancano ${POINT_GOAL-points} punti!`:'Hai raggiunto il traguardo dei punti!'} <b>· {explored}/7 isole esplorate</b></span>{onOpen&&<button className="secondary-button" onClick={onOpen}>📊 I miei progressi</button>}</div>
 </section>
}

function Passport({data,onProgress,onEnglish,compact=false}){
 const stamps=stampIds(data),unlocked=normalizePassport(data),next=subjects.find(s=>!unlocked.includes(s.id)),all=stamps.length===subjects.length;
 return <section className={'passport-panel '+(compact?'compact':'')} aria-label="Passaporto dell’esploratore">
  <div className="passport-heading"><div><p className="eyebrow">🛂 IL TUO PASSAPORTO</p><h2>{all?'Passaporto completato!':'Passaporto dell’esploratore'}</h2></div><div className="passport-total"><strong>{stamps.length}/7</strong><small>TIMBRI</small></div></div>
  <p>La prima missione superata in ogni materia ti regala un timbro. Ogni nuovo timbro apre un’isola ancora chiusa!</p>
  <div className="passport-stamps">{subjects.map(s=>{const earned=stamps.includes(s.id),available=unlocked.includes(s.id);return <div key={s.id} className={'passport-stamp '+(earned?'earned':available?'available':'locked')} aria-label={s.name+': '+(earned?'timbro conquistato':available?'da conquistare':'isola chiusa')}><div className="stamp-seal" style={{'--stamp-accent':s.color}}><span>{s.icon}</span><b>{earned?'✓':available?'☆':'🔒'}</b></div><small>{s.name}</small></div>})}</div>
  <div className="passport-next" aria-live="polite">{next?<><span>🗺️ Prossima isola: <b>{next.name}</b></span><small>Conquista un timbro in una materia diversa.</small></>:<span>{all?'🎉 Hai collezionato tutti e sette i timbri!':'🎉 Tutte le isole sono aperte. Completa i timbri che ti mancano!'}</span>}</div>
  <div className="passport-actions">{onProgress&&<button className="secondary-button" onClick={onProgress}>📊 Apri i miei progressi</button>}{onEnglish&&<button className="secondary-button english-preview-button" onClick={onEnglish}>🔊 Prime parole inglesi</button>}</div>
 </section>
}

function StoryCard({story,compact=false}){
 if(!story)return null;
 return <article className={'reading-story '+(compact?'compact':'')}>
  <div className="reading-illustration"><img src={story.illustration} alt={'Illustrazione: '+story.title} draggable="false"/><span>{story.theme}</span></div>
  <div className="reading-copy"><p className="eyebrow">STORIA VERA · ILLUSTRAZIONE ORIGINALE</p><h2>{story.title}</h2>{story.paragraphs.map((paragraph,i)=><p key={i}>{paragraph}</p>)}</div>
 </article>
}

function App({onExit}){
 const [data,setData]=useState(load),[view,setView]=useState('isola'),[active,setActive]=useState(null),[result,setResult]=useState(null);
 const [italianMode,setItalianMode]=useState('exercises'),[lastPort,setLastPort]=useState('harbor');
 const [timerLocked,setTimerLocked]=useState(false),[timeRequest,setTimeRequest]=useState(0),[celebration,setCelebration]=useState(null);
 const [tutorialOpen,setTutorialOpen]=useState(()=>!data.tutorialSeen),[englishPreviewIndex,setEnglishPreviewIndex]=useState(0);
 const [portrait,setPortrait]=useState(null),[parentOpen,setParentOpen]=useState(false),[pin,setPin]=useState(''),[pinError,setPinError]=useState(''),[newPin,setNewPin]=useState(''),[confirmPin,setConfirmPin]=useState(''),[notice,setNotice]=useState(''),[reward,setReward]=useState(''),[speech,setSpeech]=useState(''),[showHelp,setShowHelp]=useState(false);
 const finishLock=useRef(false);
 const englishPlayer=useRef(null);
 useEffect(()=>()=>{try{englishPlayer.current?.pause();window.speechSynthesis?.cancel()}catch{}},[]);
 useEffect(()=>{if(timerLocked){stopEnglish();setShowHelp(false);setParentOpen(false);setCelebration(null);}},[timerLocked]);
 const [guideEvent,setGuideEvent]=useState(()=>({id:1,kind:'greet',text:welcomeMessage(data.nickname,Boolean(data.lastVisit))}));
 const reactGuide=(kind,text)=>setGuideEvent(e=>({id:e.id+1,kind,text}));
 useEffect(()=>{let hiddenAt=0,lastGreeting=0;
  const greetReturn=()=>{if(Date.now()-lastGreeting<5000)return;lastGreeting=Date.now();setGuideEvent(e=>({id:e.id+1,kind:'greet',text:welcomeMessage(data.nickname,true)}));};
  const onVisibility=()=>{if(document.hidden)hiddenAt=Date.now();else if(hiddenAt&&Date.now()-hiddenAt>=20000){hiddenAt=0;greetReturn();}};
  const onPageShow=e=>{if(e.persisted)greetReturn();};
  document.addEventListener('visibilitychange',onVisibility);window.addEventListener('pageshow',onPageShow);
  return()=>{document.removeEventListener('visibilitychange',onVisibility);window.removeEventListener('pageshow',onPageShow);};
 },[data.nickname]);
 useEffect(()=>{let url;let cancel=false;privatePortrait().then(x=>{url=x;if(x&&!cancel)setPortrait(x);else if(x)URL.revokeObjectURL(x);});return()=>{cancel=true;if(url)URL.revokeObjectURL(url);};},[]);
 useEffect(()=>{try{localStorage.setItem(KEY,JSON.stringify({...data,lastVisit:new Date().toISOString()}))}catch{setNotice('Il browser non è riuscito a salvare. Esporta una copia di sicurezza.');}},[data]);
 useProgressSync('ethan',data);
 const stars=Object.values(data.completed).reduce((n,x)=>n+Math.max(0,Number(x?.stars)||0),0), explored=subjects.filter(s=>data.completed[s.id]).length;
 const unlocked=normalizePassport(data),stamps=stampIds(data),nextIsland=subjects.find(s=>!unlocked.includes(s.id));
 const subject=subjects.find(s=>s.id===active),isReading=active==='italiano'&&italianMode==='reading',draftKey=isReading?'italiano-lettura':active,draft=data.drafts[draftKey],open=s=>unlocked.includes(s.id);
 const hasDraft=s=>validDraft(data.drafts[s.id])||(s.id==='italiano'&&validDraft(data.drafts['italiano-lettura']));
 const previewWords=['rabbit','dog','cat'].map(englishWord),previewWord=previewWords[englishPreviewIndex];
 const points=data.attempts.reduce((n,a)=>n+attemptPoints(a),0);
 const isEnglish=active==='inglese',lesson=isEnglish&&validDraft(draft)?englishLesson(draft.questions):[],lessonIndex=Math.max(0,Math.min(lesson.length-1,Number(draft?.lessonIndex)||0)),lessonCard=lesson[lessonIndex];
 const maxHints=isEnglish?4:2;
 const go=(next)=>{setView(next);setSpeech('');setShowHelp(false);stopEnglish();window.scrollTo({top:0,behavior:'instant'});};
 const openTutorial=()=>{stopEnglish();setTutorialOpen(true);};
 const closeTutorial=()=>{setTutorialOpen(false);setData(d=>({...d,tutorialSeen:true}));reactGuide('greet','Pronto, campione! Scegli la tua prossima missione.');};
 const openEnglishPreview=()=>{setEnglishPreviewIndex(0);go('english-preview');reactGuide('encourage','Prova le tue prime parole inglesi. Nessuna missione, nessun punteggio!');};
 function lockedMessage(s){return s.id===nextIsland?.id?`Quest’isola si apre con il prossimo timbro: supera una missione in una materia senza timbro!`:`Continua a esplorare, campione! La prossima isola da aprire è ${nextIsland?.name||s.name}.`;}
 const updateDraft=fn=>setData(d=>({...d,drafts:{...d.drafts,[draftKey]:fn(d.drafts[draftKey])}}));
 function start(s,mode){if(!s||!open(s))return;finishLock.current=false;setActive(s.id);setItalianMode(mode==='reading'||(s.id==='italiano'&&mode===undefined&&!validDraft(data.drafts.italiano)&&validDraft(data.drafts['italiano-lettura']))?'reading':'exercises');setResult(null);go('difficulty');reactGuide('greet','Scegli la tua sfida, campione!');}
 function beginLevel(level){if(!subject||!open(subject)||!DIFFICULTIES.some(x=>x.id===level))return;finishLock.current=false;
  setData(d=>{if(validDraft(d.drafts[draftKey]))return d;
   const previous=d.attempts.filter(a=>subjectAttempt(a)===subject.id&&(isReading?a.mode==='reading':a.mode!=='reading')),round=previous.filter(a=>difficultyOf(a.difficulty).id===level).length;
   const content=isReading?generateReadingMission(level,previous):{questions:generateLevelQuestions(subject.id,level,round,previous.at(-1)?.questions||[],previous.flatMap(a=>Array.isArray(a.questions)?a.questions:[]))};
   return {...d,drafts:{...d.drafts,[draftKey]:{...content,answers:{},hints:{},index:0,difficulty:level,...(isReading?{mode:'reading'}:{}),...(subject.id==='inglese'?{lessonIndex:0,lessonSeen:false}:{})}}};
  });go(isReading?'reading':subject.id==='inglese'?'english-lesson':'quiz');reactGuide('encourage',isReading?'Leggi con calma e scopri una storia!':subject.id==='inglese'?'Guarda, ascolta e ripeti. Impariamo insieme!':'Forza, campione! Una domanda alla volta.');
 }
 function resume(){if(validDraft(draft)){finishLock.current=false;go(isReading&&!draft.readingSeen?.includes(draft.questions[draft.index]?.storyId)?'reading':isEnglish&&lesson.length&&!draft.lessonSeen?'english-lesson':'quiz');reactGuide('encourage','Eccoci di nuovo! Ripartiamo da dove eri arrivato.');}}
 function beginReadingQuiz(){const story=readingStory(draft,draft?.questions[draft.index]);if(!story)return;updateDraft(d=>({...d,readingSeen:[...new Set([...(d.readingSeen||[]),story.id])]}));go('quiz');}

 function stopEnglish(){
  const old=englishPlayer.current;englishPlayer.current=null;
  try{old?.pause();}catch{}
  try{window.speechSynthesis?.cancel();}catch{}
 }
 function speechEnglishFallback(phrase){
  try{if(!window.speechSynthesis||!window.SpeechSynthesisUtterance)throw Error('audio');
   const u=new window.SpeechSynthesisUtterance(phrase);u.lang='en-GB';u.rate=.74;
   const voices=window.speechSynthesis.getVoices?.()||[],voice=voices.find(v=>v.localService&&/^en[-_]GB/i.test(v.lang))||voices.find(v=>v.localService&&/^en/i.test(v.lang));if(voice)u.voice=voice;
   u.onerror=event=>{if(event.error!=='canceled'&&event.error!=='interrupted'){setSpeech('Audio non disponibile. Puoi leggere e ripetere con un genitore.');setShowHelp(true);}};
   window.speechSynthesis.speak(u);
  }catch{setSpeech('Audio non disponibile. Puoi leggere e ripetere con un genitore.');setShowHelp(true);}
 }
 function speakEnglish(phrase){
  if(!phrase)return;stopEnglish();
  const clip=englishAudioPath(phrase);
  if(!clip||typeof window.Audio!=='function'){speechEnglishFallback(phrase);return;}
  try{
   const audio=new window.Audio(clip);englishPlayer.current=audio;audio.preload='auto';let failed=false;
   const fallback=()=>{if(failed||englishPlayer.current!==audio)return;failed=true;englishPlayer.current=null;speechEnglishFallback(phrase);};
   audio.addEventListener('error',fallback,{once:true});
   Promise.resolve(audio.play()).catch(fallback);
  }catch{speechEnglishFallback(phrase);}
 }
 function lessonNavigate(i){stopEnglish();updateDraft(d=>({...d,lessonIndex:Math.max(0,Math.min(lesson.length-1,i))}));setSpeech('');setShowHelp(false);}
 function beginEnglishQuiz(){updateDraft(d=>({...d,lessonSeen:true}));go('quiz');reactGuide('encourage','Bravo! Ora proviamo le parole insieme.');}
 function reviewEnglish(){updateDraft(d=>({...d,lessonIndex:0}));go('english-lesson');}

 const choose=value=>{if(!validDraft(draft))return;const i=draft.index,q=draft.questions[i];
  if(isWritten(q)?typeof value!=='string':!answerPresent(q,value))return;
  updateDraft(d=>{const answers={...d.answers};if(isWritten(q)&&!value.trim())delete answers[i];else answers[i]=isWritten(q)?value.slice(0,100):value;return {...d,answers};});
  setShowHelp(false);setSpeech('');
 };
 const navigateQuestion=i=>{const target=Math.max(0,Math.min(QUESTIONS_PER_MISSION-1,i));stopEnglish();updateDraft(d=>({...d,index:target}));setSpeech('');setShowHelp(false);
  if(isReading){const id=draft?.questions[target]?.storyId,seen=draft?.readingSeen?.includes(id);if(!seen){go('reading');}else if(view==='reading'){go('quiz');}}
 };
 function help(){let message;
 if(view==='quiz'&&validDraft(draft)){const i=draft.index,n=draft.hints?.[i]||0,q=draft.questions[i];
  if(n>=maxHints)message=`Hai usato i ${maxHints} aiuti. ${isEnglish?'Puoi rivedere le parole con calma.':'Chiedi una mano a un genitore, campione! ❤️'}`;
  else{updateDraft(d=>({...d,hints:{...d.hints,[i]:n+1}}));
   if(isEnglish){message=n===0?q.hint:q.extraHints?.[n-1]||(n===1?'Leggi lentamente le parole.':n===2?'Ripensa a ciò che hai appena imparato.':`La risposta corretta è: ${q.a[q.ok]}.`);if(n===2&&q.englishText){speakEnglish(q.englishText);}}
   else message=n===0?q.hint:isWritten(q)?'Prenditi il tuo tempo. Rileggi la domanda e poi controlla quello che hai scritto.':'Prenditi il tuo tempo. Leggi la domanda ad alta voce e prova a escludere le risposte che non tornano.';
  }
 }else message=view==='reading'?'Leggi un pezzetto alla volta. Puoi tornare a rileggere il testo mentre rispondi.':(view==='english-lesson'||view==='english-preview')?'Non devi sapere già l’inglese! Guarda l’immagine, ascolta la parola e prova a ripeterla.':view==='result'?'Ogni allenamento ti rende più forte! Guarda le soluzioni, poi riparti.':(view==='solutions'||view==='history-solutions')?'Gli errori sono occasioni per migliorare. Forza, campione!':'Scegli la difficoltà: guadagni 1, 2 o 3 punti per risposta giusta. A 7 risposte giuste conquisti una stella; la prima di ogni materia vale anche un timbro!';
 setSpeech(message);setShowHelp(true);reactGuide('hint',null);}
 function finish(){if(finishLock.current||!validDraft(draft)||draft.questions.some((q,i)=>!answerPresent(q,draft.answers[i])))return;finishLock.current=true;
  const correct=draft.questions.reduce((n,q,i)=>n+(answerCorrect(q,draft.answers[i])?1:0),0), total=draft.questions.length,pct=Math.round(correct/total*100),won=award(correct,total);
  const difficulty=difficultyOf(draft.difficulty).id;
  const passport=passportAfterMission(data,active,won);
  const earnedPoints=correct*difficultyOf(difficulty).multiplier;
  const beforeTrophy=points>=POINT_GOAL&&explored===subjects.length;
  const afterTrophy=points+earnedPoints>=POINT_GOAL&&(explored+(data.completed[active]?0:1))===subjects.length;
  const attempt={difficulty,points:correct*difficultyOf(difficulty).multiplier,id:`${active}-${data.rounds[active]||0}`,subject:subject.name,subjectId:active,correct,total,pct,date:new Date().toISOString(),wrong:draft.questions.filter((q,i)=>!answerCorrect(q,draft.answers[i])).map(q=>q.q),questions:draft.questions,answers:draft.answers,...(isReading?{mode:'reading',readingStories:draft.readingStories}:{}),won,newStamp:passport.newStamp,unlockedIsland:passport.unlockedIsland};
  setData(d=>{const previous=d.completed[active]||{best:0,stars:0},drafts={...d.drafts};delete drafts[draftKey];return {...d,passportUnlocked:passport.passportUnlocked,drafts,completed:{...d.completed,[active]:{best:Math.max(previous.best||0,pct),stars:(Math.max(0,Number(previous.stars)||0))+(won?1:0),last:pct}},rounds:{...d.rounds,[active]:(d.rounds[active]||0)+1},attempts:[...d.attempts,attempt]};});setResult(attempt);go('result');
  if(!timerLocked&&(won||(!beforeTrophy&&afterTrophy))){
   const trophy=!beforeTrophy&&afterTrophy,opened=subjects.find(s=>s.id===passport.unlockedIsland);
   setCelebration({id:attempt.id+'-'+attempt.date,variant:trophy?'bicycle':'siu',title:trophy?'Trofeo dell’arcipelago conquistato!':opened?'Nuova isola sbloccata!':passport.newStamp?'Nuovo timbro conquistato!':'Missione superata!',subtitle:trophy?'300 punti e tutte le isole esplorate!':opened?opened.name+' · '+correct+'/10':passport.newStamp?subject.name+' · '+correct+'/10':correct+'/10 · +'+earnedPoints+' punti'});
  }
  reactGuide(won?'cheer':'encourage',passport.newStamp?(passport.unlockedIsland?`Fantastico, ${data.nickname}! Nuovo timbro! Hai aperto ${subjects.find(s=>s.id===passport.unlockedIsland)?.name}!`:`Grande, ${data.nickname}! Un altro timbro nel passaporto!`):missionMessage(data.nickname,won,attempt.points));
 }
 function openParents(){setPin('');setPinError('');setParentOpen(true);}
 function checkPin(){if(pin===data.parentPin){setParentOpen(false);go('genitori');}else setPinError('PIN non corretto.');}
 async function changePin(){if(!/^[0-9]{4,8}$/.test(newPin)||newPin!==confirmPin){setNotice('Inserisci lo stesso PIN di 4–8 cifre in entrambi i campi.');return;}try{await updateOnlineParentPin(data.parentPin,newPin);setData(d=>({...d,parentPin:newPin}));setNewPin('');setConfirmPin('');setNotice('PIN aggiornato.');}catch(e){setNotice(e.message||'PIN non aggiornato. Riprova.');}}
 function exportBackup(){const payload={app:'piccola-accademia-avventura',schemaVersion:1,exportedAt:new Date().toISOString(),data:{...data,parentPin:undefined}};const url=URL.createObjectURL(new Blob([JSON.stringify(payload)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download='piccola-accademia-backup.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);setNotice('Backup scaricato.');}
 async function importBackup(file){if(!file)return;try{const p=JSON.parse(await file.text());if(p.app!=='piccola-accademia-avventura'||p.schemaVersion!==1||!p.data||!Array.isArray(p.data.attempts))throw Error();setData(normalize({...p.data,parentPin:data.parentPin}));setNotice('Backup ripristinato.');}catch{setNotice('File non valido.');}}
 const question=validDraft(draft)?draft.questions[draft.index]:null, answered=validDraft(draft)?countAnswers(draft):0,passage=isReading?readingStory(draft,question):null;
 return <div className="app-shell" data-profile="ethan">
 <div className="family-switch-row"><button className="family-back" aria-label="Cambia bambino" onClick={onExit}>🏠 Cambia bambino</button></div>
 <header className="topbar"><button className="brand" onClick={()=>go('isola')}><span className="brand-mark">🧭</span><span><strong>Piccola Accademia</strong><small>dell’Avventura</small></span></button><div className="top-actions"><UsageTimer parentPin={data.parentPin} request={timeRequest} onLockedChange={setTimerLocked} onExit={onExit}/><button className="progress-pill" onClick={()=>go('progress')}>⭐ {stars} <span className="top-points">· 🪙 {points} pt</span></button><button className="rules-button" onClick={openTutorial} aria-label="Rivedi le regole">❔ <span>Regole</span></button><button className="parent-button" onClick={openParents}>🔒 Genitori</button></div></header>
 <AnimatedGuide onHelp={help} event={guideEvent} view={view} helpText={speech} helpVisible={showHelp} onCloseHelp={()=>setShowHelp(false)} paused={data.guidePaused===true} onPauseChange={v=>setData(d=>({...d,guidePaused:v}))}/>
 <main>
 {view==='isola'&&<>
 <section className="welcome adventure-welcome"><div className="hero-copy"><p className="eyebrow">L’ARCIPELAGO TI ASPETTA</p><h1>Ciao <em>{data.nickname}!</em></h1><p>Pronto, campione? Dieci domande, stelle da conquistare e timbri per esplorare nuove isole.</p><div className="hero-badges"><span>⚽ Allena la mente</span><span>⭐ 7/10 per vincere</span></div></div><div className="hero-portrait">{portrait?<img src={portrait} alt="Ethan, protagonista dell’avventura" />:<div className="portrait-placeholder"><span>⚽</span><b>IL CAMPIONE</b></div>}<span className="portrait-ribbon">CAPITANO ETHAN</span></div></section>
 <AdventureMap subjects={subjects} unlocked={unlocked} isOpen={open} hasStamp={s=>hasStamp(data,s.id)} hasDraft={hasDraft} nextIsland={nextIsland} paused={data.guidePaused===true} locked={timerLocked||tutorialOpen||parentOpen} onLocked={s=>{setSpeech(lockedMessage(s));setShowHelp(true);reactGuide('hint',null)}} onArrive={s=>{if(s.id==='dattilografia'){if(data.typingEnabled&&!timerLocked)go('typing');}else start(s)}} typingEnabled={data.typingEnabled===true} onTypingLocked={()=>{setSpeech('Questa isola si può aprire soltanto nell’Area genitori, con il PIN.');setShowHelp(true);reactGuide('hint',null)}} lastPort={lastPort} onPort={setLastPort}/>
 <Journey points={points} explored={explored} onOpen={()=>go('progress')}/>
 <AlbumButton onClick={()=>go('nonni')} locked={timerLocked}/>
 <Passport data={data} onEnglish={openEnglishPreview}/>
 <section className="mission-section"><div className="section-heading"><div><p className="eyebrow">IL TUO PERCORSO</p><h2>Le missioni</h2></div><span>{explored}/7 provate</span></div><div className="mission-grid">{subjects.map(s=><button className={'mission-card '+(!open(s)?'disabled':'')} key={s.id} disabled={!open(s)} onClick={()=>start(s)}><span className="mission-icon landmark" style={{'--accent':s.color}}><SeasonalThumb subject={s}/>{!open(s)&&<span className="landmark-lock" aria-hidden="true">🔒</span>}</span><span className="mission-copy"><b>{s.name}</b><small>{!open(s)?(s.id===nextIsland?.id?'Al prossimo timbro':'Da scoprire'):hasDraft(s)?'Riprendi la missione':s.place}</small></span><span className="mission-stars">{data.completed[s.id]?.stars?'⭐ '+data.completed[s.id].stars:'›'}</span></button>)}</div></section></>}
 {view==='typing'&&data.typingEnabled===true&&<React.Suspense fallback={<p role="status" className="quiz-panel">Prepariamo la tastiera…</p>}><TypingCourse locked={timerLocked} storageKey={KEY+'-typing-v1'} onBack={()=>go('isola')}/></React.Suspense>}
 {view==='nonni'&&<FamilyAlbum onBack={()=>go('isola')} locked={timerLocked}/>}
 {view==='difficulty'&&subject&&<section className="quiz-panel level-panel"><button className="back-link" onClick={()=>go('isola')}>← Torna all’arcipelago</button><div className="level-banner"><SeasonalThumb subject={subject}/><div><p className="eyebrow">{subject.place}</p><h1>{subject.name}</h1><p>{isEnglish?'Il tuo primo viaggio in inglese. Non devi sapere già niente!':isReading?'Leggi storie vere, brevi e illustrate.':'Preparati alla prossima missione!'}</p></div></div>
 {active==='italiano'&&<div className="italian-mode-switch" aria-label="Scegli l’attività di Italiano"><button className={'italian-mode '+(!isReading?'selected':'')} aria-pressed={!isReading} onClick={()=>setItalianMode('exercises')}><span>✍️</span><div><b>Esercizi di italiano</b><small>{validDraft(data.drafts.italiano)?'Missione salvata':'Parole, grammatica e ortografia'}</small></div></button><button className={'italian-mode '+(isReading?'selected':'')} aria-pressed={isReading} onClick={()=>setItalianMode('reading')}><span>📖</span><div><b>Lettura</b><small>{validDraft(data.drafts['italiano-lettura'])?'Lettura salvata':'Calcio, auto e scoperte'}</small></div></button></div>}
 {validDraft(draft)?<div className="resume-card"><h2>Missione in corso</h2><p>{difficultyOf(draft.difficulty).label} · {countAnswers(draft)}/10 risposte salvate. Riprendi esattamente da dove eri arrivato.</p><button className="primary-button" onClick={resume}>Riprendi la missione →</button></div>:<><h2>Scegli la difficoltà</h2><p className="curriculum-label">{isEnglish?'Inglese: primi passi, attività extra':'Seconda elementare · primo ciclo (Canton Ticino)'}</p><p className="level-intro">{isReading?'Leggi due storie illustrate, poi rispondi a 5 domande per ciascuna. Puoi rileggere il testo quando vuoi. Con 7/10 conquisti una stella.':isEnglish?'Prima impari cinque parole con immagini e pronuncia, poi giochi con dieci domande. Puoi usare quattro aiuti per domanda e ripassare quando vuoi.':'Dieci domande, alcune da scegliere e altre da scrivere. Con almeno 7 risposte giuste guadagni una stella; la prima di ogni materia vale un timbro.'}</p><div className="level-grid">{DIFFICULTIES.map(l=><button className={'level-card '+l.id} key={l.id} onClick={()=>beginLevel(l.id)}><span className="level-medal">{l.icon}</span><strong>{l.label}</strong><span>{isReading?({facile:'Trova le informazioni nel testo.',medio:'Ricorda e collega ciò che hai letto.',difficile:'Ragiona sul significato della storia.'}[l.id]):isEnglish?({facile:'Le tue prime parole, una alla volta.',medio:'Parole dentro frasi molto semplici.',difficile:'Piccole frasi da ascoltare e capire.'}[l.id]):l.description}</span><b>🪙 {l.multiplier} {l.multiplier===1?'punto':'punti'} per risposta</b><small>Fino a {l.multiplier*10} punti</small><span className="level-cta">Inizia →</span></button>)}</div></>}
 </section>}
 {view==='progress'&&<section className="parent-dashboard learner-progress"><button className="back-link" onClick={()=>go('isola')}>← Torna all’arcipelago</button><p className="eyebrow">DIARIO DEL CAMPIONE</p><h1>I miei progressi</h1><Journey points={points} explored={explored} compact/><Passport data={data} compact onEnglish={openEnglishPreview}/><div className="stats-grid"><div><b>{points}</b><small>🪙 Punti conquistati</small></div><div><b>{stars}</b><small>⭐ Stelle</small></div><div><b>{data.attempts.length}</b><small>Missioni completate</small></div></div><h2>Le tue isole</h2><div className="learner-islands">{subjects.map(s=>{const attempts=data.attempts.filter(a=>subjectAttempt(a)===s.id),best=data.completed[s.id]?.best||0,earned=attempts.reduce((n,a)=>n+attemptPoints(a),0);return <div className={'learner-island '+(!open(s)?'unavailable':'')} key={s.id}><SeasonalThumb subject={s}/><div><b>{s.name}</b><small>{!open(s)?(s.id===nextIsland?.id?'🔒 Si apre al prossimo timbro':'🔒 Da scoprire'):attempts.length?`${hasStamp(data,s.id)?'✓ Timbro · ':''}${attempts.length} missioni · Migliore: ${best}%`:'Pronta da esplorare!'}</small><div className="subject-meter"><i style={{width:Math.min(100,best)+'%'}}/></div></div><strong>🪙 {earned}</strong></div>})}</div><h2>Le ultime conquiste</h2>{data.attempts.length===0?<p>Completa la tua prima missione: il tuo diario si riempirà qui!</p>:<div className="earnings-list">{[...data.attempts].reverse().slice(0,10).map((a,i)=><div key={i}><span>{a.won?'⭐':'✓'} {a.subject}{a.mode==='reading'?' · Lettura':''} · {difficultyOf(a.difficulty).label} · {a.correct}/{a.total}</span><strong>+{attemptPoints(a)} pt</strong></div>)}</div>}</section>}
 {view==='reading'&&isReading&&passage&&<section className="quiz-panel reading-panel"><button className="back-link" onClick={()=>go('isola')}>← Torna all’arcipelago (salva automaticamente)</button><div className="reading-header"><div><p className="eyebrow">BIBLIOTECA INCANTATA · LETTURA</p><h1>Leggiamo insieme</h1><p>Prenditi il tuo tempo. Dopo la storia, ci sono cinque domande.</p></div><span className="lesson-counter">Storia {(draft.readingStories||[]).findIndex(s=>s.id===passage.id)+1}/2</span></div><StoryCard story={passage}/><div className="reading-actions">{draft.index>0&&<button className="secondary-button" onClick={()=>navigateQuestion(draft.index-1)}>← Domanda precedente</button>}<button className="primary-button" onClick={beginReadingQuiz}>Ho letto, iniziamo! →</button></div></section>}
 {view==='english-preview'&&<section className="quiz-panel english-lesson english-preview"><button className="back-link" onClick={()=>go('isola')}>← Torna all’arcipelago</button><div className="english-heading"><div><p className="eyebrow">PORTO DELLE LINGUE · PRIMI PASSI</p><h1>Le tue prime parole!</h1><p>Guarda, ascolta e ripeti. Puoi iniziare anche se l’isola è ancora chiusa.</p></div><span className="lesson-counter">{englishPreviewIndex+1} / {previewWords.length}</span></div>
 <article className="english-study-card"><EnglishVisual visual={previewWord.visual} label={previewWord.it}/><div className="study-words"><p className="eyebrow">IN ITALIANO</p><h2>{previewWord.it}</h2><p className="eyebrow">IN ENGLISH</p><strong>{previewWord.en}</strong><button className="listen-button" onClick={()=>speakEnglish(previewWord.en)}>🔊 Ascolta la parola</button></div></article>
 <div className="lesson-nav"><button className="secondary-button" disabled={englishPreviewIndex===0} onClick={()=>{stopEnglish();setEnglishPreviewIndex(i=>i-1);}}>← Indietro</button>{englishPreviewIndex<previewWords.length-1?<button className="primary-button" onClick={()=>{stopEnglish();setEnglishPreviewIndex(i=>i+1);}}>Prossima parola →</button>:<button className="primary-button" onClick={()=>go('isola')}>Torna all’arcipelago</button>}</div><p className="english-note">Questo assaggio non dà punti, stelle o timbri. Ascolta tutte le volte che vuoi!</p></section>}
 {view==='english-lesson'&&subject&&lessonCard&&<section className="quiz-panel english-lesson"><button className="back-link" onClick={()=>go('isola')}>← Torna all’arcipelago (salva automaticamente)</button><div className="english-heading"><div><p className="eyebrow">PORTO DELLE LINGUE · PRIMI PASSI</p><h1>Impariamo insieme!</h1><p>Guarda, ascolta e ripeti. Non c’è fretta.</p></div><span className="lesson-counter">{lessonIndex+1} / {lesson.length}</span></div>
 <div className="progress-track"><div style={{width:((lessonIndex+1)/lesson.length*100)+'%'}}/></div>
 <article className="english-study-card"><EnglishVisual visual={lessonCard.visual} label={lessonCard.it}/><div className="study-words"><p className="eyebrow">IN ITALIANO</p><h2>{lessonCard.it}</h2><p className="eyebrow">IN ENGLISH</p><strong>{lessonCard.en}</strong><button className="listen-button" onClick={()=>speakEnglish(lessonCard.en)}>🔊 Ascolta la parola</button>{difficultyOf(draft.difficulty).id!=='facile'&&<div className="english-context"><span>Una piccola frase:</span><b>{englishForms(lessonCard,draft.difficulty)[0]}</b><span>{englishForms(lessonCard,draft.difficulty)[1]}</span><button className="listen-button" onClick={()=>speakEnglish(englishForms(lessonCard,draft.difficulty)[0])}>🔊 Ascolta la frase</button></div>}</div></article>
 <div className="lesson-nav"><button className="secondary-button" disabled={lessonIndex===0} onClick={()=>lessonNavigate(lessonIndex-1)}>← Indietro</button>{lessonIndex<lesson.length-1?<button className="primary-button" onClick={()=>lessonNavigate(lessonIndex+1)}>Prossima parola →</button>:<button className="primary-button" onClick={beginEnglishQuiz}>Inizia le 10 domande ✨</button>}</div>
 {draft.lessonSeen&&lessonIndex<lesson.length-1&&<button className="back-link" onClick={beginEnglishQuiz}>Torna agli esercizi</button>}<p className="english-note">Puoi ascoltare quante volte vuoi: non consuma gli aiuti.</p></section>}
 {view==='quiz'&&subject&&question&&<section className="quiz-panel"><button className="back-link" onClick={()=>go('isola')}>← Torna all’arcipelago (salva automaticamente)</button><div className="quiz-title"><span className="mission-icon landmark" style={{'--accent':subject.color}}><SeasonalThumb subject={subject}/></span><div><p className="eyebrow">MISSIONE {(data.rounds[subject.id]||0)+1} · {difficultyOf(draft.difficulty).label.toUpperCase()} · 🪙 {difficultyOf(draft.difficulty).multiplier} pt/risposta</p><h1>{subject.name}</h1></div></div>
 <div className="quiz-progress" aria-live="polite"><span>Domanda {draft.index+1} di {QUESTIONS_PER_MISSION}</span><span>{answered} {answered===1?'risposta salvata':'risposte salvate'}</span></div><div className="progress-track"><div style={{width:(answered/QUESTIONS_PER_MISSION*100)+'%'}}/></div>
 <div className="question-steps">{draft.questions.map((q,i)=><button key={i} className={`${i===draft.index?'current':''} ${answerPresent(q,draft.answers[i])?'answered':''}`} onClick={()=>navigateQuestion(i)} aria-label={`Domanda ${i+1}`}>{i+1}</button>)}</div>
 {passage&&<details className="reading-reference" key={passage.id}><summary>📖 Rileggi la storia: {passage.title}</summary><StoryCard story={passage} compact/></details>}
 <article className="question-card"><p className="eyebrow">{isWritten(question)?'✍️ SCRIVI LA RISPOSTA':'SCEGLI UNA RISPOSTA'}</p><h2>{question.q}</h2>{isEnglish&&question.visual&&<div className="english-question-aid"><EnglishVisual visual={question.visual} label={englishWord(question.wordId)?.it||'Illustrazione'} small/>{question.audioPrompt&&<button className="listen-button" onClick={()=>speakEnglish(question.audioPrompt)}>🔊 Ascolta in inglese</button>}</div>}{isEnglish&&!isWritten(question)&&question.answerLanguage==='en'&&<div className="listen-options"><span>Ascolta le alternative:</span>{question.a.map((a,j)=><button key={j} onClick={()=>speakEnglish(a)} aria-label={`Ascolta risposta ${'ABC'[j]}`}>🔊 {'ABC'[j]}</button>)}</div>}{isWritten(question)?<div className="written-response"><label htmlFor={`written-answer-${draft.index}`}>{question.inputKind==='number'?'Scrivi solo il numero':'Scrivi la tua risposta'}</label><input key={draft.index} id={`written-answer-${draft.index}`} className="written-answer" type="text" inputMode={question.inputKind==='number'?'numeric':'text'} autoComplete="off" autoCorrect="off" autoCapitalize="none" spellCheck={false} maxLength={100} value={typeof draft.answers[draft.index]==='string'?draft.answers[draft.index]:''} placeholder={question.inputKind==='number'?'Il tuo numero':'Scrivi qui…'} aria-label="Risposta scritta" onChange={e=>choose(e.target.value)} onKeyDown={e=>{if(e.key==='Enter'&&!e.nativeEvent.isComposing&&answerPresent(question,draft.answers[draft.index])&&draft.index<QUESTIONS_PER_MISSION-1){e.preventDefault();navigateQuestion(draft.index+1);}}}/><span className="written-tip">✏️ {question.inputKind==='number'?'Non occorre scrivere l’unità.':'Rileggi prima di andare avanti.'}</span></div>:<div className="answer-grid">{question.a.map((answer,j)=><button key={j} className={'answer '+(draft.answers[draft.index]===j?'selected':'')} onClick={()=>choose(j)} aria-pressed={draft.answers[draft.index]===j}><span className="answer-letter">{'ABC'[j]}</span>{answer}</button>)}</div>}<button className="hint-link" onClick={help}>💡 Chiedi aiuto a CR7 ({Math.max(0,maxHints-(draft.hints?.[draft.index]||0))} disponibili)</button>{showHelp&&<div className="inline-help" role="status">{speech}</div>}{isEnglish&&lesson.length>0&&<button className="back-link review-words" onClick={reviewEnglish}>📖 Ripassa le 5 parole</button>}</article>
 <div className="quiz-nav"><button className="secondary-button" disabled={draft.index===0} onClick={()=>navigateQuestion(draft.index-1)}>← Indietro</button>{draft.index<QUESTIONS_PER_MISSION-1?<button className="primary-button" disabled={!answerPresent(question,draft.answers[draft.index])} onClick={()=>navigateQuestion(draft.index+1)}>Avanti →</button>:<button className="primary-button" disabled={answered!==QUESTIONS_PER_MISSION} onClick={finish}>Termina missione ✨</button>}</div>{answered===QUESTIONS_PER_MISSION&&draft.index<QUESTIONS_PER_MISSION-1&&<button className="finish-link" onClick={finish}>Consegna tutte le risposte</button>}</section>}
 {view==='result'&&result&&<section className="quiz-panel result-card"><div className="result-icon">{result.won?'🏆':'🌟'}</div><p className="eyebrow">MISSIONE TERMINATA</p><h1>{result.won?'Goooool! Missione superata!':'Ottimo allenamento!'}</h1><div className="score-ring">{result.correct}<small> / {result.total}</small></div><div className="points-earned" role="status"><span>🪙 PUNTI CONQUISTATI</span><strong>+{attemptPoints(result)}</strong><small>{result.correct} risposte giuste × {difficultyOf(result.difficulty).multiplier} · {difficultyOf(result.difficulty).label}</small></div><Journey points={points} explored={explored} onOpen={()=>go('progress')} compact/><p>{result.won?'Hai conquistato una nuova stella! ⭐':'Hai fatto un buon allenamento. I punti conquistati restano tuoi: ripassa e riprova!'}</p>{result.newStamp&&<div className="passport-celebration" role="status"><span>🛂</span><div><b>Nuovo timbro: {result.subject}!</b><p>{result.unlockedIsland?`🏝️ Nuova isola sbloccata: ${subjects.find(s=>s.id===result.unlockedIsland)?.name}!`:'Un’altra conquista nel tuo passaporto!'}</p></div></div>}<div className="result-actions"><button className="primary-button" onClick={()=>go('solutions')}>📖 Soluzioni</button><button className="secondary-button" onClick={()=>start(subjects.find(s=>s.id===result.subjectId),result.mode||'exercises')}>Nuova missione →</button><button className="back-link" onClick={()=>go('isola')}>Torna all’arcipelago</button></div></section>}
 {(view==='solutions'||view==='history-solutions')&&result&&<section className="quiz-panel solutions"><button className="back-link" onClick={()=>go(view==='history-solutions'?'genitori':'result')}>{view==='history-solutions'?'← Torna al diario':'← Risultato'}</button><h1>Soluzioni</h1><p>Verde = risposta corretta · Rosso = la tua risposta sbagliata.</p>{result.questions.map((q,i)=><article className="solution-card" key={i}>{q.storyId&&(i===0||result.questions[i-1].storyId!==q.storyId)&&<details className="reading-reference"><summary>📖 Rileggi la storia per questa serie</summary><StoryCard story={result.readingStories?.find(st=>st.id===q.storyId)} compact/></details>}<h3>{i+1}. {q.q}</h3>{q.visual&&q.wordId&&<div className="solution-english"><EnglishVisual visual={q.visual} label={englishWord(q.wordId)?.it||'Illustrazione'} small/><div><b>{q.englishText}</b><span>{q.italianText}</span><button className="listen-button" onClick={()=>speakEnglish(q.englishText)}>🔊 Ascolta</button></div></div>}{isWritten(q)?<>{!answerCorrect(q,result.answers[i])&&<div className="solution-option wrong"><span>{String(result.answers[i]??'')}</span><b>✗ La tua risposta</b></div>}<div className="solution-option correct"><span>{answerCorrect(q,result.answers[i])?String(result.answers[i]):correctAnswer(q)}</span><b>✓ Corretta{answerCorrect(q,result.answers[i])?' · La tua risposta':''}</b></div></>:q.a.map((a,j)=><div key={j} className={'solution-option '+(j===q.ok?'correct':result.answers[i]===j?'wrong':'')}><span>{a}</span><b>{j===q.ok?'✓ Corretta':result.answers[i]===j?'✗ La tua risposta':''}{j===q.ok&&result.answers[i]===j?' · La tua risposta':''}</b></div>)}{!answerCorrect(q,result.answers[i])&&q.hint&&<p className="solution-clue">💡 {q.hint}</p>}</article>)}{view==='history-solutions'?<button className="primary-button" onClick={()=>go('genitori')}>Torna al diario</button>:<button className="primary-button" onClick={()=>start(subjects.find(s=>s.id===result.subjectId),result.mode||'exercises')}>Nuova missione ✨</button>}</section>}
 {view==='genitori'&&<section className="parent-dashboard"><button className="back-link" onClick={()=>go('isola')}>← Torna all’arcipelago</button><p className="eyebrow">AREA GENITORI</p><h1>Diario dell’esploratore</h1>{!timerLocked&&<ParentNonni key={data.parentPin} pin={data.parentPin}/>}<div className="stats-grid"><div><b>{stars}</b><small>Stelle</small></div><div><b>{stamps.length}/7</b><small>Timbri conquistati</small></div><div><b>{data.attempts.length}</b><small>Missioni terminate</small></div></div><Passport data={data} compact/><section className="typing-parent-setting"><h2>⌨️ Isola Dattilografia</h2><p>Isola speciale, indipendente dal passaporto. Solo chi accede a questa area con il PIN può sbloccarla o bloccarla.</p><div className="typing-parent-state"><b>{data.typingEnabled?'🟢 Isola sbloccata':'🔒 Isola bloccata'}</b><button className="secondary-button" aria-pressed={data.typingEnabled===true} disabled={timerLocked} onClick={()=>{if(!timerLocked&&view==='genitori')setData(d=>({...d,typingEnabled:!d.typingEnabled}))}}>{data.typingEnabled?'Blocca Dattilografia':'Sblocca Dattilografia'}</button></div><small>Impostazione locale del profilo Ethan su questo dispositivo. Il blocco non cancella gli esercizi già svolti. Ti consigliamo di usare un PIN personale.</small></section><h2>Tempo di utilizzo</h2><p>20 minuti al giorno, con pausa quando il sito è in secondo piano.</p><button className="secondary-button" onClick={()=>setTimeRequest(n=>n+1)}>⏱ Prolunga il tempo</button><h2>Progressi</h2>{subjects.map(s=><div className="parent-row" key={s.id}><span>{s.icon} {s.name}</span><b>{data.completed[s.id]?data.completed[s.id].best+'%':'Non ancora svolta'}</b></div>)}<h2>Ultime missioni</h2>{[...data.attempts].reverse().slice(0,20).map((a,i)=><div className="attempt" key={i}><b>{a.subject}{a.mode==='reading'?' · Lettura':''} · {a.correct}/{a.total} · {a.pct}%</b><small>{difficultyOf(a.difficulty).label} · +{attemptPoints(a)} punti · {new Date(a.date).toLocaleString('it-CH')}</small>{a.wrong?.length>0&&<p>Da ripassare: {a.wrong.join(' · ')}</p>}{a.questions&&a.answers&&<button className="secondary-button" onClick={()=>{setResult(a);go('history-solutions');}}>Vedi soluzioni</button>}</div>)}<h2>Ricompense</h2><div className="reward-form"><input value={reward} onChange={e=>setReward(e.target.value)} placeholder="Es. Una partita insieme"/><button onClick={()=>{if(reward.trim()){setData(d=>({...d,rewards:[...d.rewards,{text:reward.trim(),date:new Date().toISOString()}]}));setReward('');}}}>Aggiungi</button></div>{data.rewards.map((r,i)=><p key={i}>🎁 {r.text}</p>)}<details className="settings"><summary>Impostazioni e backup</summary><h3>PIN genitori</h3><div className="pin-change-form"><input aria-label="Nuovo PIN" type="password" inputMode="numeric" value={newPin} onChange={e=>setNewPin(e.target.value)}/><input aria-label="Conferma PIN" type="password" inputMode="numeric" value={confirmPin} onChange={e=>setConfirmPin(e.target.value)}/><button onClick={changePin}>Salva PIN</button></div><button className="secondary-button" onClick={exportBackup}>Esporta progressi</button><label className="backup-import">Ripristina da file<input type="file" accept=".json,application/json" onChange={e=>{importBackup(e.target.files?.[0]);e.target.value='';}}/></label><button className="danger-button" onClick={()=>{if(confirm('Cancellare davvero i progressi delle sette isole da questo dispositivo?')){setData({...empty(),parentPin:data.parentPin});go('isola');setTutorialOpen(true);}}}>Azzera i progressi</button><p className="fine-print">I progressi e il PIN sono salvati solo su questo dispositivo. Il PIN è una protezione locale, non un’autenticazione di sicurezza. Per cambiare dispositivo esporta i progressi. La foto non è inclusa nei backup.</p>{notice&&<p role="status">{notice}</p>}</details></section>}
 </main>

 <footer>Piccole sfide, grandi sogni. 🌟</footer>
 {!timerLocked&&!tutorialOpen&&<Celebration event={celebration} paused={data.guidePaused===true} onClose={()=>setCelebration(null)}/>}
 {tutorialOpen&&!timerLocked&&<Tutorial name={data.nickname} paused={data.guidePaused===true} onClose={closeTutorial}/>}
 {parentOpen&&<div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="Area genitori"><div className="pin-modal"><button className="modal-close" onClick={()=>setParentOpen(false)}>×</button><h2>🔒 Area genitori</h2><p>Inserisci il PIN.</p><input aria-label="PIN genitori" type="password" inputMode="numeric" autoComplete="off" maxLength={8} value={pin} onChange={e=>setPin(e.target.value)} onKeyDown={e=>e.key==='Enter'&&checkPin()}/>{pinError&&<p className="error">{pinError}</p>}<button className="primary-button" onClick={checkPin}>Entra</button></div></div>}
 </div>
}
function FamilyApp(){
 const [profile,setProfile]=useState(null);
 const navigate=id=>{setProfile(id);window.scrollTo({top:0,behavior:'instant'})};
 if(!profile)return <FamilySelector onSelect={navigate}/>;
 if(profile==='ethan')return <App onExit={()=>navigate(null)} />;
 return <LittleWorld key={profile} profile={FAMILY_PROFILES.find(p=>p.id===profile)} onExit={()=>navigate(null)}/>;
}
createRoot(document.getElementById('root')).render(<FamilyApp/>);

