import assert from 'node:assert/strict';
import {chromium} from 'playwright';
const base=process.env.TEST_URL||'http://127.0.0.1:4189/';
const key=process.env.TEST_PORTRAIT_KEY;
if(!/^http:\/\/(localhost|127\.0\.0\.1):/.test(base)||!key)throw Error('Use local fixture and private authorized reference key');
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/tmp/chromium',headless:true,args:['--no-sandbox']});
try{
 for(const viewport of [{width:1024,height:768},{width:390,height:844},{width:320,height:720}]){
  const page=await browser.newPage({viewport,isMobile:viewport.width<1100,hasTouch:true});
  let errors=0;page.on('pageerror',()=>errors++);
  await page.goto(base+'#portrait='+key);
  for(const [id,name] of [['ryan','Taz'],['jason','Sam']]){
   await page.getByRole('button',{name:id.toUpperCase(),exact:true}).click();
   const dock=page.locator('.junior-helper');
   await dock.locator('svg.junior-reference-character image').waitFor();
   const loaded=await dock.locator('svg image').getAttribute('href');assert.ok(loaded.startsWith('blob:'));
   assert.equal(await dock.evaluate(e=>getComputedStyle(e).position),'fixed');
   const before=await dock.boundingBox();assert.ok(before.x+before.width<=viewport.width+1);assert.ok(before.y+before.height>=viewport.height-30);
   if(viewport.width<=700){const main=await page.locator('.little-main').boundingBox();assert.ok(main.y+main.height<=before.y+3,'Game scroll area must not sit under dock')}
   await page.screenshot({path:'/tmp/junior-fixed-'+id+'-'+viewport.width+'.png'});
   await page.locator('[data-game=colors]').click();
   await dock.locator('svg.junior-reference-character image').waitFor();
   await page.getByRole('button',{name:'Ascolta come si gioca',exact:true}).waitFor({state:'visible'});
   await page.getByRole('button',{name:'Aiutami, '+name,exact:true}).click();await page.waitForFunction(()=>document.querySelector('audio').currentTime>0);
   assert.equal(await page.locator('.little-cue').evaluate(e=>getComputedStyle(e).outlineWidth),'4px');
   if(viewport.width<=700)await page.locator('.little-main').evaluate(e=>e.scrollTop=e.scrollHeight);
   else await page.evaluate(()=>window.scrollTo(0,document.body.scrollHeight));
   const after=await dock.boundingBox();assert.ok(Math.abs(after.x+after.width-before.x-before.width)<3);
   // The transient help balloon may make the aside taller; the dock button stays pinned.
   const button=await dock.locator('button').boundingBox();assert.ok(button.y+button.height>=viewport.height-30);
   assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),false);
   await page.screenshot({path:'/tmp/junior-fixed-game-'+id+'-'+viewport.width+'.png'});
   await page.getByRole('button',{name:'Cambia bambino'}).click();
  }
  assert.equal(errors,0);await page.close();
 }
 console.log('PASS encrypted original character references, fixed lower-right dock, visible audio, scroll-safe mobile, iPad, and both character profiles.');
}finally{await browser.close()}
