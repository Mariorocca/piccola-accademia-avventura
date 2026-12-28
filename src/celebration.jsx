import React,{useEffect,useRef,useState} from 'react';
import './celebration.css';

function CelebrationScene({event,paused,onClose}){
 const motionReduced=()=>paused===true||window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
 const [reduce,setReduce]=useState(motionReduced);
 const [phase,setPhase]=useState(()=>event.variant==='bicycle'&&!motionReduced()?'bicycle':'siu');
 const onCloseRef=useRef(onClose),closeButton=useRef(null);
 useEffect(()=>{onCloseRef.current=onClose;},[onClose]);
 useEffect(()=>{
  const query=window.matchMedia?.('(prefers-reduced-motion: reduce)');
  const change=()=>setReduce(paused===true||!!query?.matches);
  change();query?.addEventListener?.('change',change);
  return()=>query?.removeEventListener?.('change',change);
 },[paused]);
 useEffect(()=>{
  if(phase!=='bicycle')return;
  if(reduce){setPhase('siu');return;}
  const transition=setTimeout(()=>setPhase('siu'),1850);
  return()=>clearTimeout(transition);
 },[phase,reduce]);
 useEffect(()=>{
  const former=document.activeElement;
  closeButton.current?.focus({preventScroll:true});
  const timer=setTimeout(()=>onCloseRef.current(),event.variant==='bicycle'?5900:4200);
  return()=>{clearTimeout(timer);if(document.activeElement===closeButton.current&&former?.isConnected)former.focus?.({preventScroll:true});};
 },[event.variant]);
 const dismiss=()=>onCloseRef.current();
 return <div className="cr7-celebration" role="dialog" aria-modal="true" aria-label={event.title||'Grande conquista!'} onKeyDown={e=>{
  if(e.key==='Escape'){e.preventDefault();dismiss();}
  if(e.key==='Tab'){e.preventDefault();closeButton.current?.focus();}
 }} data-reduced-motion={reduce?'true':'false'}>
  <div className="cr7-celebration-card">
   <p className="cr7-celebration-eyebrow">⚽ CR7 · GUIDA VIRTUALE</p>
   <h2>{event.title||'Missione superata!'}</h2>
   {event.subtitle&&<p className="cr7-celebration-subtitle">{event.subtitle}</p>}
   <div className="cr7-celebration-stage" aria-hidden="true">
    <div key={phase} className={'cr7-celebration-motion '+phase}>
     <span className={'cr7-celebration-sprite '+phase}/>
    </div>
   </div>
   <p className={'cr7-celebration-call '+phase} aria-live="polite">{phase==='bicycle'?'ROVESCIATA!':'SIUUUUU!'}</p>
   <p className="cr7-celebration-note">Grande, campione!</p>
   <button ref={closeButton} type="button" className="cr7-celebration-dismiss" onClick={dismiss}>Continua l’avventura →</button>
  </div>
 </div>;
}
export default function Celebration({event,paused=false,onClose}){
 if(!event)return null;
 return <CelebrationScene key={event.id} event={event} paused={paused} onClose={onClose}/>;
}
