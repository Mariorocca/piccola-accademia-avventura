import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {createServer} from 'node:http';
import {randomBytes,createHash} from 'node:crypto';
import {readFile} from 'node:fs/promises';
import {resolve,extname} from 'node:path';
import {createNonniHandler} from '../lib/nonni-core.js';
import {renderPortal} from '../lib/nonni-portal.js';
const token=()=>randomBytes(32).toString('base64url'),parent=token(),family=token(),digest=createHash('sha256').update(parent).digest('hex');
const map=await readFile(new URL('../public/archipelago-ryan.webp',import.meta.url));
const fixture=Buffer.from('/9j/4AAQSkZJRgABAQEASABIAAD/2wBDAP//////////////////////////////////////////////////////////////////////////////////////2wBDAf//////////////////////////////////////////////////////////////////////////////////////wAARCAAQABADASIAAhEBAxEB/8QAFwAAAwEAAAAAAAAAAAAAAAAAAAECA//EABYQAQEBAAAAAAAAAAAAAAAAAAABEf/EABYBAQEBAAAAAAAAAAAAAAAAAAABAv/EABQRAQAAAAAAAAAAAAAAAAAAAAD/2gAMAwEAAhEDEQA/AH9zAFf/2Q==','base64');
const records=new Map();let version=0,origin;
const store={async get(k){return records.get(k)||null},async put(k,bytes,{etag}){if((records.get(k)?.etag||null)!==etag)throw Error('conflict');records.set(k,{bytes:Buffer.from(bytes),etag:String(++version)})},async del(k){records.delete(k)},conflict:e=>e.message==='conflict'};
let handler;
const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.webp':'image/webp','.png':'image/png','.mp3':'audio/mpeg'};
const root=resolve('dist');
const server=createServer(async(req,res)=>{try{
 const parsed=new URL(req.url,'http://localhost'),path=parsed.pathname;
 if(path==='/'&&parsed.searchParams.has('fixture-access')){res.writeHead(303,{'set-cookie':'__Host-academy-access='+family+'; Path=/; Secure; HttpOnly; SameSite=Lax',location:'/'});res.end();return;}
 if(path!=='/api/nonni'){
  const relative=path==='/'?'index.html':path.slice(1),file=resolve(root,relative);
  if(!file.startsWith(root+'/')){res.writeHead(404);res.end();return;}
  try{const bytes=await readFile(file);res.writeHead(200,{'content-type':mime[extname(file)]||'application/octet-stream'});res.end(bytes);}catch{res.writeHead(404);res.end();}return;
 }
 const chunks=[];for await(const c of req)chunks.push(c);const r=await handler(new Request(origin+req.url,{method:req.method,headers:req.headers,...(req.method==='GET'||req.method==='HEAD'?{}:{body:Buffer.concat(chunks)})}));
 const headers=Object.fromEntries(r.headers);if(r.headers.getSetCookie().length)headers['set-cookie']=r.headers.getSetCookie();res.writeHead(r.status,headers);res.end(Buffer.from(await r.arrayBuffer()));
 }catch{res.writeHead(500);res.end();}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));origin='http://127.0.0.1:'+server.address().port;
