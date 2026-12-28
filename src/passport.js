// The passport is independent of points/stars, and never closes an earned island.
export const ISLAND_IDS=['matematica','italiano','logica','geometria','geografia','scienze','inglese'];
export const START_ISLANDS=ISLAND_IDS.slice(0,2);
export const hasStamp=(data,id)=>Number(data.completed?.[id]?.stars)>0||Number(data.completed?.[id]?.best)>=70;
export const stampIds=data=>ISLAND_IDS.filter(id=>hasStamp(data,id));
export function normalizePassport(data){
 const completed=data.completed||{},drafts=data.drafts||{};
 const legacyStars=Object.values(completed).reduce((n,c)=>n+Math.max(0,Number(c?.stars)||0),0);
 // Existing TEST players keep every island available under the old star rule.
 const saved=Array.isArray(data.passportUnlocked)?data.passportUnlocked:ISLAND_IDS.slice(0,Math.min(7,2+Math.floor(legacyStars)));
 const allowed=new Set([...START_ISLANDS,...saved,...ISLAND_IDS.filter(id=>completed[id]||drafts[id])]);
 return ISLAND_IDS.filter(id=>allowed.has(id));
}
export function passportAfterMission(data,id,won){
 const unlocked=normalizePassport(data);
 const newStamp=Boolean(won&&ISLAND_IDS.includes(id)&&unlocked.includes(id)&&!hasStamp(data,id));
 const unlockedIsland=newStamp?ISLAND_IDS.find(key=>!unlocked.includes(key))||null:null;
 return {newStamp,unlockedIsland,passportUnlocked:unlockedIsland?ISLAND_IDS.filter(key=>unlocked.includes(key)||key===unlockedIsland):unlocked};
}
