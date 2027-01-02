import {seasonAt} from './season.js';
const themes = {
 fiabe: [['castello','Castello incantato'],['carrozza','Carrozza di Cenerentola'],['pinocchio','Pinocchio'],['sirena','La sirenetta'],['lampada','Lampada magica'],['mela','La mela di Biancaneve'],['fata','Fata dei desideri'],['oc-76531','Principessa']],
 auto: [['lamborghini','Stile Lamborghini'],['bugatti','Stile Bugatti'],['ferrari','Stile Ferrari'],['supercar','Supercar'],['corsa','Auto da corsa'],['spider','Spider'],['sportiva','Auto sportiva'],['oc-121','Auto d’epoca']],
 calcio: [['cr7','Il numero 7'],['campione','Il numero 10'],['portiere','Il portiere'],['tifoso','Il capitano'],['pallone','Pallone'],['coppa','Coppa del campione'],['calciatore','Calciatore'],['oc-170154','Il tiro in porta']]
};
const seasonal={
 winter:[['pupazzo','Pupazzo di neve','fiabe'],['spazzaneve','Lo spazzaneve','auto'],['calcio-neve','Calcio sulla neve','calcio']],
 spring:[['coniglio','Coniglio di primavera','fiabe'],['auto-fiori','Automobile in fiore','auto'],['calcio-primavera','Calcio tra i fiori','calcio']],
 summer:[['castello-sabbia','Castello di sabbia','fiabe'],['auto-mare','Una gita al mare','auto'],['calcio-spiaggia','Calcio in spiaggia','calcio']],
 autumn:[['riccio','Riccio d’autunno','fiabe'],['trattore-zucche','Trattore delle zucche','auto'],['calcio-autunno','Calcio tra le foglie','calcio']]
};
const classic=Object.entries(themes).flatMap(([theme,items])=>items.map(([id,title])=>({id,title,theme,src:'/disegno/'+id+(id.startsWith('oc-')?'.png':'.svg')})));
const seasonalDrawings=Object.entries(seasonal).flatMap(([season,items])=>items.map(([id,title,theme])=>({id:'stagione-'+id,title,theme,season,src:'/disegno/stagione-'+id+'.svg'})));
export const DRAWINGS=[...classic,...seasonalDrawings];
export function nextDrawings(previous=[],random=Math.random,season=seasonAt()){
 const result=[];
 const candidates=seasonalDrawings.filter(d=>d.season===season&&!previous.includes(d.id));
 const featured=candidates.length?candidates[Math.floor(random()*candidates.length)]:null;
 for(const theme of Object.keys(themes)){
  const options=classic.filter(d=>d.theme===theme&&!previous.includes(d.id));
  const includeSeasonal=featured?.theme===theme;
  if(includeSeasonal)result.push(featured);
  for(let i=0;i<(includeSeasonal?1:2);i++){const index=Math.floor(random()*options.length);result.push(options.splice(index,1)[0]);}
 }
 return result;
}
