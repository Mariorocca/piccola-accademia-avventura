import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {DRAWINGS,nextDrawings} from '../src/drawing-bank.js';
import {familyKeys} from '../src/family-profiles.js';
let prev=[];for(let i=0;i<50;i++){const s=nextDrawings(prev);assert.equal(s.length,6);assert.equal(new Set(s.map(d=>d.id)).size,6);assert.ok(s.every(d=>!prev.includes(d.id)));assert.deepEqual(Object.values(s.reduce((a,d)=>(a[d.theme]=(a[d.theme]||0)+1,a),{})),[2,2,2]);prev=s.map(d=>d.id)}
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/tmp/chromium',args:['--no-sandbox']});
const base=process.env.TEST_URL||'http://127.0.0.1:4189/';
try{
  for(const [width,height] of [[1024,1366],[1366,1024],[390,844]]){
    const p=await browser.newPage({viewport:{width,height},hasTouch:true,isMobile:true});const errors=[];p.on('pageerror',e=>errors.push(e.message));await p.goto(base);await p.getByRole('button',{name:'RYAN',exact:true}).click();assert.equal(await p.getByRole('button',{name:'Gemelli',exact:true}).count(),0);
    const open=()=>p.locator('[data-game=drawing]').click();await open();assert.equal(await p.locator('[data-drawing]').count(),6);await p.getByRole('button',{name:'Ascolta come si disegna',exact:true}).click();await p.waitForFunction(()=>[...document.querySelectorAll('audio')].some(a=>a.currentTime>0));const first=await p.locator('[data-drawing]').evaluateAll(a=>a.map(e=>e.dataset.drawing));await p.getByRole('button',{name:'← Isole'}).click();await open();const second=await p.locator('[data-drawing]').evaluateAll(a=>a.map(e=>e.dataset.drawing));assert.ok(second.every(d=>!first.includes(d)));
    await p.locator('[data-drawing]').first().click();let canvas=p.locator('[data-drawing-canvas]');await p.getByRole('button',{name:'Rosso',exact:true}).click();
    const draw=async(type,x,y,x2,y2)=>canvas.evaluate((el,{type,x,y,x2,y2})=>{const r=el.getBoundingClientRect();const send=(name,a,b)=>el.dispatchEvent(new PointerEvent(name,{pointerId:1,pointerType:type,button:0,buttons:name==='pointerup'?0:1,clientX:r.left+a*r.width,clientY:r.top+b*r.height,bubbles:true,cancelable:true}));el.setPointerCapture=()=>{};send('pointerdown',x,y);send('pointermove',x2,y2);send('pointerup',x2,y2);},{type,x,y,x2,y2});
    const pixel=(x,y)=>canvas.evaluate((el,{x,y})=>[...el.getContext('2d').getImageData(el.width*x,el.height*y,1,1).data],{x,y});
    await draw('pen',.25,.5,.75,.5);assert.deepEqual((await pixel(.5,.5)).slice(0,3),[227,39,46]);
    await p.getByRole('button',{name:'Gomma',exact:true}).click();await draw('pen',.5,.4,.5,.6);assert.equal((await pixel(.5,.5))[3],0);await p.getByRole('button',{name:'Annulla'}).click();assert.equal((await pixel(.5,.5))[3],255);
    await p.getByRole('button',{name:'Matita',exact:true}).click();await p.getByRole('button',{name:'Blu',exact:true}).click();await draw('pen',.2,.3,.8,.3);assert.deepEqual((await pixel(.5,.3)).slice(0,3),[36,75,197]);assert.equal((await pixel(.5,.32))[3],0);await draw('touch',.2,.2,.8,.2);assert.equal((await pixel(.5,.2))[3],0);
    assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),false);const dl=p.waitForEvent('download');await p.getByRole('button',{name:'Salva disegno'}).click();assert.match((await dl).suggestedFilename(),/disegno-.*\.png$/);if(width===1024)await p.screenshot({path:'/tmp/academy-drawing-ipad.png',fullPage:true});
    await p.getByRole('button',{name:'✓ Finito!'}).click();if(await p.locator('.junior-celebration-dialog[open]').count())await p.locator('.junior-celebration-dismiss').click();await p.getByRole('button',{name:'🏠 Altri giochi'}).click();const data=await p.evaluate(k=>JSON.parse(localStorage.getItem(k)),familyKeys('ryan').progress);assert.equal(data.rounds.drawing,1);
    await p.getByRole('button',{name:'Cambia bambino'}).click();await p.getByRole('button',{name:'JASON',exact:true}).click();assert.equal(await p.evaluate(k=>JSON.parse(localStorage.getItem(k)).attempts.length,familyKeys('jason').progress),0);await open();assert.equal(await p.locator('[data-drawing]').count(),6);assert.deepEqual(errors,[]);await p.close();
  }
  console.log('PASS rotating six sheets with no repeats, all three themes; pen, fine/thick strokes, eraser, undo, palm rejection, separate profiles, iPad portrait/landscape and phone.');
}finally{await browser.close()}
