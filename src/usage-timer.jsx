import React,{useEffect,useRef,useState} from 'react';
import {TIME_KEY,DAILY_MS,EXTENSIONS,normalizeBudget,tickBudget,extendBudget,timeLabel} from './usage-time.js';

function readBudget(key,now=Date.now()){
 try{const text=localStorage.getItem(key);return normalizeBudget(text===null?null:JSON.parse(text),now);}
 catch{return {...normalizeBudget(undefined,now),storageError:true};}
}
function visible(){return document.visibilityState==='visible';}
const makeOwner=()=>globalThis.crypto?.randomUUID?.()||'tab-'+Math.random().toString(36).slice(2)+'-'+Date.now();
export default function UsageTimer({parentPin,onLockedChange,request=0,storageKey=TIME_KEY,onExit}){
 const [owner]=useState(makeOwner),[budget,setBudget]=useState(()=>readBudget(storageKey)),[manual,setManual]=useState(false),[pin,setPin]=useState(''),[authorized,setAuthorized]=useState(false),[error,setError]=useState('');
 const modal=useRef(null),locked=budget.remaining<=0||budget.storageError===true,open=locked||manual;
 function persist(next){
  try{localStorage.setItem(storageKey,JSON.stringify(next));setBudget(next);return true;}
  catch{setBudget({...next,remaining:0,storageError:true});return false;}
 }
 function sync(now=Date.now(),isVisible=visible()){
  const current=readBudget(storageKey,now);
  if(current.storageError){setBudget(current);return;}
  const next=tickBudget(current,now,owner,isVisible);
  if(JSON.stringify(current)===JSON.stringify(next)){
   setBudget(prev=>prev.remaining===next.remaining&&prev.day===next.day&&!prev.storageError?prev:next);
   return;
  }
  persist(next);
 }
 useEffect(()=>{
  const refresh=()=>sync(Date.now(),visible());
  const release=()=>sync(Date.now(),false);
  const storage=e=>{if(e.key!==storageKey&&e.key!==null)return;setBudget(readBudget(storageKey));};
  refresh();
  const timer=window.setInterval(refresh,1000);
  document.addEventListener('visibilitychange',refresh);
  window.addEventListener('storage',storage);
  window.addEventListener('pagehide',release);
  window.addEventListener('pageshow',refresh);
  return()=>{clearInterval(timer);document.removeEventListener('visibilitychange',refresh);window.removeEventListener('storage',storage);window.removeEventListener('pagehide',release);window.removeEventListener('pageshow',refresh);release();};
 },[owner,storageKey]);
 useEffect(()=>{onLockedChange?.(locked);},[locked,onLockedChange]);
 useEffect(()=>{if(request>0)setManual(true);},[request]);
 useEffect(()=>{
  const el=modal.current;
  if(!el)return;
  if(open&&!el.open)el.showModal();
  else if(!open&&el.open)el.close();
  if(!open){setAuthorized(false);setPin('');setError('');}
 },[open]);
 function cancel(){
  if(locked)return;
  setManual(false);setAuthorized(false);setPin('');setError('');
 }
 function verify(e){
  e.preventDefault();
  if(pin===String(parentPin)){setAuthorized(true);setPin('');setError('');}
  else{setError('PIN non corretto.');setPin('');}
 }
 function extend(minutes){
  if(!authorized||budget.storageError)return;
  const now=Date.now(),current=readBudget(storageKey,now);
  if(current.storageError){setBudget(current);setError('Non è possibile salvare il tempo su questo browser.');return;}
  if(persist(extendBudget(current,now,owner,visible(),minutes))){setManual(false);setAuthorized(false);setError('');}
 }
 const warning=budget.remaining>0&&budget.remaining<=2*60000;
 return <div className="usage-timer">
  <button className={'usage-clock '+(locked?'expired':warning?'warning':'')} onClick={()=>setManual(true)} aria-label={'Tempo rimasto '+timeLabel(budget.remaining)} title="Tocca per prolungare il tempo con il PIN genitori"><span aria-hidden="true">⏱</span><b data-testid="usage-time">{timeLabel(budget.remaining)}</b><small>{locked?'FINITO':'TEMPO'}</small></button>
  <dialog ref={modal} className="usage-dialog" aria-labelledby="usage-title" onCancel={e=>{e.preventDefault();cancel();}}>
   {open&&<div className="usage-dialog-inner">
    {!locked&&<button className="usage-close" onClick={cancel} aria-label="Chiudi prolungamento">×</button>}
    <span className="usage-illustration" aria-hidden="true">{locked?'⏰':'🔒'}</span>
    <h2 id="usage-title">{locked?'È ora di una pausa, campione!':'Tempo di allenamento'}</h2>
    <div className="usage-dialog-time" aria-label="Tempo ancora disponibile">{timeLabel(budget.remaining)}</div>
    <p>{locked?'Ottimo allenamento! Le tue risposte e i progressi sono salvati. Chiedi a un genitore se vuoi continuare.':'Il tempo iniziale è di 20 minuti di utilizzo al giorno. Un genitore può aggiungere altro tempo.'}</p>
    {budget.storageError?<p className="usage-error" role="alert">Il browser non permette di salvare il tempo. Chiedi a un genitore di controllare le impostazioni del sito.</p>:
     authorized?<><p className="usage-adult-title">Scegli quanto tempo aggiungere:</p><div className="usage-extension-options">{EXTENSIONS.map(n=><button className="primary-button" key={n} onClick={()=>extend(n)}>+{n} minuti</button>)}</div></>:
     <form className="usage-pin-form" onSubmit={verify}><label htmlFor="usage-parent-pin">PIN genitori</label><input id="usage-parent-pin" aria-label="PIN genitori per il tempo" type="password" inputMode="numeric" autoComplete="off" maxLength={8} value={pin} onChange={e=>setPin(e.target.value)}/>{error&&<p className="usage-error" role="alert">{error}</p>}<button className="primary-button" type="submit">Conferma PIN</button></form>}
    {locked&&onExit&&<button className="secondary-button" onClick={onExit}>🏠 Cambia bambino</button>}
    <small>Il timer si ferma quando lasci il sito in secondo piano. I minuti non si rinnovano aggiornando la pagina. Il giorno successivo hai di nuovo 20 minuti.</small>
   </div>}
  </dialog>
 </div>
}
