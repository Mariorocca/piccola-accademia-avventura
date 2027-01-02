import React,{useEffect,useRef,useState} from 'react';
import * as drawingBank from './drawing-bank.js';
import './drawing.css';
import {makeOutlineMask,floodFill} from './drawing-fill.js';
import Listen from './preschool-audio.jsx';
import {JuniorGuide} from './junior-guide.jsx';
const {nextDrawings}=drawingBank;

const COLORS=[['Rosso','#e3272e'],['Arancione','#ff8a22'],['Giallo','#ffdb38'],['Verde','#2aa84e'],['Azzurro','#4cc3ec'],['Blu','#244bc5'],['Viola','#914fcc'],['Rosa','#f575b1'],['Marrone','#80502c'],['Nero','#191919'],['Grigio','#9a9ca0'],['Bianco','#fff']];
const TOOLS=[['pencil','✏️','Matita',7],['marker','🖍️','Pennarello',32],['eraser','', 'Gomma',44],['fill','', 'Riempimento',0]];
const W=1440,H=1080;
const safeRead=k=>{try{return JSON.parse(localStorage.getItem(k)||'null')}catch{return null}};
const safeWrite=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}};
function selectSheets(key){
 const prior=safeRead(key);
 const sheets=nextDrawings(Array.isArray(prior)?prior:[]);
 safeWrite(key,sheets.map(d=>d.id));return sheets;
}
function Paper({sheet,locked,onBack,onDone,storageKey}){
 const canvas=useRef(),outline=useRef(),active=useRef(null),penSeen=useRef(false),history=useRef([]),mask=useRef(null);
 const [color,setColor]=useState(COLORS[0][1]),[tool,setTool]=useState('marker'),[dirty,setDirty]=useState(false),[undoable,setUndoable]=useState(false),[notice,setNotice]=useState(''),[ready,setReady]=useState(false);
 const key=storageKey+'-'+sheet.id;
 function context(){return canvas.current?.getContext('2d',{willReadFrequently:true});}
 function paint(stroke){
  const c=context();if(!c||!stroke.points.length)return false;
  if(stroke.tool==='fill'){
   if(!mask.current)return false;
   const image=c.getImageData(0,0,W,H);
   if(!floodFill(image,mask.current,...stroke.points[0],stroke.color))return false;
   c.putImageData(image,0,0);return true;
  }
  c.globalCompositeOperation=stroke.tool==='eraser'?'destination-out':'source-over';
  c.strokeStyle=c.fillStyle=stroke.color;c.lineWidth=TOOLS.find(t=>t[0]===stroke.tool)[3];c.lineCap=c.lineJoin='round';
  const [first,...rest]=stroke.points;
  c.beginPath();c.arc(first[0],first[1],c.lineWidth/2,0,Math.PI*2);c.fill();
  if(rest.length){c.beginPath();c.moveTo(...first);for(const p of rest)c.lineTo(...p);c.stroke();}
  c.globalCompositeOperation='source-over';return true;
 }
 function redraw(){const c=context();c?.clearRect(0,0,W,H);history.current.forEach(paint);}
 function save(){
  const strokes=history.current;
  try{const encoded=JSON.stringify(strokes);let used=0;for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k!==key&&k.startsWith(storageKey+'-'))used+=(localStorage.getItem(k)||'').length;}
  if(used+encoded.length>450000||!safeWrite(key,strokes))setNotice('Spazio disegni pieno. Salva il disegno come immagine per conservarlo.');else setNotice('');}
  catch{setNotice('Salvataggio locale non disponibile. Salva il disegno come immagine.');}
  setDirty(strokes.some(s=>s.tool!=='eraser'));setUndoable(strokes.length>0);
 }
 useEffect(()=>{
  const old=safeRead(key);
  if(Array.isArray(old))history.current=old.filter(s=>TOOLS.some(t=>t[0]===s?.tool)&&COLORS.some(c=>c[1]===s.color)&&Array.isArray(s.points)&&s.points.every(p=>Array.isArray(p)&&p.length===2&&p.every(Number.isFinite)));
  let stopped=false;
  async function prepare(){
   try{
    await outline.current.decode();if(stopped)return;
    const layer=document.createElement('canvas');layer.width=W;layer.height=H;
    const ctx=layer.getContext('2d',{willReadFrequently:true});
    ctx.fillStyle='#fff';ctx.fillRect(0,0,W,H);ctx.drawImage(outline.current,0,0,W,H);
    mask.current=makeOutlineMask(ctx.getImageData(0,0,W,H));
    redraw();save();setReady(true);
   }catch{if(!stopped)setNotice('Il disegno non si è caricato. Torna ai disegni e riprova.');}
  }
  prepare();return()=>{stopped=true;mask.current=null;};
 },[key]);
 useEffect(()=>{if(locked&&active.current){active.current=null;save();}},[locked]);
 function xy(e){const b=canvas.current.getBoundingClientRect();return [Math.round(Math.max(0,Math.min(W-1,(e.clientX-b.left)*W/b.width))),Math.round(Math.max(0,Math.min(H-1,(e.clientY-b.top)*H/b.height)))];}
 function down(e){
  if(locked||!ready||e.button!==0||e.pointerType==='touch'&&penSeen.current)return;
  if(e.pointerType==='pen'){penSeen.current=true;if(active.current?.type==='touch'){history.current.pop();active.current=null;redraw();}}
  if(active.current)return;
  e.preventDefault();
  const stroke={tool,color,points:[xy(e)]};
  if(tool==='fill'){if(paint(stroke)){history.current.push(stroke);save();}return;}
  e.currentTarget.setPointerCapture(e.pointerId);
  history.current.push(stroke);active.current={id:e.pointerId,stroke,type:e.pointerType};paint(stroke);
 }
 function move(e){
  const a=active.current;if(locked||!a||a.id!==e.pointerId)return;e.preventDefault();
  const events=e.nativeEvent.getCoalescedEvents?.()||[];const samples=events.length?events:[e];
  for(const sample of samples){const pt=xy(sample),prev=a.stroke.points.at(-1);if(Math.hypot(pt[0]-prev[0],pt[1]-prev[1])<2)continue;
   a.stroke.points.push(pt);paint({...a.stroke,points:[prev,pt]});
  }
 }
 function end(e){if(active.current?.id!==e.pointerId)return;active.current=null;save();}
 function undo(){if(locked||active.current)return;history.current.pop();redraw();save();}
 function clear(){if(locked||!confirm('Vuoi cancellare tutti i colori di questo disegno?'))return;history.current=[];redraw();save();}
 async function download(){
  if(locked)return;try{await outline.current.decode();const c=document.createElement('canvas');c.width=W;c.height=H;const ctx=c.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,W,H);ctx.drawImage(canvas.current,0,0);ctx.globalCompositeOperation='multiply';ctx.drawImage(outline.current,0,0,W,H);const blob=await new Promise(r=>c.toBlob(r,'image/png'));if(!blob)throw Error();const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='disegno-'+sheet.id+'.png';a.click();setTimeout(()=>URL.revokeObjectURL(url),60000);setNotice('Disegno pronto da salvare.');}catch{setNotice('Non riesco a salvare il disegno. Riprova.');}
 }
 return <section className="drawing-studio" aria-label="Foglio da colorare">
 <div className="drawing-top"><button className="back-link" onClick={onBack}>← Disegni</button><h1>{sheet.title}</h1><button type="button" className="drawing-finish" disabled={locked||!dirty} onClick={onDone}>✓ Finito!</button></div>
 <div className="drawing-controls"><Listen src="/junior-audio/drawing.mp3" label="Ascolta come si disegna" disabled={locked}/>
  <div className="drawing-tools" aria-label="Strumenti">{TOOLS.map(([id,icon,label])=><button key={id} type="button" aria-pressed={tool===id} disabled={locked||!ready} onClick={()=>setTool(id)}><span aria-hidden="true">{id==='eraser'?<svg viewBox="0 0 32 32" width="28" height="28"><path d="M6 19 19 5q2-2 4 0l6 6q2 2 0 4L16 29H9l-5-5q-2-2 2-5Z" fill="#fa88ad" stroke="#293848" strokeWidth="2"/><path d="m6 19 10 10H9l-5-5q-2-2 2-5Z" fill="#f9e5e9" stroke="#293848" strokeWidth="2"/></svg>:id==='fill'?<svg viewBox="0 0 32 32" width="28" height="28"><path d="M5 13 16 3l11 11-11 11L5 14Z" fill="#d5e6fc" stroke="#293848" strokeWidth="2" strokeLinejoin="round"/><path d="m5 13 11 11 11-10L16 17Z" fill="#5b93e8" stroke="#293848" strokeWidth="1.5"/><path d="M10 8c-4-8 10-8 9 0" fill="none" stroke="#293848" strokeWidth="2"/><path d="M27 18q-5 6-5 9a5 5 0 0 0 10 0q0-3-5-9Z" fill="#5b93e8" stroke="#293848" strokeWidth="1.5"/></svg>:icon}</span>{label}</button>)}</div>
  <div className="drawing-palette" aria-label="Tavolozza dei colori">{COLORS.map(([name,value])=><button type="button" key={name} aria-label={name} aria-pressed={value===color&&tool!=='eraser'} style={{'--swatch':value}} disabled={locked||!ready} onClick={()=>{setColor(value);if(tool==='eraser')setTool('marker')}}><span/></button>)}</div>
 </div>
 <div className="drawing-paper" data-tool={tool}><canvas data-drawing-canvas width={W} height={H} ref={canvas} aria-label="Disegna con Apple Pencil o con il dito" onContextMenu={e=>e.preventDefault()} onPointerDown={down} onPointerMove={move} onPointerUp={end} onPointerCancel={end} onLostPointerCapture={end}/><img ref={outline} src={sheet.src} draggable="false" alt=""/></div>
 <div className="drawing-actions"><button disabled={locked||!undoable} onClick={undo}>↶ Annulla</button><button disabled={locked||!undoable} onClick={clear}>🗑 Ricomincia</button><button disabled={locked||!dirty} onClick={download}>⬇ Salva disegno</button></div>{notice&&<small role="status">{notice}</small>}
 </section>
}
export default function Drawing({profile,storageKey,locked,onBack,onFinish}){
 const key=storageKey+'-drawing-v1';
 const [sheets]=useState(()=>selectSheets(key+'-last')),[sheet,setSheet]=useState(null),[archive,setArchive]=useState(false);
 if(sheet)return <Paper key={sheet.id} sheet={sheet} locked={locked} storageKey={key} onBack={()=>setSheet(null)} onDone={()=>onFinish()}/>;
 const catalog=[...new Map([...(drawingBank.DRAWINGS||[]),...(drawingBank['LEGACY_DRAWINGS']||[])].map(d=>[d.id,d])).values()];
 const saved=catalog.filter(d=>{const v=safeRead(key+'-'+d.id);return Array.isArray(v)&&v.some(stroke=>stroke?.tool!=='eraser'&&stroke.points?.length>0)});
 const choices=archive?saved:sheets;
 return <section className="drawing-gallery" aria-label={archive?'I miei disegni':'Scegli un disegno'}>
 <button className="back-link" onClick={archive?()=>setArchive(false):onBack}>← {archive?'Nuovi disegni':'Isole'}</button><h1>{archive?'📁 I miei disegni':'🖍️ Isola del disegno'}</h1><p>{archive?'Riprendi uno dei tuoi disegni salvati su questo dispositivo.':'Scegli il tuo disegno, poi colora come vuoi!'}</p>
 {!archive&&<><Listen src="/junior-audio/drawing.mp3" label="Ascolta come si disegna" disabled={locked}/>{saved.length>0&&<button className="drawing-archive-button" disabled={locked} onClick={()=>setArchive(true)}>📁 I miei disegni ({saved.length})</button>}<JuniorGuide profile={profile} activity="drawing" locked={locked}/></>}
 <div className="drawing-grid">{choices.map(d=><button key={d.id} data-drawing={d.id} disabled={locked} onClick={()=>setSheet(d)}><img src={d.src} alt="" draggable="false"/><strong>{d.title}</strong>{archive&&<small>Riprendi</small>}</button>)}</div>{archive&&!saved.length&&<p>Non ci sono ancora disegni salvati.</p>}</section>
}
