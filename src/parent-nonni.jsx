import React,{useEffect,useRef,useState} from 'react';
import {albumEnabled} from './family-album.jsx';
import './parent-nonni.css';

const endpoint='/api/nonni?action=';
async function api(action,data,signal){
 const r=await fetch(endpoint+action,{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:JSON.stringify(data),cache:'no-store',signal});
 let body;try{body=await r.json()}catch{throw Error('Gestione famiglia e amici momentaneamente non disponibile.')}
 if(!r.ok&&!body.code)throw Error(body.error||'Accesso non disponibile.');
 return body;
}
let locking=Promise.resolve();
function lock(){locking=locking.then(()=>fetch(endpoint+'parent-lock',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:'{}',cache:'no-store',keepalive:true}).catch(()=>{}));return locking;}
function activationKey(input){
 const v=input.trim();
 if(/^[A-Za-z0-9_-]{43}$/.test(v))return v;
 try{const u=new URL(v);const k=new URLSearchParams(u.hash.slice(1)).get('key');if(u.origin===location.origin&&u.pathname==='/api/nonni'&&u.searchParams.get('role')==='parent'&&/^[A-Za-z0-9_-]{43}$/.test(k||''))return k;}catch{}
 throw Error('Incolla il link di attivazione riservato ai genitori.');
}
export async function updateOnlineParentPin(pin,newPin){
 if(!albumEnabled())return;
 const r=await api('parent-change-pin',{pin,newPin});
 if(!r.ok&&r.code!=='setup_required')throw Error(r.error||'Impossibile aggiornare il PIN online.');
}
export default function ParentNonni({pin}){
 const [mode,setMode]=useState('closed'),[key,setKey]=useState(''),[error,setError]=useState(''),[height,setHeight]=useState(650);
 const frame=useRef(null),current=useRef(false),pending=useRef(null),operation=useRef(0);
 function reset(){
  operation.current++;pending.current?.abort();pending.current=null;
  if(current.current){current.current=false;void lock();}
  setMode('closed');setError('');setKey('');
 }
 useEffect(()=>{const hide=()=>{if(current.current)reset();};window.addEventListener('pagehide',hide);return()=>{window.removeEventListener('pagehide',hide);operation.current++;pending.current?.abort();if(current.current){current.current=false;void lock();}}},[]);
 useEffect(()=>{const receive=e=>{if(e.origin===location.origin&&e.source===frame.current?.contentWindow&&e.data?.type==='academy-nonni-height'&&Number.isFinite(e.data.height)){setHeight(Math.min(18000,Math.max(420,e.data.height+8)))}};window.addEventListener('message',receive);return()=>window.removeEventListener('message',receive)},[]);
 useEffect(()=>{if(mode!=='open')return;const timer=setTimeout(reset,19*60*1000);return()=>clearTimeout(timer)},[mode]);
 async function authorize(pair=false){
  const id=++operation.current;pending.current?.abort();const controller=new AbortController();pending.current=controller;
  setMode('loading');setError('');
  try{
   await locking;if(id!==operation.current)return;
   let result=pair?await api('parent-pair',{pin,key:activationKey(key)},controller.signal):await api('parent-unlock',{pin},controller.signal);
   if(result.code==='legacy_pair')result=await api('parent-pair',{pin},controller.signal);
   if(id!==operation.current){if(result.ok)void lock();return;}
   if(result.ok){current.current=true;setKey('');setMode('open');setHeight(650);}
   else if(result.code==='setup_required'){setMode('setup');}
   else throw Error(result.error||'Accesso non disponibile.');
  }catch(e){if(id===operation.current){setError(e.message||'Operazione non riuscita.');setMode(pair?'setup':'closed');}}
 }
 if(!albumEnabled())return null;
 return <section className="parent-nonni" aria-label="Gestione famiglia e amici">
  <div className="parent-nonni-heading"><span aria-hidden="true" className="parent-nonni-icon">👪</span><div><h2>Gestione famiglia e amici</h2><p>Link riservato a chi inviti tu, progressi condivisi e album fotografico.</p></div></div>
  {mode==='closed'&&<button type="button" className="secondary-button" onClick={()=>authorize()}>Apri Gestione famiglia e amici</button>}
  {mode==='loading'&&<p role="status">Verifica dell’accesso riservato…</p>}
  {mode==='setup'&&<form onSubmit={e=>{e.preventDefault();authorize(true)}}>
   <p><strong>Prima attivazione su questo dispositivo.</strong> Incolla il link riservato all’area genitori che hai ricevuto. Autorizza il browser la prima volta; da quel momento basta il PIN dell’Accademia, fino alla scadenza o alla cancellazione dei dati del browser.</p>
   <label htmlFor="nonni-activation-link">Link di attivazione genitori</label><input id="nonni-activation-link" type="password" value={key} onChange={e=>setKey(e.target.value)} autoComplete="off" spellCheck={false} placeholder="Incolla il link privato" required/>
   <button type="submit" className="primary-button">Attiva Gestione famiglia e amici</button> <button type="button" className="secondary-button" onClick={reset}>Annulla</button>
   </form>}
  {mode==='open'&&<><div className="parent-nonni-toolbar"><span>🔒 Accesso genitori verificato</span><button type="button" className="secondary-button" onClick={reset}>Chiudi Gestione famiglia e amici</button></div><iframe ref={frame} title="Gestione famiglia e amici riservata" src="/api/nonni?view=parent&embedded=1" style={{height:height+'px'}} allow="clipboard-write 'self'" referrerPolicy="no-referrer"/></>}
  {error&&<><p role="alert" className="error">{error}</p>{mode==='closed'&&<button type="button" className="secondary-button" onClick={()=>{setError('');setMode('setup')}}>Riattiva questo dispositivo</button>}</>}
 </section>
}
