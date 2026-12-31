import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {createServer} from 'node:http';
import {randomBytes,createHash} from 'node:crypto';
import {readFile} from 'node:fs/promises';
import {createNonniHandler} from '../lib/nonni-core.js';
import {renderPortal} from '../lib/nonni-portal.js';
const token=()=>randomBytes(32).toString('base64url'),parent=token(),family=token(),digest=createHash('sha256').update(parent).digest('hex');
const map=await readFile(new URL('../public/archipelago-ryan.webp',import.meta.url));
const fixture=Buffer.from('/9j/4AAQSkZJRgABAQEASABIAAD/2wBDAP//////////////////////////////////////////////////////////////////////////////////////2wBDAf//////////////////////////////////////////////////////////////////////////////////////wAARCAAQABADASIAAhEBAxEB/8QAFwAAAwEAAAAAAAAAAAAAAAAAAAECA//EABYQAQEBAAAAAAAAAAAAAAAAAAABEf/EABYBAQEBAAAAAAAAAAAAAAAAAAABAv/EABQRAQAAAAAAAAAAAAAAAAAAAAD/2gAMAwEAAhEDEQA/AH9zAFf/2Q==','base64');
const records=new Map();let version=0,origin;
const store={async get(k){return records.get(k)||null},async put(k,bytes,{etag}){if((records.get(k)?.etag||null)!==etag)throw Error('conflict');records.set(k,{bytes:Buffer.from(bytes),etag:String(++version)})},async del(k){records.delete(k)},conflict:e=>e.message==='conflict'};
let handler;
const server=createServer(async(req,res)=>{try{const chunks=[];for await(const c of req)chunks.push(c);const r=await handler(new Request(origin+req.url,{method:req.method,headers:req.headers,...(req.method==='GET'||req.method==='HEAD'?{}:{body:Buffer.concat(chunks)})}));res.writeHead(r.status,Object.fromEntries(r.headers));res.end(Buffer.from(await r.arrayBuffer()));}catch{res.writeHead(500);res.end();}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));origin='http://127.0.0.1:'+server.address().port;
handler=createNonniHandler({store,parentDigest:digest,familyAuth:async k=>k===family,origin,render:renderPortal,mapFor:async()=>map,cleanPhoto:async()=>fixture});
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/usr/bin/chromium',headless:true,args:['--no-sandbox']});
try{
 const parentPage=await browser.newPage({viewport:{width:900,height:1000}});let errors=0;parentPage.on('pageerror',()=>errors++);
 await parentPage.goto(origin+'/api/nonni?view=login&role=parent#key='+parent);
 await parentPage.getByRole('heading',{name:'👨‍👩‍👦‍👦 Area genitori'}).waitFor();
 await parentPage.getByRole('button',{name:'Carica dati di esempio'}).click();
 await parentPage.getByLabel('Mostra i progressi ai nonni').check();await parentPage.getByRole('button',{name:'Salva impostazioni'}).click();
 await parentPage.getByRole('button',{name:'Crea link Nonni'}).click();const invite=await parentPage.locator('.urlbox').innerText();assert.ok(invite.includes('#key='));
 const grand=await browser.newPage({viewport:{width:390,height:844}});grand.on('pageerror',()=>errors++);await grand.goto(invite);
 await grand.getByRole('heading',{name:'👵👴 L’isola dei Nonni'}).waitFor();await grand.getByText('DATI DI ESEMPIO · TEST').waitFor();
 await grand.getByRole('button',{name:'🌿 Ryan'}).click();assert.match(await grand.locator('.world-title').innerText(),/Taz/);assert.equal(await grand.getByRole('button',{name:'Revoca accesso Nonni'}).count(),0);assert.equal(await grand.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),false);
 // Upload a harmless synthetic picture with the actual browser decoder.
 await grand.locator('input[type=file]').setInputFiles({name:'sample.webp',mimeType:'image/webp',buffer:map});
 await grand.getByLabel('Un piccolo messaggio (facoltativo)').fill('Prova album');await grand.getByRole('button',{name:'Carica foto'}).click();await grand.getByText('Foto caricata, in attesa di approvazione.').waitFor();
 await parentPage.reload();await parentPage.getByText('Prova album').waitFor();await parentPage.getByRole('button',{name:'Approva'}).click();await parentPage.getByText('Foto approvata.').waitFor();
 const fam=await browser.newContext();const r=await fam.request.get(origin+'/api/nonni?action=state&audience=family',{headers:{cookie:'__Host-academy-access='+family}});assert.equal(r.status(),200);const gallery=(await r.json()).gallery;assert.equal(gallery.length,1);assert.equal(gallery[0].caption,'Prova album');
 parentPage.on('dialog',d=>d.accept());await parentPage.getByRole('button',{name:'Revoca accesso Nonni'}).click();await parentPage.getByText('Accesso revocato.').waitFor();const denied=await grand.request.get(origin+'/api/nonni?action=state&audience=nonni');assert.equal(denied.status(),404);assert.equal(errors,0);
 console.log('PASS: parent and spectator links, responsive read-only child tabs, browser upload, approval, shared album, revocation.');
}finally{await browser.close();server.close()}
