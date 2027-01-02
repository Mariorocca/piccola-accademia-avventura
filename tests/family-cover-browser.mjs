import assert from 'node:assert/strict';
import {chromium} from 'playwright';
const key=process.env.TEST_PORTRAIT_KEY;
if(!/^[A-Za-z0-9_-]{43}$/.test(key||''))throw Error('Private test portrait key required through environment; never commit it.');
const base=process.env.TEST_URL||'http://127.0.0.1:4189/';
if(!/^http:\/\/(localhost|127\.0\.0\.1):/.test(base))throw Error('Local fixture only');
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/tmp/chromium',headless:true,args:['--no-sandbox']});
async function openPage(width,height,fragment=''){
 const p=await browser.newPage({viewport:{width,height},isMobile:true,hasTouch:true});
 // Cover-only fixture: the real album authorization is separately tested by nonni-portal-browser.
 await p.route('**/api/nonni?**',route=>route.fulfill({status:200,contentType:'application/json',body:JSON.stringify({gallery:[]})}));
 await p.addInitScript(()=>{if(!localStorage.getItem('piccola-accademia-v1'))localStorage.setItem('piccola-accademia-v1',JSON.stringify({tutorialSeen:true,parentPin:'8675'}));});
 await p.goto(base+fragment);return p;
}
async function checkCover(img){
 await img.waitFor();await img.evaluate(el=>el.decode());
 assert.match(await img.getAttribute('src'),/^blob:/);
 assert.deepEqual(await img.evaluate(el=>[el.naturalWidth,el.naturalHeight]),[932,1120]);
}
try{
 const p=await openPage(1024,1366,'#portrait='+key);let errors=0;p.on('pageerror',()=>errors++);
 for(const name of ['ETHAN','RYAN','JASON']){
  await p.getByRole('button',{name,exact:true}).click();
  const tile=p.getByRole('button',{name:/Famiglia e amici/});await checkCover(tile.locator('img[data-family-cover]'));
  await tile.click();const album=p.getByRole('region',{name:'Famiglia e amici',exact:true});
  await album.getByRole('heading',{name:'Famiglia e amici',exact:true}).waitFor();await checkCover(album.getByAltText('La nostra foto di famiglia'));
  assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),false);
  await p.getByRole('button',{name:'Cambia bambino'}).click();
 }
 assert.equal(errors,0);await p.close();
 const phone=await openPage(320,800,'#portrait='+key);await phone.getByRole('button',{name:'RYAN',exact:true}).click();await checkCover(phone.locator('.family-album-button img[data-family-cover]'));await phone.getByRole('button',{name:/Famiglia e amici/}).click();await checkCover(phone.locator('.family-album-head img[data-family-cover]'));assert.equal(await phone.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),false);await phone.close();
 // No key: no ciphertext request; wrong key: ciphertext cannot be displayed.
 const missing=await openPage(390,844);let coverRequests=0;missing.on('request',r=>{if(r.url().includes('family-cover.bin'))coverRequests++;});await missing.getByRole('button',{name:'RYAN',exact:true}).click();await missing.locator('.family-album-button .family-cover-fallback').waitFor();await missing.getByRole('button',{name:/Famiglia e amici/}).click();await missing.locator('.family-album-head .family-cover-fallback').waitFor();await missing.waitForTimeout(250);assert.equal(coverRequests,0);assert.equal(await missing.locator('img[data-family-cover]').count(),0);await missing.close();
 const wrong=await openPage(390,844,'#portrait='+(key==='A'.repeat(43)?'B':'A').repeat(43));await wrong.getByRole('button',{name:'JASON',exact:true}).click();await wrong.locator('.family-album-button .family-cover-fallback').waitFor();await wrong.waitForTimeout(350);assert.equal(await wrong.locator('img[data-family-cover]').count(),0);await wrong.close();
 console.log('PASS family cover decrypts only with authorized capability, all three homes and child album, portrait dimensions, phone layout, missing/wrong key fallback.');
}finally{await browser.close()}
