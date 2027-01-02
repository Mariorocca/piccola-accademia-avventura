import React,{useEffect,useRef,useState,useId} from 'react';
import {HOME,port,voyagePath,routePosition,smoothRoute,travelDuration,smoothHeading} from './voyage-route.js';
import './adventure-map.css';
import {SeasonalMapLayer,useSeason,seasonInfo} from './seasonal-map.jsx';

const SCENES={
 matematica:{chapter:'I · Il castello',line:'Attracca sotto le mura del castello. Il tesoro dei numeri ti aspetta!',x:20,y:18,tone:'#ffce84',effect:'sun'},
 italiano:{chapter:'II · La biblioteca',line:'Tra gli antichi libri si nascondono storie e parole da scoprire.',x:17,y:47,tone:'#ffceab',effect:'dust'},
 logica:{chapter:'III · La grotta',line:'Le luci dei cristalli indicano la via. Ogni enigma apre un nuovo passaggio.',x:49,y:43,tone:'#8bd9ff',effect:'crystals'},
 geometria:{chapter:'IV · Le rovine',line:'Le antiche rovine custodiscono i segreti delle forme.',x:82,y:48,tone:'#ffe0a4',effect:'dust'},
 geografia:{chapter:'V · La montagna',line:'Tra le cime e i sentieri, scopri la mappa del mondo!',x:76,y:16,tone:'#d7eaff',effect:'clouds'},
 scienze:{chapter:'VI · La foresta',line:'La foresta nasconde invenzioni e segreti della natura.',x:24,y:77,tone:'#c8edb3',effect:'forest'},
 dattilografia:{chapter:'EXTRA · La scuola della tastiera',line:'La scuola della tastiera ti aspetta: scopri come usare tutte e dieci le dita.',x:46,y:12,tone:'#e5e9d8',effect:'dust'},
 inglese:{chapter:'VII · Il porto',line:'Nuove parole arrivano da lontano: salpa verso la prossima scoperta!',x:72,y:80,tone:'#a4e5ff',effect:'mist'},
};
const TYPING_ISLAND={id:'dattilografia',name:'Dattilografia',place:'Isola della Dattilografia',color:'#e1cc93',x:46,y:12};
function TypingIsland({season,locked=false}){
 const overlay=season==='winter'?'winter':season==='spring'||season==='autumn'?'foliage':null;
 return <div className={'typing-island-art typing-season-'+season+(locked?' closed':'')} aria-hidden="true"><img src="/typing-island.webp" alt="" draggable="false"/>{overlay&&<img className="typing-island-season" src={'/typing-island-'+overlay+'.webp'} alt="" draggable="false"/>}</div>;
}
const reduceMotion=()=>Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);
function Ship({captain=true}){
 return <div className="pirate-ship-art" aria-hidden="true">
 <svg className="pirate-ship-wake" viewBox="0 0 130 168" focusable="false"><g className="ship-wake" fill="none" stroke="#e0f9ff" strokeLinecap="round"><path d="M43 114Q20 137 13 161M87 114Q110 137 117 161" strokeWidth="2.4" opacity=".6"/><path d="M51 118Q42 146 39 166M79 118Q88 146 91 166" strokeWidth="1.6" opacity=".42"/><path d="M61 129Q52 149 58 164M69 129Q78 149 72 164" strokeWidth="2" opacity=".36"/></g></svg>
 <img className="pirate-ship-render" src="/pirate-ship.webp" alt="" draggable="false" decoding="async"/>
 {captain&&<svg className="pirate-captain" viewBox="0 0 32 38" focusable="false"><ellipse cx="16" cy="33" rx="10" ry="3" fill="#272b2870"/><path d="M9 21 8 33M23 21 24 33" stroke="#202a2d" strokeWidth="6" strokeLinecap="round"/><rect x="6" y="14" width="20" height="16" rx="5" fill="#f8f7e7" stroke="#263438" strokeWidth="1.5"/><path d="M11 15v14M17 15v14M23 15v14" stroke="#222d32" strokeWidth="3"/><circle cx="16" cy="10" r="8" fill="#eac399" stroke="#634630" strokeWidth="1.2"/><path d="M8 9Q8 1 16 1Q24 1 24 9Q18 4 8 9Z" fill="#563c29"/></svg>}
 </div>
}
export function SeasonalThumb({subject}){
 const season=useSeason(),scene=SCENES[subject.id], foliage=season==='spring'||season==='autumn';
 const overlay=season==='winter'?'winter':foliage?'foliage':null;
 return <span className={'seasonal-thumb thumb-'+season} aria-hidden="true" style={{'--thumb-x':scene.x+'%','--thumb-y':scene.y+'%'}}>{overlay&&<span className="thumb-season" style={{backgroundImage:'url(/seasonal/ethan-'+overlay+'.webp)'}}/>}</span>;
}
function Ocean({season}){return <>{season==='winter'&&<img className="ocean-ice" src="/ocean-ice.webp" alt="" draggable="false"/>}<div className="adventure-water" aria-hidden="true"><div className="water-ripples"/><div className="water-shimmer"/><div className="water-swell"/></div><div className="map-vignette" aria-hidden="true"/></>}
function Arrival({subject,paused,locked,onContinue,onCancel,season}){
 const ref=useRef(null),done=useRef(false),scene=SCENES[subject.id];
 const finish=()=>{if(done.current||locked)return;done.current=true;onContinue();};
 useEffect(()=>{const el=ref.current;el?.showModal();return()=>{if(el?.open)el.close()}},[]);
 useEffect(()=>{if(locked){onCancel();return;}const t=setTimeout(finish,paused||reduceMotion()?1200:4100);return()=>clearTimeout(t)},[locked,paused]);
 return <dialog ref={ref} className={'arrival-cinematic '+scene.effect+(paused?' calm':'')} aria-label={'Arrivo: '+subject.place} onCancel={e=>{e.preventDefault();finish()}}>
  <div className="arrival-stage" style={{'--target-x':Math.max(19,Math.min(81,scene.x))+'%','--target-y':Math.max(18,Math.min(82,scene.y))+'%','--scene-tone':scene.tone}}>
   <div className="arrival-camera"><img src="/archipelago.webp" alt="" draggable="false"/><SeasonalMapLayer profile="ethan" season={season} paused={paused} fit="fill" particles={false}/><Ocean season={season}/>{subject.id==='dattilografia'&&<TypingIsland season={season}/>}<div className="arrival-docked-ship" style={{left:port(subject.id)[0]+'%',top:port(subject.id)[1]+'%'}} aria-hidden="true"><Ship/></div></div>
   <div className="arrival-atmosphere" aria-hidden="true">{Array.from({length:12},(_,i)=><i key={i} style={{'--i':i,'--left':(i*19+7)%100+'%','--top':(i*31+18)%100+'%'}}/>)}</div>
   <div className="arrival-shade"/><div className="arrival-top"><span>✦ CAPITOLO {scene.chapter.split(' · ')[0]}</span><button onClick={finish} className="arrival-skip">Salta filmato ›</button></div>
   <div className="arrival-text"><span className="arrival-kicker">TERRA IN VISTA</span><h2>{subject.place}</h2><p>{scene.line}</p><div className="arrival-progress"><i/></div><button type="button" onClick={finish} className="arrival-enter">Inizia l’esplorazione →</button></div>
  </div>
 </dialog>
}
export default function AdventureMap({subjects,unlocked,isOpen,hasStamp,hasDraft,nextIsland,paused,locked,onLocked,onArrive,lastPort,onPort,typingEnabled=false,onTypingLocked}){
 const season=useSeason(),climate=seasonInfo(season);
 const [voyage,setVoyage]=useState(null),[arrival,setArrival]=useState(null);
 const ship=useRef(null),frame=useRef(null),active=useRef(false),currentPort=useRef(lastPort||HOME),map=useRef(null),surface=useRef(null),dimensions=useRef({w:0,h:0}),position=useRef({x:port(lastPort||HOME)[0],y:port(lastPort||HOME)[1],angle:0}),heading=useRef(0),lockedRef=useRef(locked);
 lockedRef.current=locked;
 function place(x,y,angle=heading.current){
  position.current={x,y,angle};heading.current=angle;
  if(ship.current){const {w,h}=dimensions.current;ship.current.style.transform='translate3d('+x*w/100+'px,'+y*h/100+'px,0) translate(-50%,-55%)';ship.current.style.setProperty('--heading',angle+'deg');ship.current.dataset.x=x.toFixed(3);ship.current.dataset.y=y.toFixed(3);}
 }
 useEffect(()=>{const resize=()=>{if(!surface.current)return;dimensions.current={w:surface.current.clientWidth,h:surface.current.clientHeight};const p=position.current;place(p.x,p.y,p.angle);};resize();const observer=new ResizeObserver(resize);if(surface.current)observer.observe(surface.current);return()=>{observer.disconnect();cancelAnimationFrame(frame.current)}},[]);
 function cancel(){cancelAnimationFrame(frame.current);active.current=false;setVoyage(null);setArrival(null);place(...port(currentPort.current))}
 useEffect(()=>{if(locked)cancel()},[locked]);
 function dock(s){if(lockedRef.current){cancel();return;}cancelAnimationFrame(frame.current);currentPort.current=s.id;onPort(s.id);place(...port(s.id));setVoyage(null);setArrival(s);}
 function launch(s){
  if(lockedRef.current||active.current)return;if(s.id==='dattilografia'?!typingEnabled:!isOpen(s)){if(s.id==='dattilografia')onTypingLocked?.();else onLocked(s);return;}
  active.current=true;
  const path=smoothRoute(voyagePath(currentPort.current,s.id));
  if(paused||reduceMotion()||path.length<2){dock(s);return;}
  setVoyage({subject:s,path});
  const start=performance.now(),duration=travelDuration(path);
  const tick=now=>{if(lockedRef.current){cancel();return;}const t=Math.min(1,(now-start)/duration),eased=(1-Math.cos(Math.PI*t))/2;const p=routePosition(path,eased);place(p.x,p.y,smoothHeading(heading.current,p.angle,.2));if(t>=1)dock(s);else frame.current=requestAnimationFrame(tick)};
  frame.current=requestAnimationFrame(tick);
 }
 function complete(){if(lockedRef.current||!arrival)return;const destination=arrival;active.current=false;setArrival(null);onArrive(destination);}
 return <section className="map-panel adventure-map-panel" ref={map}>
  <div className="map-heading"><div><p className="eyebrow">IL TUO MONDO · MARE DELLE MERAVIGLIE</p><h2>Arcipelago dell’esploratore</h2></div><div className="adventure-hud"><span className="adventure-season">{climate.icon} {climate.label}</span><span className="map-note">🏝️ {unlocked.length} / 7 isole</span></div></div>
  <div ref={surface} className={'island-map adventure-map'+(paused?' calm':'')} aria-label="Mappa interattiva dell’arcipelago">
   <img className="archipelago-art" src="/archipelago.webp" alt="" draggable="false"/><SeasonalMapLayer profile="ethan" season={season} paused={paused} fit="fill"/><Ocean season={season}/><TypingIsland season={season} locked={!typingEnabled}/>
   <div className="adventure-compass" aria-hidden="true"><span>N</span><svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="25" stroke="#f4daa1" fill="#163846bb" strokeWidth="1.5"/><path d="M32 4 38 26 60 32 38 38 32 60 26 38 4 32 26 26Z" fill="#d9b464" stroke="#f6e7b9"/><path d="M32 9v46L26 32Z" fill="#fff1ce"/></svg></div>
   {voyage&&<svg className="voyage-track" viewBox="0 0 1500 1000" aria-hidden="true"><polyline points={voyage.path.map(p=>[p[0]*15,p[1]*10].join(',')).join(' ')} fill="none" stroke="#f8e4a7" strokeWidth="5" strokeDasharray="10 12" strokeLinecap="round"/></svg>}
   <div ref={ship} className={'adventure-ship '+(voyage?' sailing':'')} style={{left:0,top:0}} role="img" aria-label="La nave pirata di Ethan"><div className="pirate-ship-heading"><Ship/></div><span className="ship-caption">ETHAN</span></div>
   {subjects.map(s=><button key={s.id} style={{'--x':s.x+'%','--y':s.y+'%','--accent':s.color}} className={'map-place '+(!isOpen(s)?'locked':'')+(voyage?.subject.id===s.id?' destination':'')} disabled={locked||Boolean(voyage)||Boolean(arrival)} onClick={()=>launch(s)} aria-label={isOpen(s)?s.place:'Zona misteriosa: '+s.name}><span className="place-icon" aria-hidden="true">{isOpen(s)?(hasStamp(s)?'✓':'➤'):'🔒'}</span><span className="place-caption"><b>{s.name}</b><small>{!isOpen(s)?(s.id===nextIsland?.id?'Prossimo timbro':'Da scoprire'):hasDraft(s)?'Riprendi':hasStamp(s)?'Timbro ✓':'Salpa!'}</small></span></button>)}
   <button type="button" className={'typing-marker '+(typingEnabled?'open':'locked')} data-typing-island aria-label={typingEnabled?'Isola della Dattilografia':'Dattilografia, bloccata dai genitori'} disabled={locked||Boolean(voyage)||Boolean(arrival)} onClick={()=>launch(TYPING_ISLAND)}><span aria-hidden="true">{typingEnabled?'⌨️':'🔒'}</span><b>Dattilografia</b><small>{typingEnabled?'Salpa!':'Solo genitori'}</small></button>
   <div className="adventure-caption" role="status"><span>{voyage?'⛵ Rotta verso '+voyage.subject.place:'⚓ Tocca un’isola e salpa!'}</span>{voyage&&<button className="voyage-skip" onClick={()=>dock(voyage.subject)}>Salta viaggio ›</button>}</div>
  </div>
  {arrival&&<Arrival subject={arrival} season={season} paused={paused} locked={locked} onContinue={complete} onCancel={cancel}/>}
 </section>
}
