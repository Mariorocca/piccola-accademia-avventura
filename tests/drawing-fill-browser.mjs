import assert from 'node:assert/strict';
import {chromium} from 'playwright';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/tmp/chromium',args:['--no-sandbox']});
const base=process.env.TEST_URL||'http://127.0.0.1:4194/';
try{
 const p=await browser.newPage({viewport:{width:1366,height:1024},hasTouch:true,isMobile:true});const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.goto(base);await p.evaluate(()=>{const stroke=[{tool:'marker',color:'#e3272e',points:[[1434,1074]]}];localStorage.setItem('piccola-accademia-v1-ryan-drawing-v1-calciatore',JSON.stringify(stroke));localStorage.setItem('piccola-accademia-v1-jason-drawing-v1-oc-170154',JSON.stringify(stroke));});await p.getByRole('button',{name:'RYAN',exact:true}).click();
 // Legacy artworks retain original IDs and are available from the local archive. The seed is an unrelated corner mark; verify prior saved material still fills correctly.
 await p.evaluate(()=>{window.originalRandom=Math.random;Math.random=()=>.8});
 await p.locator('[data-game=drawing]').click();await p.evaluate(()=>{Math.random=window.originalRandom;});
 await p.getByRole('button',{name:/I miei disegni/}).click();const football=p.locator('[data-drawing=calciatore]');await football.click();
 const canvas=p.locator('[data-drawing-canvas]');
 const sample=(x,y)=>canvas.evaluate((el,{x,y})=>[...el.getContext('2d').getImageData(el.width*x,el.height*y,1,1).data],{x,y});
 const tap=(x,y,kind='pen',x2=x,y2=y)=>canvas.evaluate((el,{x,y,kind,x2,y2})=>{
  const r=el.getBoundingClientRect();el.setPointerCapture=()=>{};
  const send=(name,a,b)=>el.dispatchEvent(new PointerEvent(name,{button:0,pointerId:1,pointerType:kind,buttons:name==='pointerup'?0:1,clientX:r.left+a*r.width,clientY:r.top+b*r.height,bubbles:true,cancelable:true}));
  send('pointerdown',x,y);send('pointermove',x2,y2);send('pointerup',x2,y2);
 },{x,y,kind,x2,y2});
 const btn=name=>p.getByRole('button',{name,exact:true});
 await btn('Riempimento').click();assert.equal(await btn('Riempimento').getAttribute('aria-pressed'),'true');
 await btn('Verde').click();await tap(.50,.68,'pen',.13,.11);
 // The calciatore shorts are one closed SVG shape. Both legs are coloured
 // from the first touch; surrounding shirt, background and drag destination aren't.
 assert.deepEqual(await sample(.45,.725),[42,168,78,255]);assert.deepEqual(await sample(.55,.725),[42,168,78,255]);assert.equal((await sample(.50,.60))[3],0);assert.equal((await sample(.13,.11))[3],0);
 await btn('Blu').click();await tap(.55,.725);assert.deepEqual(await sample(.45,.725),[36,75,197,255]);
 await p.getByRole('button',{name:'Annulla'}).click();assert.deepEqual(await sample(.45,.725),[42,168,78,255]);
 await btn('Gomma').click();await tap(.45,.725);assert.equal((await sample(.45,.725))[3],0);await p.getByRole('button',{name:'Annulla'}).click();assert.deepEqual(await sample(.45,.725),[42,168,78,255]);
 await p.getByRole('button',{name:'← Disegni'}).click();await football.click();await btn('Riempimento').click();assert.deepEqual(await sample(.45,.725),[42,168,78,255],'replays saved fill after reopening');
 await p.setViewportSize({width:1024,height:1366});assert.deepEqual(await sample(.55,.725),[42,168,78,255],'resize preserves the coloured region');
 await p.screenshot({path:'/tmp/academy-fill-calciatore.png',fullPage:true});
 await p.getByRole('button',{name:'Cambia bambino'}).click();await p.getByRole('button',{name:'JASON',exact:true}).click();
 await p.evaluate(()=>{window.originalRandom=Math.random;Math.random=()=>.99});await p.locator('[data-game=drawing]').click();await p.evaluate(()=>{Math.random=window.originalRandom;});
 await p.getByRole('button',{name:/I miei disegni/}).click();await p.locator('[data-drawing=oc-170154]').click();await btn('Riempimento').click();await btn('Rosso').click();
 // PNG line art: a finger fills the football player's shirt, not the shorts
 // or the exterior. This is a separate profile and source format.
 await tap(290/720,240/540,'touch');assert.deepEqual(await sample(315/720,260/540),[227,39,46,255]);
 assert.equal((await sample(350/720,330/540))[3],0);assert.equal((await sample(.1,.1))[3],0);
 await p.getByRole('button',{name:'Annulla'}).click();assert.equal((await sample(315/720,260/540))[3],0);
 // New, more mature football line art: the shorts are still one enclosed region.
 await p.getByRole('button',{name:'Cambia bambino'}).click();await p.getByRole('button',{name:'RYAN',exact:true}).click();
 await p.evaluate(()=>{localStorage.removeItem('piccola-accademia-v1-ryan-drawing-v1-last');window.originalRandom=Math.random;Math.random=()=>.15});
 await p.locator('[data-game=drawing]').click();await p.evaluate(()=>{Math.random=window.originalRandom;});
 await p.locator('[data-drawing=grandi-tiro-dinamico]').click();await btn('Riempimento').click();await btn('Verde').click();
 await tap(333/720,365/540);assert.deepEqual(await sample(405/720,367/540),[42,168,78,255]);assert.equal((await sample(350/720,319/540))[3],0);assert.equal((await sample(.1,.1))[3],0);assert.deepEqual(errs,[]);
 await p.screenshot({path:'/tmp/academy-fill-grandi-football.png',fullPage:true});
 console.log('PASS archived legacy strokes + Apple Pencil and touch fill; closed SVG shorts + PNG shirt, no leaks, drag ignored, recolour, undo, eraser, local replay, resize, sibling profiles.');
 await p.close();
}finally{await browser.close()}
