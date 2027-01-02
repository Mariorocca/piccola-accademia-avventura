import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {familyKeys} from '../src/family-profiles.js';
import {memoryDeck,MEMORY_THEMES} from '../src/preschool-memory.js';
const base=process.env.TEST_URL||'http://127.0.0.1:4191/';
if(!/^http:\/\/(localhost|127\.0\.0\.1):/.test(base))throw Error('Local fixture only');
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/tmp/chromium',headless:true,args:['--no-sandbox']});
try{
 const ctx=await browser.newContext({viewport:{width:1024,height:1366},isMobile:true,hasTouch:true});
 const p=await ctx.newPage(),errors=[];p.on('pageerror',e=>errors.push(e.message));
 const profile='ryan',key=familyKeys(profile).progress;
 const save=()=>p.evaluate(k=>JSON.parse(localStorage.getItem(k)),key);
 await p.goto(base);await p.getByRole('button',{name:'RYAN',exact:true}).click();await p.locator('[data-game=memory]').click();
 assert.equal(await p.getByText('Fiabe',{exact:true}).count(),1);
 assert.equal(await p.locator('.memory-theme-grid button').count(),MEMORY_THEMES.length);
 await p.locator('[data-memory-size="18"]').click();await p.locator('[data-memory-theme=rescue]').click();
 let draft=(await save()).drafts.memory;
 assert.equal(draft.size,18);let deck=memoryDeck(profile,draft.theme,draft.round,draft.size,draft.variant);
 assert.equal(await p.locator('[data-memory-card]').count(),18);
 const crew=['officer','firefighter','nurse'];for(const c of crew){let ix=deck.findIndex(v=>v===c),other=deck.findLastIndex(v=>v===c);await p.locator('[data-memory-card="'+ix+'"]').click();await p.locator('[data-memory-card="'+other+'"]').click();assert.equal(await p.locator('[data-art="'+c+'"]').count(),2)}
 const matched=(await save()).drafts.memory.matched;
 assert.equal(matched.length,6);
 assert.equal(await p.locator('.memory-progress').getAttribute('aria-valuemax'),'9');
 const sameView=await p.locator('.memory-board').evaluate(el=>el.getBoundingClientRect().right<=innerWidth+1);
 assert.equal(sameView,true);
 await p.screenshot({path:'/tmp/academy-memory-ipad.png',fullPage:true});
 await p.reload();await p.getByRole('button',{name:'RYAN',exact:true}).click();await p.locator('[data-game=memory]').click();assert.deepEqual((await save()).drafts.memory.matched,matched);
 // Complete all remaining pairs.
 for(const c of new Set(deck)){if(crew.includes(c))continue;const a=deck.indexOf(c),b=deck.lastIndexOf(c);await p.locator('[data-memory-card="'+a+'"]').click();await p.locator('[data-memory-card="'+b+'"]').click()}
 await p.getByRole('button',{name:'⭐ Conquista la stella!'}).click();assert.equal((await save()).rounds.memory,1);
 assert.equal((await save()).attempts.filter(a=>a.activity==='memory').length,1);
 await p.getByRole('button',{name:'🏠 Altri giochi'}).click();await p.locator('[data-game=memory]').click();await p.locator('[data-memory-theme=stitch]').click();
 draft=(await save()).drafts.memory;assert.equal(draft.size,12);deck=memoryDeck(profile,draft.theme,draft.round,draft.size,draft.variant);
 await p.getByRole('button',{name:'Altri temi',exact:true}).click();await p.waitForTimeout(10);await p.locator('[data-memory-theme=stitch]').click();
 let second=(await save()).drafts.memory;
 assert.notDeepEqual(deck,memoryDeck(profile,second.theme,second.round,second.size,second.variant));
 // Simulate compact portrait viewport separately.
 await p.setViewportSize({width:390,height:844});assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),true);
 assert.deepEqual(errors,[]);
 console.log('PASS iPad 18-card rescue, actual staff art, resume, completion, Fiabe re-entry variation, compact layout.');
}finally{await browser.close()}
