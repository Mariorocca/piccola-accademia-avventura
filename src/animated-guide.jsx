import React,{useEffect,useRef,useState} from 'react';

export function welcomeMessage(name='Ethan',returning=false){
 return returning?`Bentornato, ${name}! Pronto a una nuova avventura?`:`Ciao, ${name}! Benvenuto nell’arcipelago. Iniziamo, campione!`;
}
export function missionMessage(name,won,points){
 return won?`Goooool, ${name}! Hai conquistato una stella e ${points} punti. Bravissimo!`:
 points>0?`Bravo, ${name}! Hai conquistato ${points} punti. Ogni allenamento ti rende più forte! Riproviamo insieme.`:
 `Non mollare, ${name}! Ogni tentativo ti fa imparare qualcosa. Guarda le soluzioni e riprova con me.`;
}
function speakItalian(text,onError){
 if(!text)return false;
 try{
  if(!window.speechSynthesis||!window.SpeechSynthesisUtterance)throw Error('audio');
  window.speechSynthesis.cancel();
  const u=new window.SpeechSynthesisUtterance(text);u.lang='it-IT';u.rate=.91;u.pitch=1;
  const voices=window.speechSynthesis.getVoices?.()||[],voice=voices.find(v=>v.localService&&/^it(?:[-_]|$)/i.test(v.lang));if(voice)u.voice=voice;
  u.onerror=e=>{if(e.error!=='canceled'&&e.error!=='interrupted')onError?.()};
  window.speechSynthesis.speak(u);return true;
 }catch{onError?.();return false;}
}
const reactionDurations={greet:3800,hint:4200,cheer:4500,encourage:3500};
export default function AnimatedGuide({onHelp,event,view,helpText,helpVisible,onCloseHelp,voice=false,onVoiceChange,paused=false,onPauseChange}){
 const [ambient,setAmbient]=useState('idle'),[reaction,setReaction]=useState(null),[announcement,setAnnouncement]=useState(null),[audioNotice,setAudioNotice]=useState('');
 const lastSpoken=useRef(null),latestVoice=useRef(voice);latestVoice.current=voice;
 const speak=text=>{setAudioNotice('');const ok=speakItalian(text,()=>setAudioNotice('Voce non disponibile: il messaggio rimane qui da leggere.'));return ok};
 useEffect(()=>{
  if(paused){setAmbient('idle');return;}
  let timer,stop,i=0,disposed=false;
  const run=()=>{if(disposed)return;const kind=['juggle','run','juggle'][i++%3];setAmbient(kind);stop=window.setTimeout(()=>{setAmbient('idle');timer=window.setTimeout(run,view==='quiz'?10000:6500);},kind==='run'?2600:3300);};
  timer=window.setTimeout(run,view==='quiz'?9000:5200);
  return()=>{disposed=true;window.clearTimeout(timer);window.clearTimeout(stop);};
 },[paused,view]);
 useEffect(()=>{
  if(!event)return;
  setReaction(event.kind);setAnnouncement(event.text||null);setAudioNotice('');
  const motionTimer=window.setTimeout(()=>setReaction(null),reactionDurations[event.kind]||3500);
  const messageTimer=window.setTimeout(()=>setAnnouncement(null),event.kind==='greet'?12500:9000);
  const text=event.voiceText===undefined?event.text:event.voiceText;
  if(latestVoice.current&&text&&lastSpoken.current!==event.id){
   lastSpoken.current=event.id;speak(text);
  }
  return()=>{window.clearTimeout(motionTimer);window.clearTimeout(messageTimer)};
 },[event]);
 const manual=helpVisible&&view!=='quiz',message=manual?helpText:announcement;
 const motion=paused?'idle':reaction||ambient;
 function toggleVoice(){
  if(voice){onVoiceChange(false);try{window.speechSynthesis?.cancel()}catch{}}
  else{onVoiceChange(true);speak(message||'Ciao, campione! Sono qui per aiutarti.');}
 }
 function close(){if(manual)onCloseHelp();else setAnnouncement(null);setAudioNotice('');}
 return <aside className="guide animated-guide" aria-label="Guida virtuale CR7">
  <div className="guide-dock">
   <button className="guide-button" onClick={onHelp} aria-label="Chiedi aiuto a Cristiano Ronaldo, guida virtuale">
    <span className={'guide-stage motion-'+motion+(paused?' paused':'')} data-motion={motion} role="img" aria-label="Cristiano Ronaldo animato a figura intera">
     <span className="guide-sprite"/>{motion==='juggle'&&!paused&&<span className="guide-ball" aria-hidden="true">⚽</span>}
    </span><span className="guide-name">CR7</span><b>AIUTO 💬</b>
   </button>
   <div className="guide-controls">
    <button className="guide-control" aria-label={voice?'Disattiva voce virtuale':'Attiva voce virtuale'} aria-pressed={voice} onClick={toggleVoice} title={voice?'Voce attiva':'Attiva voce'}>{voice?'🔊':'🔇'}</button>
    <button className="guide-control" aria-label={paused?'Riattiva animazioni':'Metti in pausa animazioni'} aria-pressed={paused} onClick={()=>onPauseChange(!paused)} title={paused?'Riprendi movimento':'Pausa movimento'}>{paused?'▶':'⏸'}</button>
   </div>
  </div>
  {message&&<div className="guide-bubble guide-dialog" role="status"><button className="close-guide-message" aria-label="Chiudi suggerimento" onClick={close}>×</button><strong>CR7 · Guida virtuale</strong><p>{message}</p><button className="guide-listen" onClick={()=>speak(message)}>🔊 Ascolta</button>{audioNotice&&<small>{audioNotice}</small>}</div>}
 </aside>
}
