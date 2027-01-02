const themes = {
 fiabe: [['castello','Castello incantato'],['carrozza','Carrozza di Cenerentola'],['pinocchio','Pinocchio'],['sirena','La sirenetta'],['lampada','Lampada magica'],['mela','La mela di Biancaneve'],['fata','Fata dei desideri'],['oc-76531','Principessa']],
 auto: [['lamborghini','Stile Lamborghini'],['bugatti','Stile Bugatti'],['ferrari','Stile Ferrari'],['supercar','Supercar'],['corsa','Auto da corsa'],['spider','Spider'],['sportiva','Auto sportiva'],['oc-121','Auto d’epoca']],
 calcio: [['cr7','Il numero 7'],['campione','Il numero 10'],['portiere','Il portiere'],['tifoso','Il capitano'],['pallone','Pallone'],['coppa','Coppa del campione'],['calciatore','Calciatore'],['oc-170154','Il tiro in porta']]
};
export const DRAWINGS=Object.entries(themes).flatMap(([theme,items])=>items.map(([id,title])=>({id,title,theme,src:'/disegno/'+id+(id.startsWith('oc-')?'.png':'.svg')})));
export function nextDrawings(previous=[],random=Math.random){
 const result=[];
 for(const theme of Object.keys(themes)){
  const options=DRAWINGS.filter(d=>d.theme===theme&&!previous.includes(d.id));
  for(let i=0;i<2;i++){const index=Math.floor(random()*options.length);result.push(options.splice(index,1)[0]);}
 }
 return result;
}
