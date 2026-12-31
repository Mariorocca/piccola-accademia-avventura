import React from 'react';
import {ACTIVITIES} from './family-profiles.js';
const MAPS={
 ryan:{title:'ARCIPELAGO DEL MARE',lands:[['colors',21,26,'Isola dei colori','🎨'],['stories',18,55,'Isola delle fiabe','📚'],['memory',49,51,'Grotta del Memory','🃏'],['shapes',80,55,'Baia delle forme','🔺'],['patterns',76,26,'Monte delle sequenze','🌈'],['pairs',24,85,'Foresta dei gemelli','🧩'],['numbers',73,85,'Porto dei numeri','🐚']]},
 jason:{title:'ARCIPELAGO DEI MOTORI',lands:[['numbers',21,26,'Castello dei numeri','🏁'],['stories',18,55,'Isola delle fiabe','📖'],['memory',49,51,'Grotta del Memory','🃏'],['shapes',80,55,'Circuito delle forme','🔺'],['colors',76,26,'Monte dei colori','🎨'],['patterns',24,85,'Percorso delle sequenze','🚦'],['pairs',73,85,'Porto dei gemelli','🚗']]}
};
export default function PreschoolMap({profile,data,onStart}){
 const m=MAPS[profile.id];
 return <section className="junior-map-panel" aria-label="Arcipelago dei giochi"><div className="junior-map-heading"><h2>Esplora le tue isole</h2><small>{ACTIVITIES.filter(a=>data.rounds[a.id]>0).length} / {ACTIVITIES.length} isole esplorate</small></div>
 <div className={'junior-map '+profile.id}><img src={"/archipelago-"+profile.id+".webp"} alt="" draggable="false"/><span className="junior-map-compass" aria-hidden="true">🧭</span>
 {m.lands.map(([id,x,y,name,icon])=>{const a=ACTIVITIES.find(a=>a.id===id);return <button key={id} data-game={id} aria-label={a.title} className="little-game junior-island" style={{'--x':x+'%','--y':y+'%'}} onClick={()=>onStart(a)}><span aria-hidden="true">{icon}</span><b>{name}</b><small>{data.drafts[id]?'▶ Riprendi':data.rounds[id]?'⭐ '+data.rounds[id]:'▶ Gioca'}</small></button>})}
 <div className="junior-map-label">{m.title}</div></div>
 </section>
}
