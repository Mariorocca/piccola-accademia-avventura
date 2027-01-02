import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {MEMORY_THEMES,memoryDeck} from '../src/preschool-memory.js';
import {familyKeys,ACTIVITIES} from '../src/family-profiles.js';
import {STORIES} from '../src/preschool-stories.js';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/usr/bin/chromium',headless:true,args:['--no-sandbox']});
const base=process.env.TEST_URL||'http://127.0.0.1:4189/';
if(!/^http:\/\/(localhost|127\.0\.0\.1):/.test(base))throw Error('Local fixture only');
try{
 const p=await browser.newPage({viewport:{width:1024,height:1366},isMobile:true,hasTouch:true}), errors=[];
 p.on('pageerror',e=>errors.push(e.message));
 const profile=()=>p.evaluate(k=>JSON.parse(localStorage.getItem(k)),familyKeys('jason').progress);
 await p.goto(base);
 assert.match(await p.locator('.family-card').first().innerText(),/L’isola dell’esploratore/);
 await p.getByRole('button',{name:'JASON',exact:true}).click();
 await p.locator('.junior-map img').waitFor();
 assert.equal(await p.locator('.junior-map img').getAttribute('src'),'/archipelago-jason.webp');
 assert.equal(await p.locator('.junior-island').count(),7);
 await p.screenshot({path:'/tmp/jason-map.png',fullPage:true});
 assert.equal(await p.locator('[data-practical]').count(),6);
 await p.locator('[data-practical=socks]').click();await p.getByRole('button',{name:'Ascolta la missione'}).click();await p.waitForFunction(()=>document.querySelector('audio').currentTime>0);await p.getByRole('button',{name:'✓ Ho capito, vado a provare!'}).click();assert.equal((await profile()).attempts.length,0);
 await p.locator('[data-game=memory]').click();
 for(let r=0;r<MEMORY_THEMES.length;r++){
  const t=MEMORY_THEMES[r];await p.locator('[data-memory-theme='+t.id+']').click();
  const deck=memoryDeck('jason',t.id,r,12,(await profile()).drafts.memory.variant??0);assert.equal(await p.locator('.memory-card').count(),12);
  assert.equal(await p.locator('.memory-card.revealed').count(),0);
  if(r===0){await p.getByRole('button',{name:'Ascolta come si gioca'}).click();await p.waitForFunction(()=>document.querySelector('audio').currentTime>0);await p.getByRole('button',{name:'Ascolta come si gioca'}).click();assert.equal(await p.locator('audio').evaluate(a=>a.paused),true)}
  let idx=0;
  for(const card of new Set(deck)){
   const positions=deck.map((x,i)=>x===card?i:-1).filter(i=>i!==-1);
   for(const i of positions)await p.locator('[data-memory-card="'+i+'"]').click();
   idx++;
   assert.equal(await p.locator('.memory-card.matched').count(),2*idx);
   if(r===1&&idx===1){await p.reload();await p.getByRole('button',{name:'JASON',exact:true}).click();await p.locator('[data-game=memory]').click();assert.equal(await p.locator('.memory-card.matched').count(),2);}
  }
  if(r===0)await p.screenshot({path:'/tmp/jason-memory.png',fullPage:true});
  await p.getByRole('button',{name:'⭐ Conquista la stella!'}).click();
  assert.equal((await profile()).rounds.memory,r+1);
  if(r<MEMORY_THEMES.length-1){if(await p.locator('.junior-celebration-dialog[open]').count())await p.locator('.junior-celebration-dismiss').click();await p.getByRole('button',{name:'🔁 Gioca ancora'}).click();}
 }
 if(await p.locator('.junior-celebration-dialog[open]').count())await p.locator('.junior-celebration-dismiss').click();await p.getByRole('button',{name:'🏠 Altri giochi'}).click();
 await p.locator('[data-game=stories]').click();
 await p.getByRole('button',{name:'Ascolta la fiaba'}).click();await p.waitForFunction(()=>[...document.querySelectorAll('audio')].some(a=>a.currentTime>0));
 await p.getByRole('button',{name:'▶ Giochiamo!'}).click();await p.getByRole('button',{name:'Ascolta la domanda'}).click();await p.waitForFunction(()=>[...document.querySelectorAll('audio')].some(a=>a.src.endsWith('story-0-q0.mp3')&&a.currentTime>0));
 await p.screenshot({path:'/tmp/jason-stories.png',fullPage:true});
 await p.getByRole('button',{name:'← Isole'}).click();
 for(const a of ACTIVITIES.filter(a=>!['memory','stories','drawing'].includes(a.id))){
  await p.locator('[data-game='+a.id+']').click();assert.equal(await p.locator('.little-cue .cue-badge').count(),1);await p.getByRole('button',{name:'👀 Guarda un esempio'}).click();assert.equal(await p.locator('.example-correct').count(),1);await p.getByRole('button',{name:'👀 Chiudi l’esempio'}).click();await p.getByRole('button',{name:'Ascolta come si gioca'}).click();await p.waitForFunction(()=>document.querySelector('audio').currentTime>0);await p.getByRole('button',{name:'← Isole'}).click();
 }
 const urls=[...['table','socks','sorting','plants','sizes','story'].map(a=>'practical-'+a),...ACTIVITIES.map(a=>a.id),...STORIES.flatMap((s,i)=>['story-'+i,...s.questions.map((q,j)=>'story-'+i+'-q'+j)])];
 for(const basename of urls){const r=await p.request.get(base+'junior-audio/'+basename+'.mp3');assert.equal(r.status(),200);assert.ok((await r.body()).length>1000)}
 await p.getByRole('button',{name:'Cambia bambino'}).click();await p.getByRole('button',{name:'RYAN',exact:true}).click();assert.equal(await p.locator('.junior-map img').getAttribute('src'),'/archipelago-ryan.webp');await p.screenshot({path:'/tmp/ryan-map.png',fullPage:true});
 const small=await browser.newPage({viewport:{width:320,height:800},hasTouch:true,isMobile:true});await small.goto(base);await small.getByRole('button',{name:'JASON',exact:true}).click();
 assert.equal(await small.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),false);await small.screenshot({path:'/tmp/jason-mobile-map.png',fullPage:true});await small.locator('[data-game=memory]').click();await small.locator('[data-memory-theme=stitch]').click();assert.equal(await small.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),false);await small.close();
 assert.deepEqual(errors,[]);console.log('PASS all 5 Memory themes with saved matching, stars once, audio playback per game, story and question MP3, both maps, 320px.');
}finally{await browser.close()}
