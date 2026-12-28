import React,{useEffect,useState} from 'react';

export function welcomeMessage(name='Ethan',returning=false){
 return returning?`Bentornato, ${name}! Pronto a una nuova avventura?`:`Ciao, ${name}! Benvenuto nell’arcipelago. Iniziamo, campione!`;
}
export function missionMessage(name,won,points){
 return won?`Goooool, ${name}! Hai conquistato una stella e ${points} punti. Bravissimo!`:
 points>0?`Bravo, ${name}! Hai conquistato ${points} punti. Ogni allenamento ti rende più forte! Riproviamo insieme.`:
 `Non mollare, ${name}! Ogni tentativo ti fa imparare qualcosa. Guarda le soluzioni e riprova con me.`;
}
const reactionDurations={greet:3800,hint:4200,cheer:4500,encourage:3500};
export default function AnimatedGuide({onHelp,event,view,helpText,helpVisible,onCloseHelp,paused=false,onPauseChange}){
 const [ambient,setAmbient]=useState('idle'),[reaction,setReaction]=useState(null),[announcement,setAnnouncement]=useState(null);
 useEffect(()=>{
  if(paused||view==='quiz'){setAmbient('idle');return;}
  let timer,stop,i=0,disposed=false;
  const run=()=>{if(disposed)return;const kind=['juggle','run','juggle'][i++%3];setAmbient(kind);stop=window.setTimeout(()=>{setAmbient('idle');timer=window.setTimeout(run,view==='quiz'?10000:6500);},kind==='run'?2600:3300);};
  timer=window.setTimeout(run,view==='quiz'?9000:5200);
  return()=>{disposed=true;window.clearTimeout(timer);window.clearTimeout(stop);};
 },[paused,view]);
 useEffect(()=>{
  if(!event)return;
  setReaction(event.kind);setAnnouncement(event.text||null);
  const motionTimer=window.setTimeout(()=>setReaction(null),reactionDurations[event.kind]||3500);
  const messageTimer=window.setTimeout(()=>setAnnouncement(null),event.kind==='greet'?12500:9000);
  return()=>{window.clearTimeout(motionTimer);window.clearTimeout(messageTimer)};
 },[event]);
 const manual=helpVisible&&view!=='quiz',message=manual?helpText:announcement;
 const motion=paused?'idle':reaction||ambient;
 function close(){if(manual)onCloseHelp();else setAnnouncement(null);}
 return <aside className="guide animated-guide" aria-label="Guida virtuale CR7">
  <div className="guide-dock">
   <button className="guide-button" onClick={onHelp} aria-label="Chiedi aiuto a Cristiano Ronaldo, guida virtuale">
    <span className={'guide-stage motion-'+motion+(paused?' paused':'')} data-motion={motion} role="img" aria-label="Cristiano Ronaldo animato a figura intera">
     <span className="guide-sprite"/>{motion==='juggle'&&!paused&&<span className="guide-ball" aria-hidden="true">⚽</span>}
    </span><span className="guide-name">CR7</span><b>AIUTO 💬</b>
   </button>
   <div className="guide-controls">
    <button className="guide-control" aria-label={paused?'Riattiva animazioni':'Metti in pausa animazioni'} aria-pressed={paused} onClick={()=>onPauseChange(!paused)} title={paused?'Riprendi movimento':'Pausa movimento'}>{paused?'▶':'⏸'}</button>
   </div>
  </div>
  {message&&<div className="guide-bubble guide-dialog" role="status"><button className="close-guide-message" aria-label="Chiudi suggerimento" onClick={close}>×</button><strong>CR7 · Guida virtuale</strong><p>{message}</p></div>}
 </aside>
}
