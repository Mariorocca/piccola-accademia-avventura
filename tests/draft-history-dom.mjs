import assert from 'node:assert/strict';
import {rm} from 'node:fs/promises';
import {build} from 'esbuild';
import {Window} from 'happy-dom';
const window=new Window({url:'http://localhost:4175/',width:1024,height:1366});
window.document.body.innerHTML='<div id="root"></div>';
for(const [key,value] of Object.entries({window,document:window.document,localStorage:window.localStorage,HTMLElement:window.HTMLElement,Node:window.Node,navigator:window.navigator,location:window.location})) Object.defineProperty(globalThis,key,{value,configurable:true,writable:true});
localStorage.setItem('piccola-accademia-v1',JSON.stringify({parentPin:'8675'}));
const oldFetch=globalThis.fetch;
globalThis.fetch=async ()=>{throw Error('No photo needed in synthetic test')};
const {act}=await import('react');
globalThis.IS_REACT_ACT_ENVIRONMENT=true;
await build({entryPoints:['src/main.jsx'],bundle:true,format:'esm',platform:'browser',packages:'external',outfile:'tests/.draft-app.mjs',loader:{'.css':'empty'}});
try {
await act(async()=>{await import('./.draft-app.mjs')});
const d=window.document;
const state=()=>JSON.parse(localStorage.getItem('piccola-accademia-v1'));
const view=(s)=>d.querySelector(s);
const buttons=(s)=>[...d.querySelectorAll('button')].filter(e=>e.textContent.trim()===s);
const click=async(e)=>{assert.ok(e,'missing control');await act(async()=>{e.click()})};
const byText=async(s)=>click(buttons(s)[0]);
await click(view('button[aria-label="Castello dei Numeri"]'));
for(let i=0;i<10;i++){
 const q=state().drafts.matematica.questions[i];
 await click(d.querySelectorAll('.answer')[q.ok]);
 await byText(i===9?'Termina missione ✨':'Avanti →');
}
assert.equal(state().rounds.matematica,1);
assert.equal(state().completed.matematica.stars,1);
await byText('Nuova missione →');
for(let i=0;i<3;i++){
 await click(d.querySelectorAll('.answer')[i]);
 if(i<2)await byText('Avanti →');
}
await click(view('.hint-link'));
const before=state().drafts.matematica;
assert.equal(Object.keys(before.answers).length,3);
assert.equal(before.hints[2],1);
assert.equal(before.index,2);
await byText('← Torna all’isola (salva automaticamente)');
await byText('🔒 Genitori');
// Purely synthetic local PIN.
await act(async()=>{
 const pin=view('input[aria-label="PIN genitori"]');
 Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype,'value').set.call(pin,'8675');
 pin.dispatchEvent(new window.Event('input',{bubbles:true}));
 pin.dispatchEvent(new window.Event('change',{bubbles:true}));
});
await byText('Entra');
await byText('Vedi soluzioni');
assert.equal(d.querySelectorAll('.solution-card').length,10);
const newMission=[...d.querySelectorAll('button')].find(e=>e.textContent.includes('Nuova missione'));
if(newMission){
 await click(newMission);
 assert.deepEqual(state().drafts.matematica,before,'Historical review must not erase unfinished progress');
 throw Error('Historical review must return to diary');
}
await byText('← Torna al diario');
assert.match(d.body.textContent,/Diario dell’esploratore/);
assert.deepEqual(state().drafts.matematica,before);
await byText('Vedi soluzioni');
await byText('Torna al diario');
assert.match(d.body.textContent,/Diario dell’esploratore/);
assert.deepEqual(state().drafts.matematica,before);
await byText('← Torna all’isola');
await click(view('button[aria-label="Castello dei Numeri"]'));
assert.deepEqual(state().drafts.matematica,before);
assert.match(view('.quiz-progress').textContent,/Domanda 3 di 10.*3 risposte salvate/);
assert.match(view('.hint-link').textContent,/1 disponibili/);
for(let i=2;i<10;i++){
 const q=state().drafts.matematica.questions[i];
 await click(d.querySelectorAll('.answer')[q.ok]);
 await byText(i===9?'Termina missione ✨':'Avanti →');
}
assert.equal(state().rounds.matematica,2);
assert.equal(state().drafts.matematica,undefined);
await byText('📖 Soluzioni');
await byText('Nuova missione ✨');
assert.equal(state().drafts.matematica.index,0);
assert.equal(Object.keys(state().drafts.matematica.answers).length,0);
assert.equal(state().drafts.matematica.questions.some(q=>before.questions.some(p=>p.q===q.q)),false);
console.log('PASS: history review returns to diary; existing 3 answers, one hint and question 3 survive; proper next sheet after completion.');
} finally {
 globalThis.fetch=oldFetch;
 await window.happyDOM.close();
 await rm('tests/.draft-app.mjs',{force:true});
}
