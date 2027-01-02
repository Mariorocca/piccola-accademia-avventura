import React,{useEffect,useRef,useState} from 'react';
import {TYPING_LESSONS,FINGERS,LAYOUTS,keyboardRows,hintFor,REQUIRED_ACCURACY,freshDraft,lessonUnlocked,acceptedCount,accuracy,lessonDone,applyTypingKey,readTyping} from './typing-course.js';
import './typing-course.css';

const colorStyle=f=>({'--finger':FINGERS[f].color,'--finger-soft':FINGERS[f].soft});
function Hand({right=false,hint}){
 const fingers=right?['rt','ri','rm','rr','rp']:['lp','lr','lm','li','lt'];
 return <div className={'typing-hand '+(right?'hand-right':'hand-left')} aria-label={'Mano '+(right?'destra':'sinistra')}>
  <span className="typing-hand-caption">{right?'Mano destra':'Mano sinistra'}</span>
  <div className="typing-hand-art" aria-hidden="true">
   {fingers.map((f,i)=><div key={f} style={{...colorStyle(f),'--finger-height':([60,79,90,83,50][right?4-i:i])+'%'}} className={'typing-finger '+(hint?.finger===f||hint?.secondary===f||(hint?.shift==='shift-left'&&f==='lp')||(hint?.shift==='shift-right'&&f==='rp')?'finger-next':'')}><span>{FINGERS[f].home==='Tasto dopo L'?'dopo L':FINGERS[f].home==='Spazio'?'—':FINGERS[f].home}</span></div>)}
  </div>
 </div>
}
function KeyBoard({layout,hint}){
 return <div className="typing-keyboard" aria-label={'Schema tastiera '+LAYOUTS[layout].label}>
  {keyboardRows(layout).map((row,i)=><div className={'typing-key-row typing-row-'+i} key={i}>
   {row.map(entry=>{
    const chosen=hint?.key===entry.key||hint?.shift===entry.key;
    return <span key={entry.key} style={colorStyle(entry.finger)} className={'typing-key '+(chosen?'typing-key-next':'')+(['f','j'].includes(entry.key)?'typing-home-key':'')+(entry.key===' '?'typing-space-key':entry.key.startsWith('shift-')?'typing-shift-key':entry.key==='right-home'?'typing-right-home':'')} data-key={entry.key} aria-label={entry.label+' '+FINGERS[entry.finger].finger+' '+FINGERS[entry.finger].hand+(chosen?', da premere':'')}>
     <b>{entry.label}</b>{['f','j'].includes(entry.key)&&<i/>}
    </span>
   })}
  </div>)}
 </div>
}
function FingerLegend({hint}){
 return <div className="typing-finger-row"><Hand hint={hint}/><div className="typing-pose-note"><b>F • J</b><small>Trova i rilievi.<br/>Tieni i pollici sullo spazio.</small></div><Hand right hint={hint}/></div>
}
export default function TypingCourse({locked=false,storageKey,onBack}){
 const [state,setState]=useState(()=>readTyping(storageKey)),[active,setActive]=useState(null),[feedback,setFeedback]=useState(''),[focused,setFocused]=useState(false),[saveError,setSaveError]=useState(false);
 const stateRef=useRef(state),practiceRef=useRef(null);
 const record=next=>{stateRef.current=next;setState(next);try{localStorage.setItem(storageKey,JSON.stringify(next));setSaveError(false);}catch{setSaveError(true);}};
 const passedCount=Object.keys(state.passed).length,lesson=active===null?null:TYPING_LESSONS[active],draft=active===null?null:state.drafts[active];
 const done=lesson&&draft&&lessonDone(lesson,draft),score=draft&&lesson?accuracy(lesson,draft):100;
 const expected=lesson&&draft&&!done?lesson.lines[draft.line][draft.pos]:null,hint=expected?hintFor(expected,state.layout):null;
 const open=(index,repeat=false)=>{
  if(locked||!lessonUnlocked(stateRef.current,index))return;
  const current=stateRef.current;
  const d=current.drafts[index];
  if(!d||repeat||lessonDone(TYPING_LESSONS[index],d))record({...current,drafts:{...current.drafts,[index]:freshDraft()}});
  setFeedback('');setActive(index);
  window.requestAnimationFrame(()=>practiceRef.current?.focus());
 };
 useEffect(()=>{if(active!==null&&!locked&&!done)practiceRef.current?.focus();},[active,locked,done]);
 useEffect(()=>{if(locked){setFeedback('');practiceRef.current?.blur();}},[locked]);
 const keyDown=e=>{
  if(locked||active===null||done||e.ctrlKey||e.altKey||e.metaKey||e.isComposing||e.repeat)return;
  if(e.key==='Backspace'){e.preventDefault();setFeedback('Non serve cancellare: prova il tasto evidenziato.');return;}
  if(e.key.length!==1)return;
  e.preventDefault();
  const result=applyTypingKey(stateRef.current,active,e.key);
  if(result.kind==='ignored')return;
  record(result.state);
  if(result.kind==='wrong')setFeedback('Quasi! Riprova con il tasto evidenziato.');
  else if(result.kind==='line')setFeedback('Ottimo! Ecco la prossima riga.');
  else setFeedback('');
 };
 return <section className={'typing-panel'+(active!==null&&!done?' typing-practice-panel':'')} aria-label="Isola della Dattilografia">
  <button type="button" className="back-link" onClick={active!==null?()=>{setActive(null);setFeedback('');}:onBack}>← {active!==null?'Torna al percorso':'Torna alle isole'}</button>
  <div className="typing-heading"><div><span className="typing-eyebrow">ISOLA DELLA DATTILOGRAFIA</span><h1>{active===null?'⌨ Scrivere con 10 dita':lesson.title}</h1></div><span className="typing-badge">{passedCount}/{TYPING_LESSONS.length} lezioni</span></div>
  <div className="typing-progress" role="progressbar" aria-label="Lezioni completate" aria-valuemin="0" aria-valuemax={TYPING_LESSONS.length} aria-valuenow={passedCount}><span style={{width:(100*passedCount/TYPING_LESSONS.length)+'%'}}/></div>
  {locked&&<p className="typing-warning" role="status">Il tempo è terminato. Il tuo percorso resta salvato.</p>}
  {saveError&&<p className="typing-warning" role="status">Il browser non permette di salvare i progressi. Puoi esercitarti, ma la sessione potrebbe non restare memorizzata.</p>}
  <div className="typing-layout-chooser"><label htmlFor="typing-layout">Tastiera che usi</label><select id="typing-layout" value={state.layout} disabled={locked} onChange={e=>record({...stateRef.current,layout:e.target.value})}>{Object.entries(LAYOUTS).map(([value,{label}])=><option key={value} value={value}>{label}</option>)}</select></div>
  {active===null?<><div className="typing-intro"><h2>La posizione di partenza</h2><p>Questa scuola ti insegna a scrivere usando tutte le dita, senza correre. Siediti comodo, rilassa le spalle e appoggia le dita sui tasti indicati. Per trovare F e J, prova a sentire i piccoli rilievi.</p><FingerLegend/><KeyBoard layout={state.layout}/><p className="typing-caption">I colori della tastiera corrispondono alle dita. Il mignolo destro riposa sul tasto subito dopo L; la scritta cambia secondo il modello.</p><p className="typing-device">Usa la tastiera fisica del computer. Su iPad puoi collegare una tastiera esterna. I tasti disegnati qui sono solo una guida.</p></div>
   <div className="typing-course-heading"><h2>Il tuo percorso</h2><p>Tre brevi esercizi per lezione. Raggiungi almeno il {REQUIRED_ACCURACY}% di precisione per aprire la successiva. Non c’è un limite di velocità!</p></div>
   <div className="typing-lesson-grid">{TYPING_LESSONS.map((item,index)=>{
    const unlocked=lessonUnlocked(state,index),complete=Object.hasOwn(state.passed,index),d=state.drafts[index],inProgress=d&&!lessonDone(item,d),can=unlocked&&!locked;
    return <button key={item.title} type="button" className={'typing-lesson-card '+(complete?'typing-passed':!unlocked?'typing-lesson-locked':'')} disabled={!can} onClick={()=>open(index)} aria-label={'Lezione '+(index+1)+': '+item.title+(unlocked?complete?', completata':inProgress?', riprendi':'':', bloccata')}><span className="typing-number">{complete?'✓':unlocked?index+1:'🔒'}</span><span className="typing-card-copy"><strong>{item.title}</strong><small>{item.skill}</small><em>{complete?state.passed[index]+'% · Ripassa':inProgress?'Riprendi':unlocked?'Inizia':'Prima la precedente'}</em></span></button>
   })}</div>
  </>:done?<div className="typing-result" role="status"><span aria-hidden="true" className="typing-result-icon">{score>=REQUIRED_ACCURACY?'🏆':'🌱'}</span><h2>{score>=REQUIRED_ACCURACY?'Bravissimo! Lezione superata!':'Un po’ di allenamento in più'}</h2><p>Precisione: <b>{score}%</b> · {draft.errors} {draft.errors===1?'errore':'errori'} su {acceptedCount(lesson,draft)+draft.errors} tasti.</p><p>{score>=REQUIRED_ACCURACY?active===TYPING_LESSONS.length-1?'Hai completato il corso! Continua a esercitarti ogni tanto.':'Hai conquistato la lezione successiva.': 'Hai scritto tutta la lezione! Riprova con calma per arrivare al '+REQUIRED_ACCURACY+'%.'}</p><div className="typing-result-actions"><button className="typing-secondary" disabled={locked} onClick={()=>open(active,true)}>↻ Ripeti lezione</button>{active+1<TYPING_LESSONS.length&&lessonUnlocked(state,active+1)&&<button className="typing-primary" disabled={locked} onClick={()=>open(active+1)}>Lezione successiva →</button>}<button className="typing-secondary" onClick={()=>{setActive(null);setFeedback('');}}>Percorso completo</button></div></div>:<>
   <div className="typing-practice-tip"><span>💡</span><p>{lesson.tip}</p></div>
   <div className="typing-practice-layout"><div className="typing-writing-side"><div className="typing-target-head"><span>Riga {draft.line+1}/{lesson.lines.length}</span><span>Precisione: <b>{score}%</b></span></div>
   <div className={'typing-exercise '+(focused?'typing-focused':'')} aria-label="Area esercizio della dattilografia, usa la tastiera fisica" role="textbox" aria-readonly="false" aria-multiline="false" tabIndex={locked?-1:0} onKeyDown={keyDown} onFocus={()=>setFocused(true)} onBlur={()=>setFocused(false)} ref={practiceRef} onClick={()=>!locked&&practiceRef.current?.focus()}>
    <div className="typing-exercise-line" aria-label={lesson.lines[draft.line]}>{[...lesson.lines[draft.line]].map((letter,i)=><span key={i} aria-hidden="true" className={(i<draft.pos?'typing-letter-done':i===draft.pos?'typing-letter-next':'typing-letter-wait')+(letter===' '?' typing-letter-space':'')}>{letter===' '?'␣':letter}</span>)}</div>
    <small>{focused?'Scrivi la lettera evidenziata.':'Tocca o clicca qui, poi usa la tastiera.'}</small>
   </div>
   <div aria-live="polite" className={'typing-feedback '+(feedback.startsWith('Quasi')?'typing-feedback-retry':'')}>{feedback||'Una lettera alla volta, senza fretta.'}</div>
   {hint&&<div className="typing-target" style={colorStyle(hint.finger)}><strong>{hint.label==='SPAZIO'?'␣':hint.label}</strong><span>{hint.message}</span></div>}
   </div><div className="typing-guide-side"><FingerLegend hint={hint}/><KeyBoard layout={state.layout} hint={hint}/></div></div>
   <div className="typing-foot"><span>{acceptedCount(lesson,draft)} / {lesson.lines.reduce((sum,line)=>sum+line.length,0)} caratteri corretti</span><span>Gli esercizi si salvano automaticamente.</span></div>
   <p className="typing-caption">Su iPad collega una tastiera esterna. Non usare i tasti illustrati sullo schermo: servono a ricordarti quale dito usare.</p>
  </>}
 </section>
}
