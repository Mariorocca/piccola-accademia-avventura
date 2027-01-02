import {storyFor} from './preschool-stories.js';
import {MEMORY_THEMES,memoryDeck} from './preschool-memory.js';
import {storageKeys} from './storage-keys.js';
export const FAMILY_PROFILES=[
 {id:'ethan',name:'Ethan',symbol:'⚽',world:'L’isola dell’esploratore',subtitle:'L’arcipelago delle meraviglie',theme:'ethan'},
 {id:'ryan',name:'Ryan',symbol:'🐬',world:'Le isole selvagge di Taz',subtitle:'Piccolo esploratore · 4 anni',theme:'ryan'},
 {id:'jason',name:'Jason',symbol:'🏎️',world:'L’arcipelago dei soccorsi',subtitle:'Piccolo esploratore · 4 anni',theme:'jason'},
];
export function familyKeys(id,hostname){
 const base=storageKeys(hostname);
 if(id==='ethan')return base;
 if(id!=='ryan'&&id!=='jason')throw Error('Profilo non valido');
 return {...base,progress:base.progress+'-'+id,time:base.time+'-'+id};
}
export const ACTIVITIES=[
 {id:'colors',title:'Colori',icon:'🎨',instruction:'Tocca lo stesso colore.'},
 {id:'shapes',title:'Forme',icon:'🔺',instruction:'Tocca la stessa forma.'},
 {id:'numbers',title:'Contiamo',icon:'🔢',instruction:'Tocca il gruppo con la stessa quantità.'},
 {id:'drawing',title:'Disegno',icon:'🖍️',instruction:'Scegli un disegno e coloralo come vuoi.'},
 {id:'patterns',title:'Sequenze',icon:'🌈',instruction:'Quale viene dopo?'},
 {id:'memory',title:'Memory',icon:'🃏',instruction:'Gira due carte e trova tutte le coppie uguali.'},
 {id:'stories',title:'Fiabe',icon:'📖',instruction:'Ascolta la storia e scegli le figure giuste.'},
];
export const GAME_LENGTH=5;
export const COLORS=[{value:'#d63e38',label:'rosso'},{value:'#f4cf36',label:'giallo'},{value:'#209963',label:'verde'},{value:'#287fcb',label:'blu'},{value:'#9b5ad1',label:'viola'}];
export const SHAPES=['cerchio','quadrato','triangolo','stella','cuore'];
const OBJECTS={
 ryan:['🐠','🐙','🐢','🐬','⭐','🐚','🦀','⛵'],
 jason:['🚗','🚕','🚒','🚜','🚂','🛵','🚁','🚲'],
};
const rng=seed=>{let s=seed>>>0;return ()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296}};
function shuffle(a,r){const b=[...a];for(let i=b.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[b[i],b[j]]=[b[j],b[i]];}return b;}
const hash=s=>[...s].reduce((h,c)=>Math.imul(h^c.charCodeAt(0),16777619),2166136261)>>>0;
const object=v=>({kind:'object',value:v});
const visual=(kind,value)=>({kind,value});
export function makeGame(id,activity,round=0){
 if(!OBJECTS[id]||!ACTIVITIES.some(a=>a.id===activity)||!Number.isSafeInteger(round)||round<0)throw Error('Missione non valida');
 if(activity==='stories'){const story=storyFor(round);const r=rng(hash(id+'-stories-'+round));return story.questions.map((q,i)=>{const choices=shuffle([q.answer,...q.wrong],r).map(object);return {id:'stories-'+round+'-'+i,prompt:q.prompt,choices,ok:choices.findIndex(v=>v.value===q.answer),cue:null};});}
 if(activity==='memory'||activity==='drawing')throw Error('Usa l’attività dedicata');
 const r=rng(hash(id+'-'+activity+'-'+round)),items=OBJECTS[id],kind=activity==='colors'?'color':activity==='shapes'?'shape':activity==='numbers'?'count':'object';
 const bank=kind==='color'?[0,1,2,3,4]:kind==='shape'?[...SHAPES]:kind==='count'?[1,2,3,4,5]:items;
 const targets=shuffle(bank,r).slice(0,GAME_LENGTH);
 return targets.map((target,i)=>{
  const other=shuffle(bank.filter(v=>v!==target),r);
  const choices=shuffle([target,...other.slice(0,2)],r).map(v=>visual(kind,v));
  const ok=choices.findIndex(v=>v.value===target);
  let cue=visual(kind,target);
  if(activity==='numbers'){cue=visual('dots',target);choices.forEach(v=>v.item=items[(round+i)%items.length]);}
  if(activity==='patterns')cue={kind:'pattern',value:[other[0],target,other[0],target,other[0]]};
  return {id:activity+'-'+round+'-'+i,cue,choices,ok};
 });
}
export function emptyPreschool(){return {version:1,rounds:{},attempts:[],drafts:{}};}
export function readPreschool(key,profile){try{return cleanPreschool(JSON.parse(localStorage.getItem(key)||'null'),profile);}catch{return emptyPreschool()}}
export function cleanPreschool(raw,profile){
 const data=emptyPreschool();
 if(raw?.version!==1)return data;
 for(const a of [...ACTIVITIES,{id:"pairs"}]){
  const n=raw.rounds?.[a.id];if(Number.isSafeInteger(n)&&n>=0)data.rounds[a.id]=n;
  const d=raw.drafts?.[a.id];
  if(a.id==='drawing')continue;
  if(a.id==='memory'){if(d&&d.round===(data.rounds.memory||0)&&[6,12,18].includes(d.size??6)&&MEMORY_THEMES.some(t=>t.id===d.theme)&&Array.isArray(d.matched)&&Number.isInteger(d.misses)&&d.misses>=0){const matched=[...new Set(d.matched.filter(i=>Number.isInteger(i)&&i>=0&&i<(d.size??6)))];const deck=memoryDeck(profile||'ryan',d.theme,d.round,d.size??6,Number.isSafeInteger(d.variant)&&d.variant>=0?d.variant:0);const valid=matched.every(i=>matched.some(j=>i!==j&&deck[i]===deck[j]));data.drafts.memory={round:d.round,theme:d.theme,...(d.size===undefined?{}:{size:d.size,variant:Number.isSafeInteger(d.variant)&&d.variant>=0?d.variant:0}),matched:valid?matched:[],misses:d.misses};}continue;}
  if(d&&Number.isSafeInteger(d.round)&&d.round>=0&&d.round===(data.rounds[a.id]||0)&&Number.isInteger(d.index)&&d.index>=0&&d.index<GAME_LENGTH&&Number.isInteger(d.misses)&&d.misses>=0){
   data.drafts[a.id]={round:d.round,index:d.index,misses:d.misses,ready:d.ready===true,solved:d.solved===true,lastWrong:Number.isInteger(d.lastWrong)&&d.lastWrong>=0&&d.lastWrong<3?d.lastWrong:null};
  }
 }
 data.attempts=(Array.isArray(raw.attempts)?raw.attempts:[]).filter(a=>(a?.activity==='pairs'||ACTIVITIES.some(x=>x.id===a?.activity))&&Number.isSafeInteger(a.round)&&a.round>=0&&Number.isInteger(a.misses)&&a.misses>=0&&typeof a.date==='string').map(a=>({activity:a.activity,round:a.round,misses:a.misses,date:a.date}));
 return data;
}
