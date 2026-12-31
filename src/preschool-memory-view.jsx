import React,{useEffect,useState,useRef} from 'react';
import {MEMORY_THEMES,memoryDeck,CARD_NAMES} from './preschool-memory.js';
import MemoryArt from './memory-art.jsx';
import {JuniorGuide} from './junior-guide.jsx';
const instructions='Gira una carta. Poi gira un’altra carta. Se sono uguali hai trovato una coppia! Se sono diverse, riprova. Trova tutte le coppie.';
export function MemoryPicker({profile,onPick,onBack,locked}){
 return <section className="little-play memory-picker"><button className="back-link" onClick={onBack}>← Isole</button><h1>🃏 Memory</h1><JuniorGuide profile={profile} activity="memory" src="/junior-audio/memory.mp3" fallback={instructions} locked={locked}/><h2>Scegli le tue carte</h2><div className="memory-themes">{MEMORY_THEMES.map(t=><button key={t.id} data-memory-theme={t.id} onClick={()=>onPick(t.id)} disabled={locked}><span className="memory-theme-icon"><MemoryArt card={t.cards[0]}/></span><b>{t.title}</b><span>▶</span></button>)}</div></section>
}
export default function MemoryGame({profile,draft,locked,onUpdate,onFinish,onBack,onThemes}){
 const deck=memoryDeck(profile.id,draft.theme,draft.round),[open,setOpen]=useState([]),[message,setMessage]=useState('Tocca una carta!'),timer=useRef(null),busy=useRef(false),first=useRef(null);
 useEffect(()=>()=>clearTimeout(timer.current),[]);
 useEffect(()=>{if(locked){clearTimeout(timer.current);setOpen([]);busy.current=false;first.current=null}},[locked]);
 const won=draft.matched.length===deck.length;
 function turn(i){if(locked||won||busy.current||draft.matched.includes(i)||first.current===i)return;
  if(first.current===null){first.current=i;setOpen([i]);setMessage('Tocca un’altra carta!');return}
  const a=first.current;first.current=null;busy.current=true;setOpen([a,i]);
  if(deck[a]===deck[i]){onUpdate(d=>({...d,matched:[...new Set([...d.matched,a,i])]}));setMessage('🌟 Una coppia!');setOpen([]);busy.current=false}
  else{onUpdate(d=>({...d,misses:d.misses+1}));setMessage('💛 Riprova con calma!');timer.current=setTimeout(()=>{setOpen([]);busy.current=false;setMessage('Tocca una carta!')},1100)}
 }
 return <section className="little-play memory-play"><button className="back-link" onClick={onBack}>← Isole</button><h1>🃏 Memory · {MEMORY_THEMES.find(t=>t.id===draft.theme).title}</h1><JuniorGuide profile={profile} activity="memory" src="/junior-audio/memory.mp3" fallback={instructions} locked={locked}/><div className="memory-progress" role="progressbar" aria-label="Coppie trovate" aria-valuemin={0} aria-valuemax={3} aria-valuenow={draft.matched.length/2}>{[0,1,2].map(i=><span key={i}>{i<draft.matched.length/2?'⭐':'☆'}</span>)}</div><div className="memory-board">{deck.map((card,i)=>{let matched=draft.matched.includes(i),visible=matched||open.includes(i);return <button className={'memory-card '+(visible?'revealed ':'')+(matched?'matched':'')} key={i} data-memory-card={i} aria-label={visible?CARD_NAMES[card]:'Carta '+(i+1)+' coperta'} disabled={locked||won||matched||visible||open.length===2} onClick={()=>turn(i)}>{visible?<><MemoryArt card={card}/>{matched&&<span className="memory-check">✓</span>}</>:<span className="memory-backmark" aria-hidden="true">?</span>}</button>})}</div><div className="little-feedback" role="status">{won?'🎉 Tutte le coppie!':message}</div>{won?<button className="little-next" onClick={onFinish} disabled={locked}>⭐ Conquista la stella!</button>:<button className="back-link" onClick={onThemes} disabled={locked}>Altri temi</button>}</section>
}
