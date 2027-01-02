import React,{useEffect,useRef,useState} from 'react';
import {ACTIVITIES,FAMILY_PROFILES,COLORS,GAME_LENGTH,familyKeys,makeGame,readPreschool,emptyPreschool,cleanPreschool} from './family-profiles.js';
import {privatePortrait} from './portrait.js';
import Practical,{WorkedExample} from './preschool-practical.jsx';
import ParentNonni from './parent-nonni.jsx';
import FamilyAlbum,{AlbumButton,useProgressSync,albumEnabled} from './family-album.jsx';
import {JuniorGuide,JuniorCelebration} from './junior-guide.jsx';
import Drawing from './drawing.jsx';
import PreschoolMap from './preschool-map.jsx';
import MemoryGame,{MemoryPicker} from './preschool-memory-view.jsx';
import Listen from './preschool-audio.jsx';
import {storyFor,STORIES} from './preschool-stories.js';
import UsageTimer from './usage-timer.jsx';
import './family.css';

function ProfilePortrait({profile}){
 const [portrait,setPortrait]=useState(null);
 useEffect(()=>{let ended=false,url;setPortrait(null);privatePortrait(profile.id).then(s=>{url=s;if(s&&!ended)setPortrait(s);else if(s)URL.revokeObjectURL(s);});return()=>{ended=true;if(url)URL.revokeObjectURL(url)}},[profile.id]);
 return portrait?<img src={portrait} alt="" draggable="false" data-portrait={profile.id}/>:<span aria-hidden="true">{profile.symbol}</span>;
}
export function FamilySelector({onSelect}){
 const [parentView,setParentView]=useState(false),[pinOpen,setPinOpen]=useState(false),[pin,setPin]=useState(''),[error,setError]=useState('');
 function check(e){e.preventDefault();if(pin===parentPin()){setPin('');setError('');setPinOpen(false);setParentView(true);}else{setError('PIN non corretto.');setPin('');}}
 if(parentView)return <main className="family-parent-hub"><button className="back-link" onClick={()=>setParentView(false)}>← Torna ai bambini</button><p className="eyebrow">AREA GENITORI</p><h1>🔒 Area genitori</h1><ParentNonni pin={parentPin()}/><p>Per visualizzare i compiti, il tempo e i progressi locali entra nel profilo del bambino e apri Genitori.</p></main>;
 return <main className="family-select" aria-label="Scegli il tuo profilo">
  <span className="family-logo" aria-hidden="true">🧭</span><p className="eyebrow">PICCOLA ACCADEMIA DELL’AVVENTURA</p>
  <h1>Tre fratelli, tre avventure!</h1><p>Tocca la tua icona per iniziare.</p>
  <div className="family-cards">{FAMILY_PROFILES.map(p=><button key={p.id} className={'family-card '+p.theme} aria-label={p.name.toUpperCase()} onClick={()=>onSelect(p.id)}>
   <span className="family-avatar"><ProfilePortrait key={p.id} profile={p}/></span>
   <strong>{p.name.toUpperCase()}</strong><b>{p.world}</b><span className="family-enter" aria-hidden="true">▶</span>
  </button>)}</div>
  <p className="family-foot">I tuoi progressi restano solo nel tuo mondo. 🌟</p>
  {albumEnabled()&&<button className="parent-button family-parent-entry" onClick={()=>{setPin('');setError('');setPinOpen(true)}}>🔒 Area genitori</button>}
  {pinOpen&&<div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="Area genitori"><form className="pin-modal" onSubmit={check}><button type="button" className="modal-close" onClick={()=>{setPinOpen(false);setPin('')}}>×</button><h2>🔒 Area genitori</h2><p>Inserisci il PIN.</p><input type="password" aria-label="PIN genitori" inputMode="numeric" autoComplete="off" maxLength={8} value={pin} onChange={e=>setPin(e.target.value)}/>{error&&<p role="alert" className="error">{error}</p>}<button className="primary-button" type="submit">Entra</button></form></div>}
 </main>
}
const shapes={
 cerchio:<circle cx="50" cy="50" r="38"/>,quadrato:<rect x="13" y="13" width="74" height="74" rx="4"/>,
 triangolo:<path d="M50 9L95 88H5Z"/>,stella:<path d="M50 4L63 35L97 38L71 61L79 95L50 77L21 95L29 61L3 38L37 35Z"/>,
 cuore:<path d="M50 89C37 77 8 57 8 32C8 9 35 3 50 25C65 3 92 9 92 32C92 57 63 77 50 89Z"/>
};
function label(v){if(v.kind==='color')return COLORS[v.value].label;if(v.kind==='shape')return v.value;if(v.kind==='count'||v.kind==='dots')return v.value+' elementi';return String(v.value);}
function Visual({v}){
 if(v.kind==='color')return <span className="little-color" style={{background:COLORS[v.value].value}} role="img" aria-label={label(v)}/>;
 if(v.kind==='shape')return <svg className="little-shape" viewBox="0 0 100 100" aria-label={label(v)} role="img">{shapes[v.value]}</svg>;
 if(v.kind==='count'||v.kind==='dots')return <span className={'little-count '+(v.kind==='dots'?'dots':'')} role="img" aria-label={label(v)}>{Array.from({length:v.value},(_,i)=><span key={i} aria-hidden="true">{v.kind==='dots'?'●':v.item}</span>)}</span>;
 if(v.kind==='pattern')return <span className="little-pattern" role="img" aria-label={'Sequenza '+v.value.join(' ')+' punto interrogativo'}>{[...v.value,'❔'].map((x,i)=><span key={i}>{x}</span>)}</span>;
 return <span className="little-object" role="img" aria-label={label(v)}>{v.value}</span>;
}
function parentPin(){try{const p=JSON.parse(localStorage.getItem(familyKeys('ethan').progress)||'null')?.parentPin;return /^[0-9]{4,8}$/.test(String(p??''))?String(p):'1239'}catch{return '1239'}}
export default function LittleWorld({profile,onExit}){
 const keys=familyKeys(profile.id),mainRef=useRef(null);
 const [data,setData]=useState(()=>readPreschool(keys.progress,profile.id)),[activity,setActivity]=useState(null),[view,setView]=useState('home');
 const [locked,setLocked]=useState(false),[request,setRequest]=useState(0),[pin,setPin]=useState(''),[auth,setAuth]=useState(false),[pinError,setPinError]=useState(false),[storageError,setStorageError]=useState(false),[notice,setNotice]=useState('');
 useEffect(()=>{try{localStorage.setItem(keys.progress,JSON.stringify(data));setStorageError(false)}catch{setStorageError(true)}},[data,keys.progress]);
 useEffect(()=>{if(locked){setAuth(false);setPin('');if(view==='parent'||view==='pin')setView('home')}},[locked,view]);
 useEffect(()=>{mainRef.current?.scrollTo({top:0,behavior:'instant'});},[view]);
 const selected=ACTIVITIES.find(a=>a.id===activity),draft=activity?data.drafts[activity]:null,game=draft&&activity!=='memory'?makeGame(profile.id,activity,draft.round):null,question=draft&&game?.[draft.index];
 useProgressSync(profile.id,data);
 const total=data.attempts.length;
 function go(v){setView(v);window.scrollTo({top:0,behavior:'instant'})}
 function start(a){if(locked)return;setActivity(a.id);if(a.id==='drawing'){go('drawing');return;}if(a.id==='memory'){go(data.drafts.memory?'memory':'themes');return;}setData(d=>d.drafts[a.id]?d:{...d,drafts:{...d.drafts,[a.id]:{round:d.rounds[a.id]||0,index:0,misses:0,ready:false,solved:false,lastWrong:null}}});go('play')}
 function pickMemory(theme,size=12){if(locked)return;setActivity('memory');setData(d=>({...d,drafts:{...d.drafts,memory:{round:d.rounds.memory||0,theme,size,variant:Date.now(),matched:[],misses:0}}}));go('memory')}
 function finishMemory(){if(locked||draft?.matched?.length!==(draft?.size??6))return;setData(d=>{const entry=d.drafts.memory;if(entry?.matched?.length!==(entry?.size??6))return d;const drafts={...d.drafts};delete drafts.memory;return {...d,drafts,rounds:{...d.rounds,memory:entry.round+1},attempts:[...d.attempts,{activity:'memory',round:entry.round,misses:entry.misses,date:new Date().toISOString()}]}});go('done')}
 function finishDrawing(){if(locked)return;setData(d=>{const round=d.rounds.drawing||0;return {...d,rounds:{...d.rounds,drawing:round+1},attempts:[...d.attempts,{activity:'drawing',round,misses:0,date:new Date().toISOString()}]}});go('done')}
 function update(fn){setData(d=>{const entry=d.drafts[activity];if(!entry)return d;return {...d,drafts:{...d.drafts,[activity]:fn(entry)}}})}
 function choose(i){if(locked||!question||draft.solved||(activity==='stories'&&!draft.ready))return;update(d=>d.solved?d:(i===question.ok?{...d,solved:true,lastWrong:null}:{...d,misses:d.misses+1,lastWrong:i}));}
 function next(){
  if(locked||!draft?.solved)return;
  if(draft.index<GAME_LENGTH-1){update(d=>d.solved&&d.index===draft.index?{...d,index:d.index+1,ready:activity==='stories',solved:false,lastWrong:null}:d);return;}
  setData(d=>{const entry=d.drafts[activity];if(!entry?.solved||entry.index!==GAME_LENGTH-1)return d;
   const drafts={...d.drafts};delete drafts[activity];
   return {...d,drafts,rounds:{...d.rounds,[activity]:entry.round+1},attempts:[...d.attempts,{activity,round:entry.round,misses:entry.misses,date:new Date().toISOString()}]};
  });go('done')
 }
 function check(e){e.preventDefault();if(pin===parentPin()){setAuth(true);setPinError(false);setPin('');go('parent')}else{setPinError(true);setPin('')}}
 function exportData(){const u=URL.createObjectURL(new Blob([JSON.stringify({app:'piccola-accademia-junior',profile:profile.id,data})],{type:'application/json'}));const a=document.createElement('a');a.href=u;a.download='accademia-'+profile.id+'-backup.json';a.click();setTimeout(()=>URL.revokeObjectURL(u),1000)}
 async function importData(f){if(!auth||!f)return;try{const p=JSON.parse(await f.text());if(p.app!=='piccola-accademia-junior'||p.profile!==profile.id||p.data?.version!==1||!Array.isArray(p.data.attempts))throw Error();setData(cleanPreschool(p.data,profile.id));setNotice('Progressi ripristinati.')}catch{setNotice('Backup non valido per questo profilo. ')}}
 return <div className={'little-world '+profile.theme} data-profile={profile.id}>
  <header className="little-header"><button className="family-back" onClick={onExit} aria-label="Cambia bambino">🏠 <span>Bambini</span></button><span className="little-name">{profile.symbol} <b>{profile.name.toUpperCase()}</b></span><UsageTimer storageKey={keys.time} parentPin={parentPin()} request={request} onLockedChange={setLocked} onExit={onExit}/><button className="family-back" onClick={()=>{setAuth(false);setPin('');setPinError(false);go('pin')}} aria-label="Genitori">🔒 <span>Genitori</span></button></header>
  <main className="little-main" ref={mainRef}>
  {storageError&&<p role="alert">Non è possibile salvare i progressi su questo browser.</p>}
  {view==='home'&&<><section className="little-hero"><span className="little-hero-icon junior-portrait" aria-hidden="true"><ProfilePortrait key={profile.id} profile={profile}/></span><div><p className="eyebrow">LA TUA AVVENTURA</p><h1>Ciao, {profile.name}!</h1><p>{profile.world}</p></div><div className="little-stars" aria-label={total+' stelle'}>⭐ <strong>{total}</strong></div></section>
   <div className="junior-home-guide"><JuniorGuide profile={profile} locked={locked}/></div>
   <PreschoolMap profile={profile} data={data} onStart={start}/>
   <AlbumButton onClick={()=>go('nonni')} locked={locked}/>
   <Practical locked={locked}/>
   </>}
  {view==='drawing'&&<Drawing profile={profile} storageKey={keys.progress} locked={locked} onBack={()=>go('home')} onFinish={finishDrawing}/>}
  {view==='nonni'&&<><FamilyAlbum onBack={()=>go('home')} locked={locked}/><JuniorGuide profile={profile} activity="album" locked={locked}/></>}
  {view==='themes'&&<MemoryPicker profile={profile} onPick={pickMemory} onBack={()=>go('home')} locked={locked}/>}
  {view==='memory'&&draft&&<MemoryGame key={profile.id+'-'+draft.round+'-'+draft.theme+'-'+(draft.variant??0)} profile={profile} draft={draft} locked={locked} onUpdate={update} onFinish={finishMemory} onBack={()=>go('home')} onThemes={()=>go('themes')}/>}
  {view==='play'&&question&&<section className="little-play" aria-label={selected.title}><button className="back-link" onClick={()=>go('home')}>← Isole</button><h1>{selected.icon} {selected.title}</h1>
   <JuniorGuide key={activity+'-help-'+draft.index} profile={profile} activity={activity} src={'/junior-audio/'+activity+'.mp3'} fallback={selected.instruction} locked={locked}/>
   <WorkedExample key={activity} activity={activity}/>
   <div className="little-steps" role="progressbar" aria-label="Sfide completate" aria-valuenow={draft.index+(draft.solved?1:0)} aria-valuemin={0} aria-valuemax={GAME_LENGTH}>{Array.from({length:GAME_LENGTH},(_,i)=><span key={i} className={i<draft.index||(i===draft.index&&draft.solved)?'complete':i===draft.index?'current':''}>{i<draft.index||(i===draft.index&&draft.solved)?'★':'☆'}</span>)}</div>
   {activity==='stories'&&!draft.ready?<div className="junior-story"><h2>{storyFor(draft.round).title}</h2><div className="story-art" aria-hidden="true">{storyFor(draft.round).art.map((x,i)=><span key={i}>{x}</span>)}</div><Listen src={'/junior-audio/story-'+(draft.round%STORIES.length)+'.mp3'} label="Ascolta la fiaba" fallback={storyFor(draft.round).text} disabled={locked}/><p>{storyFor(draft.round).text}</p><button className="little-next" onClick={()=>update(d=>({...d,ready:true}))}>▶ Giochiamo!</button></div>:
    <><p className="little-instruction">{activity==='stories'?question.prompt:selected.instruction}</p>
     {activity==='stories'?<><Listen key={question.id} src={'/junior-audio/story-'+(draft.round%STORIES.length)+'-q'+draft.index+'.mp3'} label="Ascolta la domanda" fallback={question.prompt} disabled={locked}/><button className="back-link" onClick={()=>update(d=>({...d,ready:false}))}>📖 Ascolta ancora la fiaba</button></>:<div className="little-cue"><span className="cue-badge">{activity==='patterns'?'Completa la sequenza':'👀 CERCA QUESTA FIGURA'}</span><Visual v={question.cue}/><span className="cue-arrow" aria-hidden="true">↓</span></div>}
     <div className="little-choices">{question.choices.map((v,i)=><button key={i} data-choice={i} aria-label={label(v)} className={'little-choice '+(draft.solved&&i===question.ok?'right':draft.lastWrong===i?'retry':'')} disabled={draft.solved||locked} onClick={()=>choose(i)}><Visual v={v}/>{draft.solved&&i===question.ok&&<span className="choice-check">✓</span>}</button>)}</div>
     <div className="little-feedback" role="status">{draft.solved?'🌟 Bravissimo!':draft.lastWrong!==null?'💛 Riprova con calma!':'Tocca una figura 👆'}</div>
     {draft.solved&&<button className="little-next" onClick={next}>{draft.index===GAME_LENGTH-1?'⭐ Conquista la stella!':'Avanti ➜'}</button>}
    </>}
   </section>}
  {view==='done'&&<section className="little-done"><JuniorGuide profile={profile} activity="done" locked={locked}/><JuniorCelebration profile={profile} locked={locked}/><h1>Bravo, {profile.name}!</h1><p>Hai conquistato una stella!</p><strong>{total} ⭐</strong><button className="little-next" onClick={()=>start(selected)}>🔁 Gioca ancora</button><button className="family-back" onClick={()=>go('home')}>🏠 Altri giochi</button></section>}
  {view==='pin'&&<section className="little-parent"><button className="back-link" onClick={()=>go('home')}>← Giochi</button><h1>🔒 Genitori · {profile.name}</h1><form onSubmit={check}><label>PIN genitori<input type="password" inputMode="numeric" maxLength={8} aria-label="PIN genitori" value={pin} onChange={e=>setPin(e.target.value)}/></label>{pinError&&<p role="alert">PIN non corretto.</p>}<button type="submit" className="primary-button">Entra</button></form></section>}
  {view==='parent'&&auth&&<section className="little-parent"><button className="back-link" onClick={()=>{setAuth(false);go('home')}}>← Giochi</button><h1>Progressi di {profile.name}</h1><ParentNonni pin={parentPin()}/><p>{total} giochi completati · {total} stelle</p>{ACTIVITIES.map(a=><div className="parent-row" key={a.id}><span>{a.icon} {a.title}</span><b>{data.rounds[a.id]||0} ⭐</b></div>)}
   <p>Proponi brevi giochi insieme; nessun punteggio negativo o confronto fra fratelli. Le stelle registrano le attività esplorate, non misurano il valore del bambino. Le attività con oggetti veri sono importanti quanto i giochi digitali.</p><button className="secondary-button" onClick={()=>setRequest(n=>n+1)}>⏱ Prolunga il tempo</button>
   <h2>Backup del profilo</h2><button className="secondary-button" onClick={exportData}>Esporta progressi</button><label className="backup-import">Ripristina da file<input type="file" accept=".json,application/json" onChange={e=>{importData(e.target.files?.[0]);e.target.value=''}}/></label><button className="danger-button" onClick={()=>{if(confirm('Azzera solo i progressi di '+profile.name+'?')){setData(emptyPreschool());setNotice('Progressi azzerati.')}}}>Azzera i progressi di {profile.name}</button>{notice&&<p role="status">{notice}</p>}<p className="fine-print">Salvataggio locale, distinto per bambino e dispositivo. Il PIN è lo stesso di Ethan su questo browser. Il PIN non è un’autenticazione di sicurezza.</p></section>}
  </main>
 </div>
}
