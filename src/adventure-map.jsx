import React,{useEffect,useRef,useState,useId} from 'react';
import {HOME,port,voyagePath,routePosition} from './voyage-route.js';
import './adventure-map.css';
import {SeasonalMapLayer,useSeason,seasonInfo} from './seasonal-map.jsx';

const SCENES={
 matematica:{chapter:'I · Il castello',line:'Attracca sotto le mura del castello. Il tesoro dei numeri ti aspetta!',x:20,y:18,tone:'#ffce84',effect:'sun'},
 italiano:{chapter:'II · La biblioteca',line:'Tra gli antichi libri si nascondono storie e parole da scoprire.',x:17,y:47,tone:'#ffceab',effect:'dust'},
 logica:{chapter:'III · La grotta',line:'Le luci dei cristalli indicano la via. Ogni enigma apre un nuovo passaggio.',x:49,y:43,tone:'#8bd9ff',effect:'crystals'},
 geometria:{chapter:'IV · Le rovine',line:'Le antiche rovine custodiscono i segreti delle forme.',x:82,y:48,tone:'#ffe0a4',effect:'dust'},
 geografia:{chapter:'V · La montagna',line:'Tra le cime e i sentieri, scopri la mappa del mondo!',x:76,y:16,tone:'#d7eaff',effect:'clouds'},
 scienze:{chapter:'VI · La foresta',line:'La foresta nasconde invenzioni e segreti della natura.',x:24,y:77,tone:'#c8edb3',effect:'forest'},
 inglese:{chapter:'VII · Il porto',line:'Nuove parole arrivano da lontano: salpa verso la prossima scoperta!',x:72,y:80,tone:'#a4e5ff',effect:'mist'},
};
const reduceMotion=()=>Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);
function Ship({captain=true}){
 const id=useId().replace(/:/g,'');return <svg viewBox="0 0 130 168" className="pirate-ship-art" aria-hidden="true" focusable="false">
 <defs><linearGradient id={id+'hull'} x1="0" x2="1"><stop stopColor="#2a1711"/><stop offset=".32" stopColor="#895525"/><stop offset=".65" stopColor="#c88b4b"/><stop offset="1" stopColor="#432718"/></linearGradient><linearGradient id={id+'sail'} x1=".1" y1=".1" x2=".92" y2=".9"><stop stopColor="#fff9dc"/><stop offset=".43" stopColor="#f0d7a2"/><stop offset="1" stopColor="#ab804e"/></linearGradient><linearGradient id={id+'deck'} x1="0" x2="1"><stop stopColor="#ba813e"/><stop offset=".5" stopColor="#e1bb71"/><stop offset="1" stopColor="#81512b"/></linearGradient></defs>
 <g className="ship-wake" fill="none" stroke="#d9fcff" strokeLinecap="round"><path d="M44 114Q20 137 11 160M86 114Q110 137 119 160" strokeWidth="3" opacity=".52"/><path d="M55 124Q43 151 40 166M75 124Q87 151 90 166" strokeWidth="2" opacity=".36"/><path d="M65 134v24" strokeWidth="3" opacity=".25"/></g>
 <ellipse cx="69" cy="86" rx="36" ry="66" fill="#062737" opacity=".52" transform="rotate(-5 69 86)"/>
 <path d="M65 4Q105 27 105 73L98 121 83 144 47 144 32 121 25 73Q25 27 65 4Z" fill={'url(#'+id+'hull)'} stroke="#251910" strokeWidth="3"/>
 <path d="M65 12Q97 33 97 77L90 119 77 135H53L40 119 33 77Q33 33 65 12Z" fill={'url(#'+id+'deck)'} stroke="#5b341e" strokeWidth="2"/>
 <g stroke="#6c4425" opacity=".45" strokeWidth="1.4">{[44,51,58,65,72,79,86].map(x=><path key={x} d={'M'+x+' 38V122'}/>)}</g>
 <path d="M44 24L65 12 86 24Q91 35 91 46H39Q39 35 44 24Z M40 115H90L78 135H52Z" fill="#ab7238" stroke="#603617" strokeWidth="2"/>
 <g fill="#bd9554" stroke="#55371d" strokeWidth="2">{[41,89].flatMap(x=>[61,74,89,103].map(y=><circle key={x+':'+y} cx={x} cy={y} r="3.2"/>))}</g>
 <path d="M65 22v109" stroke="#432b19" strokeWidth="5"/><path d="M65 34L26 61M65 34L104 61M65 84L29 112M65 84L101 112" stroke="#50351d" strokeWidth="1.4" fill="none"/>
 <g className="ship-sails"><path d="M19 53Q65 38 111 53L104 73Q65 87 26 73Z" fill={'url(#'+id+'sail)'} stroke="#6c5237" strokeWidth="2"/><path d="M26 91Q65 79 104 91L98 111Q65 124 32 111Z" fill={'url(#'+id+'sail)'} stroke="#6c5237" strokeWidth="2"/><path d="M65 22L52 44H78Z" fill="#f7e3b0" stroke="#6c5237" strokeWidth="1.3"/><path d="M65 50V77M65 89V119" stroke="#91653f" strokeWidth="1" opacity=".6"/></g>
 <path d="M65 9V34M65 9Q78 5 90 12L88 22Q76 17 65 20Z" fill="#243240" stroke="#342719" strokeWidth="2"/><path d="m75 11 3 4 4-1-2 3 1 3-4-2-3 2 1-3-2-3Z" fill="#e9cc84"/>
 {captain&&<g transform="translate(65 129)"><circle cy="0" r="9" fill="#17292d" opacity=".55"/><rect x="-6" y="-1" width="12" height="9" rx="3" fill="#f7f2df"/><path d="M-3 0V7M3 0V7" stroke="#252c30" strokeWidth="2.5"/><circle cy="-4" r="5.5" fill="#e9b78a"/><path d="M-5 -5Q-5 -11 0 -11Q5 -11 5 -5" fill="#5b422b"/></g>}
 </svg>
}
export function SeasonalThumb({subject}){
 const season=useSeason(),scene=SCENES[subject.id], foliage=season==='spring'||season==='autumn';
 const overlay=season==='winter'?'winter':foliage?'foliage':null;
 return <span className={'seasonal-thumb thumb-'+season} aria-hidden="true" style={{'--thumb-x':scene.x+'%','--thumb-y':scene.y+'%'}}>{overlay&&<span className="thumb-season" style={{backgroundImage:'url(/seasonal/ethan-'+overlay+'.webp)'}}/>}</span>;
}
function Ocean(){return <><div className="adventure-water" aria-hidden="true"><div className="water-ripples"/><div className="water-shimmer"/><div className="water-swell"/></div><div className="map-vignette" aria-hidden="true"/></>}
function Arrival({subject,paused,locked,onContinue,onCancel,season}){
 const ref=useRef(null),done=useRef(false),scene=SCENES[subject.id];
 const finish=()=>{if(done.current||locked)return;done.current=true;onContinue();};
 useEffect(()=>{const el=ref.current;el?.showModal();return()=>{if(el?.open)el.close()}},[]);
 useEffect(()=>{if(locked){onCancel();return;}const t=setTimeout(finish,paused||reduceMotion()?1100:3300);return()=>clearTimeout(t)},[locked,paused]);
 return <dialog ref={ref} className={'arrival-cinematic '+scene.effect+(paused?' calm':'')} aria-label={'Arrivo: '+subject.place} onCancel={e=>{e.preventDefault();finish()}}>
  <div className="arrival-stage" style={{'--target-x':Math.max(19,Math.min(81,scene.x))+'%','--target-y':Math.max(18,Math.min(82,scene.y))+'%','--scene-tone':scene.tone}}>
   <div className="arrival-camera"><img src="/archipelago.webp" alt="" draggable="false"/><SeasonalMapLayer profile="ethan" season={season} paused={paused} fit="fill" particles={false}/><Ocean/></div>
   <div className="arrival-ship" aria-hidden="true"><Ship/></div>
   <div className="arrival-atmosphere" aria-hidden="true">{Array.from({length:12},(_,i)=><i key={i} style={{'--i':i,'--left':(i*19+7)%100+'%','--top':(i*31+18)%100+'%'}}/>)}</div>
   <div className="arrival-shade"/><div className="arrival-top"><span>✦ CAPITOLO {scene.chapter.split(' · ')[0]}</span><button onClick={finish} className="arrival-skip">Salta filmato ›</button></div>
   <div className="arrival-text"><span className="arrival-kicker">TERRA IN VISTA</span><h2>{subject.place}</h2><p>{scene.line}</p><div className="arrival-progress"><i/></div><button type="button" onClick={finish} className="arrival-enter">Inizia l’esplorazione →</button></div>
  </div>
 </dialog>
}
export default function AdventureMap({subjects,unlocked,isOpen,hasStamp,hasDraft,nextIsland,paused,locked,onLocked,onArrive,lastPort,onPort}){
 const season=useSeason(),climate=seasonInfo(season);
 const [voyage,setVoyage]=useState(null),[arrival,setArrival]=useState(null);
 const ship=useRef(null),frame=useRef(null),active=useRef(false),currentPort=useRef(lastPort||HOME),map=useRef(null),lockedRef=useRef(locked);
 lockedRef.current=locked;
 function place(x,y,angle=0){if(ship.current){ship.current.style.left=x+'%';ship.current.style.top=y+'%';ship.current.style.setProperty('--heading',angle+'deg');}}
 useEffect(()=>{const p=port(currentPort.current);place(...p);return()=>cancelAnimationFrame(frame.current)},[]);
 function cancel(){cancelAnimationFrame(frame.current);active.current=false;setVoyage(null);setArrival(null);place(...port(currentPort.current))}
 useEffect(()=>{if(locked)cancel()},[locked]);
 function dock(s){if(lockedRef.current){cancel();return;}cancelAnimationFrame(frame.current);currentPort.current=s.id;onPort(s.id);place(...port(s.id));setVoyage(null);setArrival(s);}
 function launch(s){
  if(lockedRef.current||active.current)return;if(!isOpen(s)){onLocked(s);return;}
  active.current=true;
  const path=voyagePath(currentPort.current,s.id);
  if(paused||reduceMotion()||path.length<2){dock(s);return;}
  setVoyage({subject:s,path});
  const start=performance.now(),duration= Math.min(2450,Math.max(1350,path.length*360));
  const tick=now=>{if(lockedRef.current){cancel();return;}const t=Math.min(1,(now-start)/duration),eased=t<.1?5*t*t:t>.9?1-5*(1-t)*(1-t):(.05+(t-.1)*1.125);const p=routePosition(path,eased);place(p.x,p.y,p.angle);if(t>=1)dock(s);else frame.current=requestAnimationFrame(tick)};
  frame.current=requestAnimationFrame(tick);
 }
 function complete(){if(lockedRef.current||!arrival)return;const destination=arrival;active.current=false;setArrival(null);onArrive(destination);}
 return <section className="map-panel adventure-map-panel" ref={map}>
  <div className="map-heading"><div><p className="eyebrow">IL TUO MONDO · MARE DELLE MERAVIGLIE</p><h2>Arcipelago dell’esploratore</h2></div><div className="adventure-hud"><span className="adventure-season">{climate.icon} {climate.label}</span><span className="map-note">🏝️ {unlocked.length} / 7 isole</span></div></div>
  <div className={'island-map adventure-map'+(paused?' calm':'')} aria-label="Mappa interattiva dell’arcipelago">
   <img className="archipelago-art" src="/archipelago.webp" alt="" draggable="false"/><SeasonalMapLayer profile="ethan" season={season} paused={paused} fit="fill"/><Ocean/>
   <div className="adventure-compass" aria-hidden="true"><span>N</span><svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="25" stroke="#f4daa1" fill="#163846bb" strokeWidth="1.5"/><path d="M32 4 38 26 60 32 38 38 32 60 26 38 4 32 26 26Z" fill="#d9b464" stroke="#f6e7b9"/><path d="M32 9v46L26 32Z" fill="#fff1ce"/></svg></div>
   {voyage&&<svg className="voyage-track" viewBox="0 0 1500 1000" aria-hidden="true"><polyline points={voyage.path.map(p=>[p[0]*15,p[1]*10].join(',')).join(' ')} fill="none" stroke="#f8e4a7" strokeWidth="5" strokeDasharray="10 12" strokeLinecap="round"/></svg>}
   <div ref={ship} className={'adventure-ship '+(voyage?' sailing':'')} style={{left:port(currentPort.current)[0]+'%',top:port(currentPort.current)[1]+'%'}} role="img" aria-label="La nave pirata di Ethan"><div className="pirate-ship-heading"><Ship/></div><span className="ship-caption">ETHAN</span></div>
   {subjects.map(s=><button key={s.id} style={{'--x':s.x+'%','--y':s.y+'%','--accent':s.color}} className={'map-place '+(!isOpen(s)?'locked':'')+(voyage?.subject.id===s.id?' destination':'')} disabled={locked||Boolean(voyage)||Boolean(arrival)} onClick={()=>launch(s)} aria-label={isOpen(s)?s.place:'Zona misteriosa: '+s.name}><span className="place-icon" aria-hidden="true">{isOpen(s)?(hasStamp(s)?'✓':'➤'):'🔒'}</span><span className="place-caption"><b>{s.name}</b><small>{!isOpen(s)?(s.id===nextIsland?.id?'Prossimo timbro':'Da scoprire'):hasDraft(s)?'Riprendi':hasStamp(s)?'Timbro ✓':'Salpa!'}</small></span></button>)}
   <div className="adventure-caption" role="status"><span>{voyage?'⛵ Rotta verso '+voyage.subject.place:'⚓ Tocca un’isola e salpa!'}</span>{voyage&&<button className="voyage-skip" onClick={()=>dock(voyage.subject)}>Salta viaggio ›</button>}</div>
  </div>
  {arrival&&<Arrival subject={arrival} season={season} paused={paused} locked={locked} onContinue={complete} onCancel={cancel}/>}
 </section>
}
