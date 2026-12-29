// Local, foreground usage budget. A daily budget cannot be renewed by a reload,
// reopening the page, a second tab, or importing/resetting mission progress.
import {storageKeys} from './storage-keys.js';
export const TIME_KEY=storageKeys().time;
export const DAILY_MS=20*60*1000;
export const EXTENSIONS=[5,10,15];
const HEARTBEAT_MS=3000;
const dateFormatter=new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Zurich',year:'numeric',month:'2-digit',day:'2-digit'});
export function dayKey(now){const p=Object.fromEntries(dateFormatter.formatToParts(now).map(x=>[x.type,x.value]));return p.year+'-'+p.month+'-'+p.day;}
export function newBudget(now){return {day:dayKey(now),remaining:DAILY_MS,owner:null,at:null};}
export function normalizeBudget(value,now){
 const fresh=newBudget(now);
 if(value===null)return fresh;
 if(!value||typeof value!=='object'||typeof value.day!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(value.day)||!Number.isFinite(value.remaining)||value.remaining<0)return {...fresh,remaining:0};
 if(value.day<fresh.day)return fresh;
 return {day:value.day,remaining:Math.max(0,value.remaining),owner:typeof value.owner==='string'&&Number.isFinite(value.at)?value.owner:null,at:Number.isFinite(value.at)?value.at:null};
}
export function tickBudget(value,now,owner,visible){
 let s=normalizeBudget(value,now);
 // Only one visible tab owns the heartbeat; if a tab crashes or closes,
 // a later tab can claim the expired lease. A slept/browser-hidden tab
 // does not count the entire absent interval.
 const stale=s.owner&&(now-s.at>=HEARTBEAT_MS||now<s.at);
 if(s.owner&&(s.owner===owner||stale)){
  const elapsed=Math.max(0,Math.min(HEARTBEAT_MS,now-s.at));
  s={...s,remaining:Math.max(0,s.remaining-elapsed),owner:null,at:null};
 }
 if(visible&&!s.owner&&s.remaining>0)s={...s,owner,at:now};
 return s;
}
export function extendBudget(value,now,owner,visible,minutes){
 if(!EXTENSIONS.includes(minutes))throw new Error('Durata non consentita');
 const current=tickBudget(value,now,owner,visible);
 return tickBudget({...current,remaining:current.remaining+minutes*60000},now,owner,visible);
}
export function timeLabel(ms){const seconds=Math.ceil(Math.max(0,ms)/1000);return String(Math.floor(seconds/60)).padStart(2,'0')+':'+String(seconds%60).padStart(2,'0');}
