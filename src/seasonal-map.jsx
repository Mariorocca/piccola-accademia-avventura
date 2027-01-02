import React,{useEffect,useState} from 'react';
import {seasonAt,seasonInfo} from './season.js';
import './seasonal-map.css';
export {seasonInfo} from './season.js';

export function useSeason(){
 const [season,setSeason]=useState(()=>seasonAt());
 useEffect(()=>{
  const refresh=()=>setSeason(seasonAt());
  const timer=window.setInterval(refresh,60000);
  document.addEventListener('visibilitychange',refresh);
  window.addEventListener('pageshow',refresh);
  return()=>{window.clearInterval(timer);document.removeEventListener('visibilitychange',refresh);window.removeEventListener('pageshow',refresh);};
 },[]);
 return season;
}

const profiles=new Set(['ethan','ryan','jason']);
// Fixed deterministic positions keep the layer stable across React renders.
const particles=Array.from({length:22},(_,i)=>({
 x:(i*37.93+9)%100,
 y:(i*23.67+5)%100,
 d:-(i*1.79%12),
 t:8+(i*3.15%8),
 size:3+(i*1.31%5),
 rotate:i*31%360
}));

/** Overlay only: mount in the same positioned container, AFTER the base map.
 * No hit area, no state/progress edits, and no layout shift.
 */
export function SeasonalMapLayer({profile='ethan',season:requested,particles:showParticles=true,paused=false,fit}) {
 const current=useSeason();
 const season=['winter','spring','summer','autumn'].includes(requested)?requested:current;
 const id=profiles.has(profile)?profile:'ethan';
 const foliage=season==='autumn'||season==='spring';
 const img=season==='winter'?'winter':foliage?'foliage':null;
 return <div className={'seasonal-map-layer season-'+season+(paused?' season-paused':'')} data-season={season} data-season-profile={id} aria-hidden="true">
  {img&&<img className="season-terrain" src={'/seasonal/'+id+'-'+img+'.webp'} alt="" draggable="false" style={{objectFit:fit||(id==='ethan'?'contain':'fill')}} />}
  <div className="season-atmosphere"/>
  {showParticles&&<div className="season-particles">{particles.map(({x,y,d,t,size,rotate},i)=><i key={i} style={{'--climate-x':x+'%','--climate-y':y+'%','--climate-delay':d+'s','--climate-duration':t+'s','--climate-size':size+'px','--climate-rotate':rotate+'deg'}}/>)}</div>}
 </div>;
}
