export const MEMORY_SIZES=[12,18];
// Keep the first five cards of each theme in exactly the original order;
// this allows an unfinished six-card game from an older version to resume.
export const MEMORY_THEMES=[
 {id:'heroes',title:'Supereroi',icon:'🦸',subtitle:'Maschere, scudi e superpoteri',cards:['spider','iron','captain','hulk','thor','batman','superman','wonder','flash']},
 {id:'cars',title:'Cars',icon:'🏎️',subtitle:'Campioni di Radiator Springs',cards:['lightning','mater','sally','luigi','doc','guido','ramone','flo','sheriff']},
 {id:'stitch',title:'Fiabe',icon:'✨',subtitle:'Eroi dei racconti Disney e Pixar',cards:['stitch','lilo','angel','scrump','surf','nani','jumba','pleakley','hibiscus','woody','buzz','nemo','dory','pooh','tigger','sulley','mike','elsa','olaf','simba','ariel','dumbo']},
 {id:'rescue',title:'Primo soccorso',icon:'🚒',subtitle:'Eroi veri, veicoli e soccorritori',cards:['police','fire','ambulance','helicopter','rescueboat','officer','firefighter','nurse','doctor','rescuekit']},
 {id:'pirates',title:'Pirati',icon:'🏴‍☠️',subtitle:'Alla ricerca del tesoro',cards:['ship','treasure','pirate','parrot','map','compass','anchor','spyglass','island']},
];
export const CARD_NAMES={spider:'Spider-Man',iron:'Iron Man',captain:'Capitan America',hulk:'Hulk',thor:'Thor',batman:'Batman',superman:'Superman',wonder:'Wonder Woman',flash:'Flash',lightning:'Saetta McQueen',mater:'Cricchetto',sally:'Sally',luigi:'Luigi',doc:'Doc Hudson',guido:'Guido',ramone:'Ramone',flo:'Flo',sheriff:'Sceriffo',stitch:'Stitch',lilo:'Lilo',angel:'Angel',scrump:'Scrump',surf:'Tavola da surf',nani:'Nani',jumba:'Jumba',pleakley:'Pleakley',hibiscus:'Ibisco',woody:'Woody',buzz:'Buzz Lightyear',nemo:'Nemo',dory:'Dory',pooh:'Winnie the Pooh',tigger:'Tigro',sulley:'Sullivan',mike:'Mike Wazowski',elsa:'Elsa',olaf:'Olaf',simba:'Simba',ariel:'Ariel',dumbo:'Dumbo',police:'Auto della polizia',fire:'Autopompa',ambulance:'Ambulanza',helicopter:'Elicottero di soccorso',rescueboat:'Barca di soccorso',officer:'Poliziotto',firefighter:'Pompiere',nurse:'Infermiera',doctor:'Medico',rescuekit:'Valigetta del primo soccorso',ship:'Nave pirata',treasure:'Tesoro',pirate:'Pirata',parrot:'Pappagallo',map:'Mappa del tesoro',compass:'Bussola',anchor:'Ancora',spyglass:'Cannocchiale',island:'Isola del tesoro'};
const random=seed=>{let s=seed>>>0;return ()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296}};
const hash=s=>[...s].reduce((h,c)=>Math.imul(h^c.charCodeAt(0),16777619),2166136261)>>>0;
function shuffle(a,r){const b=[...a];for(let i=b.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[b[i],b[j]]=[b[j],b[i]];}return b;}
export function memoryDeck(profile,theme,round=0,size=12,variant=0){
 const t=MEMORY_THEMES.find(t=>t.id===theme);
 if(!t||!['ryan','jason'].includes(profile)||!Number.isSafeInteger(round)||round<0||![6,12,18].includes(size)||!Number.isSafeInteger(variant)||variant<0)throw Error('Memory non valido');
 const r=random(hash(profile+'-'+theme+'-'+round+(size===6?'':'-'+size+'-'+variant)));
 let cards;
 if(size===6)cards=shuffle(t.cards.slice(0,5),r).slice(0,3);
 else if(theme==='rescue'){
  // Every new rescue game has the three people Mario asked for, with
  // remaining cards rotating between vehicles, a doctor and the first-aid bag.
  const people=['officer','firefighter','nurse'];
  cards=shuffle([...people,...shuffle(t.cards.filter(c=>!people.includes(c)),r).slice(0,size/2-3)],r);
 }else if(theme==='stitch'){
  // Always mix three different story worlds, not a single franchise.
  const perWorld=size/6;
  const groups=[t.cards.slice(0,9),['woody','buzz','nemo','dory','sulley','mike'],['pooh','tigger','elsa','olaf','simba','ariel','dumbo']];
  cards=shuffle(groups.flatMap(group=>shuffle(group,r).slice(0,perWorld)),r);
 }else cards=shuffle(t.cards,r).slice(0,size/2);
 return shuffle(cards.flatMap(card=>[card,card]),r);
}
