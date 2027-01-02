import assert from 'node:assert/strict';
import {readFile,stat} from 'node:fs/promises';
import {seasonAt,seasonInfo,SEASONS} from '../src/season.js';
import {DRAWINGS,LEGACY_DRAWINGS,nextDrawings} from '../src/drawing-bank.js';
const cases=[
 ['2027-02-28T22:59:59.999Z','winter'],['2027-02-28T23:00:00Z','spring'],
 ['2027-05-31T21:59:59.999Z','spring'],['2027-05-31T22:00:00Z','summer'],
 ['2027-08-31T21:59:59.999Z','summer'],['2027-08-31T22:00:00Z','autumn'],
 ['2027-11-30T22:59:59.999Z','autumn'],['2027-11-30T23:00:00Z','winter']
];
for (const [iso,expected] of cases) assert.equal(seasonAt(new Date(iso)),expected,iso);
assert.equal(DRAWINGS.length,36);assert.equal(LEGACY_DRAWINGS.length,36);assert.equal(new Set([...DRAWINGS,...LEGACY_DRAWINGS].map(d=>d.id)).size,72);
for(const d of DRAWINGS.filter(d=>d.season)){
 if(d.src.endsWith('.png')){const b=await readFile(new URL('../public'+d.src,import.meta.url));assert.equal(b.readUInt32BE(16),720);assert.equal(b.readUInt32BE(20),540);continue;}
 const svg=await readFile(new URL('../public'+d.src,import.meta.url),'utf8');
 assert.match(svg,/viewBox="0 0 720 540"/);assert.match(svg,/stroke="#171717"/);
 assert.doesNotMatch(svg,/<script|<image|https?:\/\/(?!www\.w3\.org)/i);
}
for(const season of SEASONS){
 assert.ok(seasonInfo(season).icon);
 const seasonal=new Set(DRAWINGS.filter(d=>d.season===season).map(d=>d.id));
 assert.equal(seasonal.size,3);
 let prev=[], seen=new Set(),seed=37;
 const random=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/2**32;};
 for(let i=0;i<150;i++){
  const sheets=nextDrawings(prev,random,season);
  assert.equal(sheets.length,6); assert.equal(new Set(sheets.map(x=>x.id)).size,6);
  assert.ok(sheets.every(d=>!prev.includes(d.id)));
  assert.deepEqual(Object.values(sheets.reduce((a,d)=>(a[d.theme]=(a[d.theme]||0)+1,a),{})),[2,2,2]);
  const active=sheets.filter(d=>d.season);assert.equal(active.length,1);assert.equal(active[0].season,season);
  seen.add(active[0].id);prev=sheets.map(d=>d.id);
 }
 assert.equal(seen.size,3);
}
for(const profile of ['ethan','ryan','jason']) for(const type of ['winter','foliage']){
 const url=new URL('../public/seasonal/'+profile+'-'+type+'.webp',import.meta.url);
 const bytes=await readFile(url);assert.equal(bytes.subarray(8,12).toString(),'WEBP');assert.ok((await stat(url)).size>1000);
}
console.log('PASS Europe/Zurich season boundaries and DST, 36 sheets, 600 seasonal groups with unique 2+2+2 themes, three seasonal options per season, six terrain masks.');
