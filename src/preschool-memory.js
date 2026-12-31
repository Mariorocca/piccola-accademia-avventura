export const MEMORY_THEMES=[
 {id:'heroes',title:'Supereroi',icon:'🦸',cards:['spider','iron','captain','hulk','thor']},
 {id:'cars',title:'Cars',icon:'🏎️',cards:['lightning','mater','sally','luigi','doc']},
 {id:'stitch',title:'Lilo e Stitch',icon:'🌺',cards:['stitch','lilo','angel','scrump','surf']},
 {id:'rescue',title:'Primo soccorso',icon:'🚒',cards:['police','fire','ambulance','helicopter','rescueboat']},
 {id:'pirates',title:'Pirati',icon:'🏴‍☠️',cards:['ship','treasure','pirate','parrot','map']},
];
export const CARD_NAMES={spider:'Spider-Man',iron:'Iron Man',captain:'Capitan America',hulk:'Hulk',thor:'Thor',lightning:'Saetta McQueen',mater:'Cricchetto',sally:'Sally',luigi:'Luigi',doc:'Doc Hudson',stitch:'Stitch',lilo:'Lilo',angel:'Angel',scrump:'Scrump',surf:'Tavola da surf',police:'Polizia',fire:'Pompieri',ambulance:'Ambulanza',helicopter:'Elicottero di soccorso',rescueboat:'Barca di soccorso',ship:'Nave pirata',treasure:'Tesoro',pirate:'Pirata',parrot:'Pappagallo',map:'Mappa del tesoro'};
const random=seed=>{let s=seed>>>0;return ()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296}};
const hash=s=>[...s].reduce((h,c)=>Math.imul(h^c.charCodeAt(0),16777619),2166136261)>>>0;
function shuffle(a,r){const b=[...a];for(let i=b.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[b[i],b[j]]=[b[j],b[i]];}return b;}
export function memoryDeck(profile,theme,round=0){
 const t=MEMORY_THEMES.find(t=>t.id===theme);
 if(!t||!['ryan','jason'].includes(profile)||!Number.isSafeInteger(round)||round<0)throw Error('Memory non valido');
 const r=random(hash(profile+'-'+theme+'-'+round));
 const cards=shuffle(t.cards,r).slice(0,3);
 return shuffle(cards.flatMap(card=>[card,card]),r);
}
