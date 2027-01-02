import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {DRAWINGS} from '../src/drawing-bank.js';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/tmp/chromium',args:['--no-sandbox']});
const base=process.env.TEST_URL||'http://127.0.0.1:4189/';
const labels={winter:'Inverno',spring:'Primavera',summer:'Estate',autumn:'Autunno'};
const dates={winter:'2027-01-02T11:00:00Z',spring:'2027-04-15T11:00:00Z',summer:'2027-07-15T11:00:00Z',autumn:'2027-10-15T11:00:00Z'};
try{
 for(const [season,iso] of Object.entries(dates)){
  const p=await browser.newPage({viewport:{width:1024,height:768},hasTouch:true,isMobile:true,reducedMotion:'reduce',timezoneId:'America/Los_Angeles'});
  const errors=[];p.on('pageerror',e=>errors.push(e.message));
  await p.clock.setFixedTime(new Date(iso));
  await p.goto(base);
  for(const profile of ['ryan','jason']){
   await p.getByRole('button',{name:profile.toUpperCase(),exact:true}).click();
   const overlay=p.locator('.junior-map .seasonal-map-layer');
   await overlay.waitFor();assert.equal(await overlay.getAttribute('data-season'),season);
   assert.equal(await overlay.getAttribute('data-season-profile'),profile);
   assert.ok((await p.locator('.junior-map-heading').innerText()).includes(labels[season]));
   assert.equal(await overlay.evaluate(el=>getComputedStyle(el).pointerEvents),'none');
   assert.equal(await overlay.locator('.season-particles').evaluate(el=>getComputedStyle(el).display),'none');
   if(season==='summer')assert.equal(await overlay.locator('.season-terrain').count(),0);
   else{
    assert.match(await overlay.locator('.season-terrain').getAttribute('src'),new RegExp(profile+'-'+(season==='winter'?'winter':'foliage')+'\\.webp'));
    await overlay.locator('img').evaluate(img=>img.decode());
   }
   await p.screenshot({path:'/tmp/academy-season-'+profile+'-'+season+'.png'});
   await p.locator('[data-game=drawing]').click();
   const getIds=()=>p.locator('[data-drawing]').evaluateAll(items=>items.map(x=>x.dataset.drawing));
   const first=await getIds();assert.equal(first.length,6);
   assert.equal(DRAWINGS.filter(d=>d.season===season&&first.includes(d.id)).length,1);
   await p.getByRole('button',{name:'← Isole'}).click();await p.locator('[data-game=drawing]').click();
   const second=await getIds();assert.equal(second.length,6);assert.ok(second.every(id=>!first.includes(id)));
   assert.equal(DRAWINGS.filter(d=>d.season===season&&second.includes(d.id)).length,1);
   await p.getByRole('button',{name:'Cambia bambino'}).click();
  }
  assert.deepEqual(errors,[]);
  await p.close();
 }
 // Test an already-open map crossing the Zurich boundary in real-time.
 const page=await browser.newPage({viewport:{width:1024,height:768}});
 await page.clock.setFixedTime(new Date('2027-02-28T22:59:55Z'));await page.goto(base);
 await page.getByRole('button',{name:'RYAN',exact:true}).click();
 assert.equal(await page.locator('.junior-map .seasonal-map-layer').getAttribute('data-season'),'winter');
 await page.clock.setFixedTime(new Date('2027-02-28T23:00:01Z'));
 await page.evaluate(()=>document.dispatchEvent(new Event('visibilitychange')));
 await page.waitForFunction(()=>document.querySelector('.junior-map .seasonal-map-layer')?.dataset.season==='spring');
 await page.close();
 console.log('PASS four calendar seasons in both junior maps, terrain image decode, reduced motion, nonblocking overlay, 6-sheet drawing rotation per season, visibility refresh across Zurich boundary.');
}finally{await browser.close();}
