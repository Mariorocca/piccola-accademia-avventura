import React,{useEffect,useState,useRef} from 'react';
import {difficultyOf} from './questions.js';
import {privatePortrait} from './portrait.js';
import './family-album.css';
const HOST='piccola-accademia-avventura-git-jarvis-acade-48eed8-gend-lamone.vercel.app';
export const albumEnabled=()=>[HOST,'localhost','127.0.0.1'].includes(location.hostname);
const FLAG='academy-nonni-sync-v1';
const SUBJECTS=['matematica','italiano','logica','geometria','geografia','scienze','inglese'];
const SUBJECT_NAMES=['Matematica','Italiano','Logica','Geometria','Geografia','Scienze e storia','Inglese'];
const JUNIOR=['colors','shapes','numbers','pairs','patterns','memory','stories','drawing'];
export function progressSnapshot(id,data){
 const keys=id==='ethan'?SUBJECTS:JUNIOR,categories=Object.fromEntries(keys.map(k=>[k,0]));
 let points=0,attempts=0;
 for(const a of Array.isArray(data?.attempts)?data.attempts:[]){
  const key=id==='ethan'?(a.subjectId||SUBJECTS[SUBJECT_NAMES.indexOf(a.subject)]):a.activity;
  if(!Object.hasOwn(categories,key))continue;
  categories[key]++;attempts++;
  if(id==='ethan')points+=Math.min(10,Math.max(0,Math.floor(Number(a.correct)||0)))*difficultyOf(a.difficulty).multiplier;
 }
 const stars=id==='ethan'?SUBJECTS.reduce((n,k)=>n+Math.max(0,Math.floor(Number(data.completed?.[k]?.stars)||0)),0):attempts;
 return {id,attempts,stars,points,categories};
}
export function useProgressSync(id,data){
 const snapshot=progressSnapshot(id,data),signature=JSON.stringify(snapshot);
 useEffect(()=>{
  let active=true;
  if(!albumEnabled()||snapshot.attempts===0)return;
  try{if(localStorage.getItem(FLAG)!=='yes'||localStorage.getItem('academy-nonni-last-'+id)===signature)return;}catch{return;}
  fetch('/api/nonni?action=publish&audience=family',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:signature,cache:'no-store'}).then(r=>{if(active&&r.ok)try{localStorage.setItem('academy-nonni-last-'+id,signature)}catch{}}).catch(()=>{});
  return()=>{active=false};
 },[id,signature]);
}
// The original group photograph uses the same private family-link capability
// as the individual portraits. No copy is placed in the shared gallery.
function FamilyCover({alt='',className=''}) {
 const [url,setUrl]=useState(null);
 useEffect(()=>{
  let active=true,owned=null;
  privatePortrait('cover').then(value=>{
   if(!value)return;
   if(!active){URL.revokeObjectURL(value);return;}
   owned=value;setUrl(value);
  }).catch(()=>{});
  return()=>{active=false;if(owned)URL.revokeObjectURL(owned);};
 },[]);
 return <span className={'family-cover-frame '+className}>{url?<img data-family-cover="true" src={url} alt={alt} draggable="false"/>:<span className="family-cover-fallback" aria-hidden="true">👪</span>}</span>;
}
export function AlbumButton({onClick,locked=false}){
 if(!albumEnabled())return null;
 return <button className="family-album-button" onClick={onClick} disabled={locked}><FamilyCover className="family-cover-tile"/><span className="family-album-button-copy"><strong>Famiglia e amici</strong><small>Le foto delle persone a cui vogliamo bene</small></span><span aria-hidden="true" className="family-album-arrow">›</span></button>
}
export default function FamilyAlbum({onBack,locked=false}){
 const [photos,setPhotos]=useState([]),[status,setStatus]=useState('Carico le fotografie…'),[selected,setSelected]=useState(null),dialog=useRef(null);
 useEffect(()=>{let live=true;fetch('/api/nonni?action=state&audience=family',{credentials:'same-origin',cache:'no-store'}).then(async r=>{if(!r.ok)throw Error();return r.json()}).then(d=>{if(live){setPhotos(d.gallery||[]);setStatus('')}}).catch(()=>{if(live)setStatus('L’album non è disponibile in questo momento. Riprova più tardi.')});return()=>{live=false};},[]);
 useEffect(()=>{if(locked){dialog.current?.close();setSelected(null)}},[locked]);
 function show(p){if(locked)return;setSelected(p);dialog.current?.showModal()}
 return <section className="family-album" aria-label="Famiglia e amici">
 <button className="back-link" onClick={onBack}>← Torna alle isole</button><div className="family-album-head"><FamilyCover alt="La nostra foto di famiglia" className="family-cover-hero"/><div className="family-album-head-copy"><span className="family-album-kicker">I NOSTRI RICORDI</span><h1>Famiglia e amici</h1><p>Le persone a cui vogliamo bene, i momenti felici e tutte le nostre avventure insieme!</p><span className="family-album-heart" aria-hidden="true">♥</span></div></div>
 {status?<p role="status">{status}</p>:photos.length===0?<div className="family-album-empty"><span aria-hidden="true">📷</span><p>Presto arrivano altre foto di famiglia e amici!</p></div>:<div className="family-album-grid">{photos.map(p=><button key={p.id} onClick={()=>show(p)} disabled={locked}><img src={'/api/nonni?action=photo&audience=family&id='+encodeURIComponent(p.id)} alt={p.caption||'Una foto di famiglia'} loading="lazy"/><strong>{p.caption||'Un bel ricordo'}</strong></button>)}</div>}
 <dialog ref={dialog} className="family-album-dialog" onClose={()=>setSelected(null)}><button className="secondary-button" onClick={()=>dialog.current?.close()}>✕ Chiudi</button>{selected&&<><img src={'/api/nonni?action=photo&audience=family&id='+encodeURIComponent(selected.id)} alt={selected.caption||'Foto di famiglia'}/><p>{selected.caption}</p></>}</dialog>
 </section>
}
