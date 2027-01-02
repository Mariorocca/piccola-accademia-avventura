import React,{useEffect,useState,useRef,useMemo} from 'react';
import {MEMORY_THEMES,MEMORY_SIZES,memoryDeck,CARD_NAMES} from './preschool-memory.js';
import MemoryArt from './memory-art.jsx';
import {JuniorGuide} from './junior-guide.jsx';
import './memory-upgrade.css';

const instructions='Gira una carta, poi un’altra. Se sono uguali hai trovato una coppia! Trova tutte le coppie.';
export function MemoryPicker({profile,onPick,onBack,locked}){
 const [size,setSize]=useState(12);
 return <section className="little-play memory-picker memory-upgrade"><button className="back-link" onClick={onBack}>← Isole</button><div className="memory-heading"><p>ISOLA DELLA MEMORIA</p><h1>Memory</h1><span>Allenati a diventare un campione della memoria!</span></div><JuniorGuide profile={profile} activity="memory" src="/junior-audio/memory.mp3" fallback={instructions} locked={locked}/>
 <h2>Quante carte vuoi girare?</h2><div className="memory-levels" role="group" aria-label="Numero di carte">{MEMORY_SIZES.map(n=><button type="button" key={n} disabled={locked} className="memory-level" data-memory-size={n} aria-pressed={size===n} onClick={()=>setSize(n)}><span className="memory-mini-deck" aria-hidden="true">▤</span><strong>{n} carte</strong><small>{n/2} coppie · {n===12?'Avventura':'Super sfida'}</small></button>)}</div>
 <h2>Scegli le tue carte</h2><div className="memory-theme-grid">{MEMORY_THEMES.map(t=><button key={t.id} data-memory-theme={t.id} onClick={()=>onPick(t.id,size)} disabled={locked}><span className={'memory-theme-scene theme-'+t.id} aria-hidden="true"><MemoryArt card={t.cards[0]}/><MemoryArt card={t.cards[t.id==='rescue'?6:t.id==='stitch'?9:1]}/><MemoryArt card={t.cards[t.id==='rescue'?7:t.id==='stitch'?11:2]}/></span><strong>{t.title}</strong><small>{t.subtitle}</small><span className="memory-theme-arrow" aria-hidden="true">›</span></button>)}</div></section>
}
export default function MemoryGame({profile,draft,locked,onUpdate,onFinish,onBack,onThemes}){
 const size=draft.size??6;
 const deck=useMemo(()=>memoryDeck(profile.id,draft.theme,draft.round,size,draft.variant??0),[profile.id,draft.theme,draft.round,size,draft.variant]),[open,setOpen]=useState([]),[message,setMessage]=useState('Tocca una carta!'),timer=useRef(null),busy=useRef(false),first=useRef(null);
 useEffect(()=>()=>clearTimeout(timer.current),[]);
 useEffect(()=>{if(locked){clearTimeout(timer.current);setOpen([]);busy.current=false;first.current=null}},[locked]);
 const won=draft.matched.length===deck.length;
 const found=draft.matched.length/2;
 function turn(i){if(locked||won||busy.current||draft.matched.includes(i)||first.current===i)return;
  if(first.current===null){first.current=i;setOpen([i]);setMessage('Tocca un’altra carta!');return}
  const a=first.current;first.current=null;busy.current=true;setOpen([a,i]);
  if(deck[a]===deck[i]){onUpdate(d=>({...d,matched:[...new Set([...d.matched,a,i])]}));setMessage('🌟 Una coppia!');setOpen([]);busy.current=false}
  else{onUpdate(d=>({...d,misses:d.misses+1}));setMessage('💛 Riprova con calma!');timer.current=setTimeout(()=>{setOpen([]);busy.current=false;setMessage('Tocca una carta!')},1100)}
 }
 return <section className="little-play memory-play memory-upgrade"><button className="back-link" onClick={onBack}>← Isole</button><div className="memory-heading"><p>MEMORY · {size} CARTE</p><h1>{MEMORY_THEMES.find(t=>t.id===draft.theme).title}</h1></div><JuniorGuide profile={profile} activity="memory" src="/junior-audio/memory.mp3" fallback={instructions} locked={locked}/>
 <div className="memory-quest"><div className="memory-progress" role="progressbar" aria-label="Coppie trovate" aria-valuemin={0} aria-valuemax={deck.length/2} aria-valuenow={found}><span className="memory-count"><b>{found}</b> / {deck.length/2} coppie</span><span className="memory-progress-track"><span style={{width:found/(deck.length/2)*100+'%'}}/></span></div><span className="memory-remaining">{deck.length/2-found} da trovare</span></div>
 <div className={'memory-board board-'+size} data-deck-size={size}>{deck.map((card,i)=>{let matched=draft.matched.includes(i),visible=matched||open.includes(i);return <button className={'memory-card '+(visible?'revealed ':'')+(matched?'matched':'')} key={i} data-memory-card={i} aria-label={visible?CARD_NAMES[card]:'Carta '+(i+1)+' coperta'} disabled={locked||won||matched||visible||open.length===2} onClick={()=>turn(i)}>{visible?<><MemoryArt card={card}/>{matched&&<span className="memory-check">✓</span>}</>:<span className="memory-backmark" aria-hidden="true"><svg viewBox="0 0 80 80"><path d="M40 5 75 40 40 75 5 40Z" fill="none" stroke="currentColor" strokeWidth="2"/><circle cx="40" cy="40" r="24" fill="none" stroke="currentColor" strokeWidth="2"/><path d="m40 12 5 22 23 6-23 5-5 23-6-23-22-5 22-6Z" fill="currentColor" opacity=".85"/><circle cx="40" cy="40" r="6" fill="#18364b" stroke="currentColor" strokeWidth="2"/></svg></span>}</button>})}</div>
 <div className="little-feedback" role="status">{won?'🎉 Tutte le coppie!':message}</div>{won?<button className="little-next" onClick={onFinish} disabled={locked}>⭐ Conquista la stella!</button>:<button className="back-link" onClick={onThemes} disabled={locked}>Altri temi</button>}</section>
}
