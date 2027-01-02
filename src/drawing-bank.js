import {seasonAt} from './season.js';
const legacyThemes = {
 fiabe: [['castello','Castello incantato'],['carrozza','Carrozza di Cenerentola'],['pinocchio','Pinocchio'],['sirena','La sirenetta'],['lampada','Lampada magica'],['mela','La mela di Biancaneve'],['fata','Fata dei desideri'],['oc-76531','Principessa']],
 auto: [['lamborghini','Stile Lamborghini'],['bugatti','Stile Bugatti'],['ferrari','Stile Ferrari'],['supercar','Supercar'],['corsa','Auto da corsa'],['spider','Spider'],['sportiva','Auto sportiva'],['oc-121','Auto d’epoca']],
 calcio: [['cr7','Il numero 7'],['campione','Il numero 10'],['portiere','Il portiere'],['tifoso','Il capitano'],['pallone','Pallone'],['coppa','Coppa del campione'],['calciatore','Calciatore'],['oc-170154','Il tiro in porta']]
};
const legacySeasonal={
 winter:[['pupazzo','Pupazzo di neve','fiabe'],['spazzaneve','Lo spazzaneve','auto'],['calcio-neve','Calcio sulla neve','calcio']],
 spring:[['coniglio','Coniglio di primavera','fiabe'],['auto-fiori','Automobile in fiore','auto'],['calcio-primavera','Calcio tra i fiori','calcio']],
 summer:[['castello-sabbia','Castello di sabbia','fiabe'],['auto-mare','Una gita al mare','auto'],['calcio-spiaggia','Calcio in spiaggia','calcio']],
 autumn:[['riccio','Riccio d’autunno','fiabe'],['trattore-zucche','Trattore delle zucche','auto'],['calcio-autunno','Calcio tra le foglie','calcio']]
};
// Keep the exact IDs and assets of every earlier sheet so local strokes
// continue to align with their original outlines in "I miei disegni".
const legacyClassic=Object.entries(legacyThemes).flatMap(([theme,items])=>items.map(([id,title])=>({id,title,theme,src:'/disegno/'+id+(id.startsWith('oc-')?'.png':'.svg')})));
const legacySeasons=Object.entries(legacySeasonal).flatMap(([season,items])=>items.map(([id,title,theme])=>({id:'stagione-'+id,title,theme,season,src:'/disegno/stagione-'+id+'.svg'})));
export const LEGACY_DRAWINGS=[...legacyClassic,...legacySeasons];
const themes={
 fiabe:[['castello-reale','Castello reale'],['drago','Il drago delle montagne'],['carrozza-regale','Carrozza da sogno'],['nave-pirati','Nave dei pirati'],['unicorno','Unicorno del bosco'],['casa-bosco','Casa delle fiabe'],['fata-magica','Fata magica','png'],['elfa-bosco','Elfa del bosco','png']],
 auto:[['lambo-wedge','Supercar stile Lamborghini'],['ferrari-coupe','Coupé stile Ferrari'],['bugatti-gt','Gran turismo stile Bugatti'],['ragno-spider','Spider scoperta'],['rally','Auto da rally'],['monoposto','Monoposto da corsa'],['gt-due','Gran turismo da dietro'],['sportiva-pista','Prototipo da pista']],
 calcio:[['numero-sette','Il numero 7 esulta'],['tiro-dinamico','Tiro in porta'],['portiere-in-volo','La grande parata'],['trofeo-stadio','Trofeo allo stadio'],['maglia-scarpe','La maglia del campione'],['calciatore-comic','Calciatore in azione','png'],['cr7-ritratto','Ritratto di CR7','png'],['calciatrice','Calciatrice in azione','png']]
};
const seasonal={
 winter:[['inverno-pupazzo','Pupazzo di neve e amico','fiabe','png'],['inverno-rally','Rally sulla neve','auto'],['inverno-calcio','Partita d’inverno','calcio']],
 spring:[['primavera-unicorno','Unicorno di primavera','fiabe'],['primavera-spider','Spider tra i fiori','auto'],['primavera-calcio','Calcio a primavera','calcio']],
 summer:[['estate-castello-sabbia','Castello di sabbia','fiabe'],['estate-spider','Spider al mare','auto'],['estate-calcio','Partita in spiaggia','calcio']],
 autumn:[['autunno-bosco','Casa d’autunno','fiabe'],['autunno-rally','Rally tra le foglie','auto'],['autunno-calcio','Calcio d’autunno','calcio']]
};
const asset=(id,kind='svg')=>'/disegno/grandi-'+id+'.'+kind;
const classic=Object.entries(themes).flatMap(([theme,items])=>items.map(([id,title,kind])=>({id:'grandi-'+id,title,theme,src:asset(id,kind)})));
const seasonalDrawings=Object.entries(seasonal).flatMap(([season,items])=>items.map(([id,title,theme,kind])=>({id:'grandi-'+id,title,theme,season,src:asset(id,kind)})));
export const DRAWINGS=[...classic,...seasonalDrawings];
// Related seasonal variants must not be offered beside their matching base
// picture. Similar supercar side/front views are distributed across visits.
const related={
 'grandi-inverno-rally':'grandi-rally',
 'grandi-inverno-calcio':'grandi-tiro-dinamico',
 'grandi-primavera-unicorno':'grandi-unicorno',
 'grandi-primavera-spider':'grandi-ragno-spider',
 'grandi-primavera-calcio':'grandi-tiro-dinamico',
 'grandi-estate-castello-sabbia':'grandi-castello-reale',
 'grandi-estate-spider':'grandi-ragno-spider',
 'grandi-estate-calcio':'grandi-portiere-in-volo',
 'grandi-autunno-bosco':'grandi-casa-bosco',
 'grandi-autunno-rally':'grandi-rally',
 'grandi-autunno-calcio':'grandi-tiro-dinamico'
};
const shapeFamily=id=>['grandi-lambo-wedge','grandi-ferrari-coupe','grandi-ragno-spider'].includes(id)?'supercar-three-quarter':id;

export function nextDrawings(previous=[],random=Math.random,season=seasonAt()){
 const result=[];
 const candidates=seasonalDrawings.filter(d=>d.season===season&&!previous.includes(d.id));
 const featured=candidates.length?candidates[Math.floor(random()*candidates.length)]:null;
 for(const theme of Object.keys(themes)){
  let options=classic.filter(d=>d.theme===theme&&!previous.includes(d.id)&&d.id!==related[featured?.id]&&(!related[featured?.id]||shapeFamily(d.id)!==shapeFamily(related[featured.id])));
  // Degenerate/legacy previous input must never prevent a six-card selection.
  if(options.length<(featured?.theme===theme?1:2))options=classic.filter(d=>d.theme===theme&&!previous.includes(d.id)&&d.id!==related[featured?.id]);
  const includeSeasonal=featured?.theme===theme;
  if(includeSeasonal)result.push(featured);
  for(let i=0;i<(includeSeasonal?1:2);i++){
   const index=Math.floor(random()*options.length),chosen=options.splice(index,1)[0];result.push(chosen);
   const diverse=options.filter(d=>shapeFamily(d.id)!==shapeFamily(chosen.id));
   if(diverse.length)options=diverse;
  }
 }
 return result;
}
