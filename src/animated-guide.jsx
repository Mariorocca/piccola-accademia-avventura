import React,{useEffect,useState} from 'react';

export function welcomeMessage(name='Ethan',returning=false){
 return returning?`Bentornato, ${name}! Pronto a una nuova avventura?`:`Ciao, ${name}! Benvenuto nell’arcipelago. Iniziamo, campione!`;
}
export function missionMessage(name,won,points){
 return won?`Goooool, ${name}! Hai conquistato una stella e ${points} punti. Bravissimo!`:
 points>0?`Bravo, ${name}! Hai conquistato ${points} punti. Ogni allenamento ti rende più forte! Riproviamo insieme.`:
 `Non mollare, ${name}! Ogni tentativo ti fa imparare qualcosa. Guarda le soluzioni e riprova con me.`;
}
export default function AnimatedGuide({onHelp,event,view,helpText,helpVisible,onCloseHelp,paused=false,onPauseChange}){
 const [announcement,setAnnouncement]=useState(null);
 useEffect(()=>{
  if(!event)return;
  setAnnouncement(event.text||null);
  const messageTimer=window.setTimeout(()=>setAnnouncement(null),event.kind==='greet'?12500:9000);
  return()=>{window.clearTimeout(messageTimer)};
 },[event]);
 const manual=helpVisible&&view!=='quiz',message=view==='quiz'?null:manual?helpText:view==='reading'?null:announcement;
 const motion='idle';
 function close(){if(manual)onCloseHelp();else setAnnouncement(null);}
 return <aside className="guide animated-guide" aria-label="Guida virtuale CR7">
  <div className="guide-dock">
   <button className="guide-button" onClick={onHelp} aria-label="Chiedi aiuto a Cristiano Ronaldo, guida virtuale">
    <span className={'guide-stage motion-'+motion+' paused'} data-motion={motion} role="img" aria-label="Cristiano Ronaldo a figura intera">
     <span className="guide-sprite"/>
    </span><span className="guide-name">CR7</span><b>AIUTO 💬</b>
   </button>
   <div className="guide-controls">
    <button className="guide-control" aria-label={paused?'Riattiva animazioni':'Metti in pausa animazioni'} aria-pressed={paused} onClick={()=>onPauseChange(!paused)} title={paused?'Riprendi movimento':'Pausa movimento'}>{paused?'▶':'⏸'}</button>
   </div>
  </div>
  {message&&<div className="guide-bubble guide-dialog" role="status"><button className="close-guide-message" aria-label="Chiudi suggerimento" onClick={close}>×</button><strong>CR7 · Guida virtuale</strong><p>{message}</p></div>}
 </aside>
}
