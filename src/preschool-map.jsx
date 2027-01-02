import React from 'react';
import {ACTIVITIES} from './family-profiles.js';
import {SeasonalMapLayer,useSeason,seasonInfo} from './seasonal-map.jsx';
const MAPS={
 ryan:{title:'LE ISOLE SELVAGGE DI TAZ',lands:[['colors',17,19,'Baia dei colori','🎨'],['numbers',50,18,'Cascata dei numeri','🔢'],['stories',83,19,'Bosco delle fiabe','📖'],['shapes',34,48,'Canyon delle forme','🔺'],['memory',68,48,'Giungla del Memory','🃏'],['drawing',24,78,'Collina dei disegni','🖍️'],['patterns',75,78,'Sentiero delle sequenze','🌈']]},
 jason:{title:'ARCIPELAGO DEI SOCCORSI',lands:[['colors',18,19,'Caserma dei colori','🚒'],['numbers',50,19,'Torre dei numeri','🔢'],['shapes',83,19,'Piazzola delle forme','🔺'],['memory',33,46,'Faro del Memory','🃏'],['stories',68,46,'Villaggio delle fiabe','📖'],['patterns',25,79,'Strada delle sequenze','🚦'],['drawing',75,79,'Officina dei disegni','🖍️']]}
};
export default function PreschoolMap({profile,data,onStart}){
 const m=MAPS[profile.id],season=useSeason(),climate=seasonInfo(season);
 return <section className="junior-map-panel" aria-label="Arcipelago dei giochi"><div className="junior-map-heading"><h2>Esplora le tue isole</h2><small>{climate.icon} {climate.label}<br/>{ACTIVITIES.filter(a=>data.rounds[a.id]>0).length} / {ACTIVITIES.length} isole esplorate</small></div>
 <div className={'junior-map '+profile.id}><img src={"/archipelago-"+profile.id+".webp"} alt="" draggable="false"/><SeasonalMapLayer profile={profile.id} season={season}/><span className="junior-map-compass" aria-hidden="true">🧭</span>
 {m.lands.map(([id,x,y,name,icon])=>{const a=ACTIVITIES.find(a=>a.id===id);return <button key={id} data-game={id} aria-label={a.title} className="little-game junior-island" style={{'--x':x+'%','--y':y+'%'}} onClick={()=>onStart(a)}><span className="junior-island-icon" aria-hidden="true">{icon}</span><span className="junior-island-copy"><b>{a.title}</b><small>{data.drafts[id]?'▶ Riprendi':data.rounds[id]?'⭐ '+data.rounds[id]:name}</small></span></button>})}
 <div className="junior-map-label">{m.title}</div></div>
 </section>
}