handler=createNonniHandler({store,parentDigest:digest,familyAuth:async k=>k===family,origin,render:renderPortal,mapFor:async()=>map,cleanPhoto:async()=>fixture});
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/usr/bin/chromium',headless:true,args:['--no-sandbox']});
try{
 const parentPage=await browser.newPage({viewport:{width:900,height:1000}});let errors=0;parentPage.on('pageerror',()=>errors++);
 await parentPage.addInitScript(()=>{if(!localStorage.getItem('piccola-accademia-v1'))localStorage.setItem('piccola-accademia-v1',JSON.stringify({parentPin:'8675',tutorialSeen:true}));});
 await parentPage.goto(origin+'/?fixture-access');
 await parentPage.getByRole('button',{name:'🔒 Area genitori'}).click();
 await parentPage.getByLabel('PIN genitori').fill('0000');await parentPage.getByRole('button',{name:'Entra',exact:true}).click();await parentPage.getByText('PIN non corretto.').waitFor();
 await parentPage.getByLabel('PIN genitori').fill('8675');await parentPage.getByRole('button',{name:'Entra',exact:true}).click();
 await parentPage.getByRole('button',{name:'Apri Gestione famiglia e amici'}).click();await parentPage.getByLabel('Link di attivazione genitori').fill(origin+'/api/nonni?view=login&role=parent#key='+parent);
 await parentPage.getByRole('button',{name:'Attiva Gestione famiglia e amici'}).click();
 const portal=parentPage.frameLocator('iframe[title="Gestione famiglia e amici riservata"]');
 await portal.getByRole('heading',{name:'👪 Gestione famiglia e amici'}).waitFor();
 await portal.getByRole('button',{name:'Carica dati di esempio'}).click();
 await portal.getByLabel('Mostra i progressi a famiglia e amici autorizzati').check();await portal.getByRole('button',{name:'Salva impostazioni'}).click();
 await portal.getByRole('button',{name:'Crea link famiglia e amici'}).click();const invite=await portal.locator('.urlbox').innerText();assert.ok(invite.includes('#key='));
 // Returning to family selector closes the SERVER session, not just the iframe.
 {const locked=parentPage.waitForResponse(r=>r.url().includes('parent-lock')&&r.status()===200);await parentPage.getByRole('button',{name:'Chiudi Gestione famiglia e amici'}).click();await locked;}
 assert.equal((await parentPage.request.get(origin+'/api/nonni?action=state&audience=parent')).status(),404);
 await parentPage.getByRole('button',{name:'← Torna ai bambini'}).click();
 await parentPage.getByRole('button',{name:'RYAN',exact:true}).click();await parentPage.getByRole('button',{name:'Genitori',exact:true}).click();
 await parentPage.getByLabel('PIN genitori').fill('8675');await parentPage.getByRole('button',{name:'Entra',exact:true}).click();await parentPage.getByRole('button',{name:'Apri Gestione famiglia e amici'}).click();
 await portal.getByRole('heading',{name:'👪 Gestione famiglia e amici'}).waitFor();
 const grand=await browser.newPage({viewport:{width:390,height:844}});grand.on('pageerror',()=>errors++);await grand.goto(invite);
 await grand.getByRole('heading',{name:'👪 Famiglia e amici'}).waitFor();await grand.getByText('DATI DI ESEMPIO · TEST').waitFor();assert.equal(await grand.locator('img[data-family-cover],img[src*="family-cover"]').count(),0);
 await grand.getByRole('button',{name:'🌿 Ryan'}).click();assert.match(await grand.locator('.world-title').innerText(),/Taz/);assert.equal(await grand.getByRole('button',{name:'Revoca accesso famiglia e amici'}).count(),0);assert.equal(await grand.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),false);
 // Upload a harmless synthetic picture with the actual browser decoder.
 await grand.locator('input[type=file]').setInputFiles({name:'sample.webp',mimeType:'image/webp',buffer:map});
 await grand.getByLabel('Un piccolo messaggio (facoltativo)').fill('Prova album');await grand.getByRole('button',{name:'Carica foto'}).click();await grand.getByText('Foto caricata, in attesa di approvazione.').waitFor();
 {const locked=parentPage.waitForResponse(r=>r.url().includes('parent-lock')&&r.status()===200);await parentPage.getByRole('button',{name:'Chiudi Gestione famiglia e amici'}).click();await locked;}await parentPage.getByRole('button',{name:'Apri Gestione famiglia e amici'}).click();await portal.getByText('Prova album').waitFor();await portal.getByRole('button',{name:'Approva'}).click();await portal.getByText('Foto approvata.').waitFor();
 const fam=await browser.newContext();const r=await fam.request.get(origin+'/api/nonni?action=state&audience=family',{headers:{cookie:'__Host-academy-access='+family}});assert.equal(r.status(),200);const gallery=(await r.json()).gallery;assert.equal(gallery.length,1);assert.equal(gallery[0].caption,'Prova album');
 parentPage.on('dialog',d=>d.accept());await portal.getByRole('button',{name:'Revoca accesso famiglia e amici'}).click();await portal.getByText('Accesso revocato.').waitFor();const denied=await grand.request.get(origin+'/api/nonni?action=state&audience=nonni');assert.equal(denied.status(),404);
 // Test narrow layout and automatic PIN synchronization after a change from Ethan.
 {const locked=parentPage.waitForResponse(r=>r.url().includes('parent-lock')&&r.status()===200);await parentPage.getByRole('button',{name:'Cambia bambino'}).click();await locked;}
 await parentPage.setViewportSize({width:390,height:844});await parentPage.getByRole('button',{name:'JASON',exact:true}).click();
 await parentPage.getByRole('button',{name:'Genitori',exact:true}).click();await parentPage.getByLabel('PIN genitori').fill('8675');await parentPage.getByRole('button',{name:'Entra',exact:true}).click();
 await parentPage.getByRole('button',{name:'Apri Gestione famiglia e amici'}).click();await portal.getByRole('heading',{name:'👪 Gestione famiglia e amici'}).waitFor();assert.equal(await parentPage.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),false);
 {const locked=parentPage.waitForResponse(r=>r.url().includes('parent-lock')&&r.status()===200);await parentPage.getByRole('button',{name:'Cambia bambino'}).click();await locked;}
 await parentPage.getByRole('button',{name:'ETHAN',exact:true}).click();await parentPage.getByRole('button',{name:'🔒 Genitori',exact:true}).click();await parentPage.getByLabel('PIN genitori').fill('8675');await parentPage.getByRole('button',{name:'Entra',exact:true}).click();await parentPage.getByRole('button',{name:'Apri Gestione famiglia e amici'}).click();await portal.getByRole('heading',{name:'👪 Gestione famiglia e amici'}).waitFor();
 await parentPage.getByText('Impostazioni e backup',{exact:true}).click();await parentPage.getByLabel('Nuovo PIN').fill('4321');await parentPage.getByLabel('Conferma PIN').fill('4321');await parentPage.getByRole('button',{name:'Salva PIN'}).click();await parentPage.getByText('PIN aggiornato.',{exact:true}).waitFor();
 assert.equal((await parentPage.request.get(origin+'/api/nonni?action=state&audience=parent')).status(),404);
 await parentPage.getByRole('button',{name:'Apri Gestione famiglia e amici'}).click();await portal.getByRole('heading',{name:'👪 Gestione famiglia e amici'}).waitFor();
 assert.equal(await parentPage.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),false);assert.equal(errors,0);
 console.log('PASS: integrated PIN/modal, one-time enrollment, all three parent views, lock, PIN change, responsive read-only child tabs, browser upload, approval, shared album, revocation.');
}finally{await browser.close();server.close()}
