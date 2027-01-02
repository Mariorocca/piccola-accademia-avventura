import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {chromium} from 'playwright';
import {DRAWINGS,LEGACY_DRAWINGS,nextDrawings} from '../src/drawing-bank.js';
const all=[...DRAWINGS,...LEGACY_DRAWINGS];
assert.equal(new Set(all.map(d=>d.id)).size,72);
for(const d of all){
 const bytes=await readFile(new URL('../public'+d.src,import.meta.url));
 assert.ok(bytes.length>100,d.id);
 if(d.src.endsWith('.svg'))assert.doesNotMatch(bytes.toString(),/<script|<image|https?:\/\/(?!www\.w3\.org)/i);
}
const variants={
 'grandi-inverno-rally':'grandi-rally','grandi-inverno-calcio':'grandi-tiro-dinamico',
 'grandi-primavera-unicorno':'grandi-unicorno','grandi-primavera-spider':'grandi-ragno-spider','grandi-primavera-calcio':'grandi-tiro-dinamico',
 'grandi-estate-castello-sabbia':'grandi-castello-reale','grandi-estate-spider':'grandi-ragno-spider','grandi-estate-calcio':'grandi-portiere-in-volo',
 'grandi-autunno-bosco':'grandi-casa-bosco','grandi-autunno-rally':'grandi-rally','grandi-autunno-calcio':'grandi-tiro-dinamico'
};
for(const season of ['winter','spring','summer','autumn']){
 let previous=[];
 for(let i=0;i<200;i++){
  let group=nextDrawings(previous,Math.random,season);assert.ok(group.every(Boolean));assert.equal(group.length,6);assert.ok(group.every(d=>!previous.includes(d.id)));
  const ids=group.map(d=>d.id);const seasonal=group.find(d=>d.season);
  assert.ok(!ids.includes(variants[seasonal.id]));assert.ok(ids.filter(id=>['grandi-lambo-wedge','grandi-ferrari-coupe','grandi-ragno-spider'].includes(id)).length<=1);
  previous=ids;
 }
}
const sources=await Promise.all(DRAWINGS.map(async d=>({id:d.id,url:'data:image/'+(d.src.endsWith('.png')?'png':'svg+xml')+';base64,'+(await readFile(new URL('../public'+d.src,import.meta.url))).toString('base64')})));
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/tmp/chromium',args:['--no-sandbox']});
try{
 const page=await browser.newPage();
 const stats=await page.evaluate(async sources=>{
  const canvas=document.createElement('canvas');canvas.width=720;canvas.height=540;const ctx=canvas.getContext('2d',{willReadFrequently:true});
  const result=[];
  for(const {id,url} of sources){
   const img=new Image();img.src=url;await img.decode();ctx.fillStyle='#fff';ctx.fillRect(0,0,720,540);ctx.drawImage(img,0,0,720,540);
   const {data}=ctx.getImageData(0,0,720,540),w=720,h=540,n=w*h,seen=new Uint8Array(n),queue=new Int32Array(n);
   let ink=0,big=0;
   for(let i=0;i<n;i++){const j=i*4;if(Math.min(data[j],data[j+1],data[j+2])<218){seen[i]=1;ink++;}}
   for(let i=0;i<n;i++){
    if(seen[i])continue;let head=0,tail=1,border=false;queue[0]=i;seen[i]=1;
    const add=j=>{if(j>=0&&j<n&&!seen[j]){seen[j]=1;queue[tail++]=j;}};
    while(head<tail){const j=queue[head++],x=j%w,y=(j/w)|0;if(x===0||x===w-1||y===0||y===h-1)border=true;if(x>0)add(j-1);if(x<w-1)add(j+1);if(y>0)add(j-w);if(y<h-1)add(j+w);}
    if(!border&&tail>=200)big++;
   }
   result.push({id,ink,big});
  }
  return result;
 },sources);
 for(const {id,ink,big} of stats){assert.ok(ink>=2000,id+' needs visible lines');assert.ok(big>=3,id+' needs at least three sizeable closed bucket-fill regions, found '+big);}
 console.log('PASS all 36 new printable images decode and contain >=3 substantial closed colourable regions; '+all.length+' distinct retained IDs; 800 varied galleries.');
}finally{await browser.close();}
