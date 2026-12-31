import assert from 'node:assert/strict';
import {chromium} from 'playwright';
const key=process.env.TEST_PORTRAIT_KEY;
if(!/^[A-Za-z0-9_-]{43}$/.test(key||''))throw Error('Private test key required via environment; never commit it.');
const base=process.env.TEST_URL||'http://127.0.0.1:4189/';
if(!/^http:\/\/(localhost|127\.0\.0\.1):/.test(base))throw Error('Local fixture only');
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/usr/bin/chromium',headless:true,args:['--no-sandbox']});
try{
 const p=await browser.newPage({viewport:{width:1024,height:1366},isMobile:true,hasTouch:true});
 let errors=0;p.on('pageerror',()=>errors++);
 await p.goto(base+'#portrait='+key);
 for(const id of ['ethan','ryan','jason']){
  const img=p.locator('.family-card.'+id+' img[data-portrait="'+id+'"]');
  await img.waitFor();await p.waitForFunction(id=>{const im=document.querySelector('.family-card.'+id+' img');return im?.complete&&im.naturalWidth>0},id);
  assert.ok((await img.getAttribute('src')).startsWith('blob:'));
 }
 const srcs=await p.locator('.family-card img').evaluateAll(images=>images.map(im=>im.src));assert.equal(new Set(srcs).size,3);
 for(const id of ['ryan','jason']){
  await p.getByRole('button',{name:id.toUpperCase(),exact:true}).click();
  const img=p.locator('.junior-portrait img[data-portrait="'+id+'"]');await img.waitFor();
  await p.waitForFunction(()=>document.querySelector('.junior-portrait img')?.naturalWidth>0);
  assert.equal(await p.locator('.junior-portrait img').count(),1);
  await p.locator('[data-game=memory]').click();assert.equal(await p.locator('.junior-portrait img').count(),0);
  await p.getByRole('button',{name:'Cambia bambino'}).click();await p.locator('.family-card img').first().waitFor();
 }
 await p.goto(base);await p.locator('.family-card').first().waitFor();assert.equal(await p.locator('.family-card img').count(),0);
 await p.goto(base+'#portrait='+'A'.repeat(43));await p.waitForTimeout(400);assert.equal(await p.locator('.family-card img').count(),0);
 assert.equal(errors,0);
 const small=await browser.newPage({viewport:{width:320,height:800},isMobile:true,hasTouch:true});await small.goto(base+'#portrait='+key);await small.locator('.family-card.ryan img').waitFor();
 assert.equal(await small.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),false);await small.getByRole('button',{name:'RYAN',exact:true}).click();await small.locator('.junior-portrait img').waitFor();assert.equal(await small.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),false);
 console.log('PASS three correctly assigned protected portraits, both child homes, fallback, tablet and mobile layout.');
}finally{await browser.close()}
