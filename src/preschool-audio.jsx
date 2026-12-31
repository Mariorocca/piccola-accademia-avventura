import React,{useRef,useEffect,useState} from 'react';
let activeAudio=null;
export default function Listen({src,label='Ascolta come si gioca',fallback,disabled=false,onStart}){
 const audio=useRef(null),[playing,setPlaying]=useState(false),[error,setError]=useState(false);
 useEffect(()=>{setPlaying(false);setError(false);const el=audio.current;return()=>{el?.pause();if(activeAudio===el){activeAudio=null;window.speechSynthesis?.cancel()}}},[src,disabled]);
 async function play(){
  if(disabled)return;
  const el=audio.current;if(!el)return;
  if(playing){el.pause();window.speechSynthesis?.cancel();setPlaying(false);return;}
  onStart?.();activeAudio?.pause();window.speechSynthesis?.cancel();activeAudio=el;setError(false);el.currentTime=0;
  try{await el.play()}catch{if(fallback&&'speechSynthesis'in window){const u=new SpeechSynthesisUtterance(fallback);u.lang='it-IT';u.rate=.87;u.onend=()=>setPlaying(false);u.onerror=()=>{setPlaying(false);setError(true)};window.speechSynthesis.cancel();setPlaying(true);window.speechSynthesis.speak(u)}else setError(true)}
 }
 return <div className="junior-listen"><button type="button" className="junior-audio" onClick={play} disabled={disabled} aria-label={label}><span aria-hidden="true">{playing?'⏹':'🔊'}</span>{playing?'Ferma audio':label}</button><audio ref={audio} src={src} preload="none" onPlay={()=>setPlaying(true)} onPause={()=>setPlaying(false)} onEnded={()=>setPlaying(false)}/>{error&&<small role="status">Audio non disponibile. Chiedi a un grande.</small>}</div>
}
