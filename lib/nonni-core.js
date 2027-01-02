import {createHash,createHmac,randomBytes,randomUUID,timingSafeEqual} from 'node:crypto';
export const TEST_HOST='piccola-accademia-avventura-git-jarvis-acade-48eed8-gend-lamone.vercel.app';
export const IDS=['ethan','ryan','jason'];
export const SUBJECTS={ethan:['matematica','italiano','logica','geometria','geografia','scienze','inglese'],ryan:['colors','shapes','numbers','pairs','patterns','memory','stories','drawing'],jason:['colors','shapes','numbers','pairs','patterns','memory','stories','drawing']};
const STATE='nonni-test/state-v1.json',MEDIA='nonni-test/photos/';
const COOKIE={parent:'__Host-academy-parent',device:'__Host-academy-parent-device',session:'__Host-academy-parent-session',nonni:'__Host-academy-nonni',family:'__Host-academy-access'};
const NAME=/^[A-Za-z0-9_-]{43}$/;
const PHOTO=/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const hash=t=>createHash('sha256').update(t).digest('hex');
const matches=(t,d)=>typeof t==='string'&&NAME.test(t)&&typeof d==='string'&&/^[0-9a-f]{64}$/.test(d)&&timingSafeEqual(Buffer.from(hash(t),'hex'),Buffer.from(d,'hex'));
const baseHeaders={'cache-control':'private, no-store','referrer-policy':'no-referrer','x-content-type-options':'nosniff','x-robots-tag':'noindex, nofollow','cross-origin-resource-policy':'same-origin'};
const json=(payload,status=200,headers={})=>{
 const result=new Headers(baseHeaders),provided=new Headers(headers);
 for(const [key,value] of provided)if(key!=='set-cookie')result.set(key,value);
 for(const v of provided.getSetCookie())result.append('set-cookie',v);
 return Response.json(payload,{status,headers:result});
};
const deny=()=>json({error:'Accesso riservato.'},404);
const fail=(msg,status=400)=>json({error:msg},status);
const cookie=(role,value,age=2592000)=>COOKIE[role]+'='+value+'; Path=/; Max-Age='+age+'; Secure; HttpOnly; SameSite=Strict';
const cookies=req=>Object.fromEntries((req.headers.get('cookie')||'').split(';').map(x=>x.trim().split(/=(.*)/s).slice(0,2)).filter(x=>x.length===2));
const blank=()=>({version:1,inviteDigest:null,expires:0,sharing:false,moderate:true,gallery:[],progress:{},parentDevices:{}});
const PIN=/^[0-9]{4,8}$/;
const DEVICE_AGE=90*24*60*60;
const SESSION_AGE=20*60;
const RATE_WINDOW=15*60*1000;
const mac=(key,msg)=>createHmac('sha256',key).update(msg).digest('hex');
const equal=(a,b)=>typeof a==='string'&&typeof b==='string'&&/^[0-9a-f]{64}$/.test(a)&&/^[0-9a-f]{64}$/.test(b)&&timingSafeEqual(Buffer.from(a,'hex'),Buffer.from(b,'hex'));
const pinProof=(device,pin)=>mac(device,'parent-pin-v1:'+pin);
function parentCookies(device,record,now,includeDevice=false){
 const headers=new Headers(),expiry=Math.floor(now/1000)+SESSION_AGE;
 if(includeDevice){headers.append('set-cookie',cookie('device',device,DEVICE_AGE));headers.append('set-cookie',cookie('parent','',0));}
 headers.append('set-cookie',cookie('session',expiry+'.'+mac(device,'parent-session-v1:'+record.sessionNonce+':'+expiry),SESSION_AGE));
 return headers;
}
function clearedSession(){return {'set-cookie':cookie('session','',0)};}

const stateView=(s,role)=>({sharing:s.sharing,moderate:role==='parent'?s.moderate:undefined,inviteActive:role==='parent'?Boolean(s.inviteDigest&&s.expires>Date.now()):undefined,expires:role==='parent'?s.expires:undefined,progress:role!=='family'&&s.sharing?s.progress:role==='parent'?s.progress:{},gallery:s.gallery.filter(p=>role!=='family'||p.approved).map(({id,caption,createdAt,approved})=>({id,caption,createdAt,approved}))});
const integer=v=>Number.isSafeInteger(v)&&v>=0&&v<=100000?v:null;
export function cleanSnapshot(value){
 if(!value||!IDS.includes(value.id)||!value.categories||typeof value.categories!=='object')return null;
 const id=value.id,attempts=integer(value.attempts),stars=integer(value.stars),points=integer(value.points),categories={};
 if(attempts===null||stars===null||points===null)return null;
 for(const s of SUBJECTS[id]){const n=integer(value.categories[s]??(s==='drawing'&&id!=='ethan'?0:undefined));if(n===null)return null;categories[s]=n;}
 if(Object.values(categories).reduce((a,b)=>a+b,0)!==attempts)return null;
 return {id,attempts,stars,points,categories};
}
export function syntheticProgress(){
 return Object.fromEntries(IDS.map((id,i)=>{const categories=Object.fromEntries(SUBJECTS[id].map((s,j)=>[s,j<3?i+1:0]));return [id,{id,attempts:3*(i+1),stars:3*(i+1),points:id==='ethan'?24:0,categories,source:'demo',updatedAt:new Date().toISOString()}]}));
}
export function createNonniHandler({store,parentDigest,familyAuth,origin,render,cleanPhoto,mapFor=async()=>null,enabled=()=>true,now=()=>Date.now()}){
 async function read(consistent=false){
  const found=await store.get(STATE,{consistent});if(!found)return {data:blank(),etag:null};
  const data=JSON.parse(Buffer.from(found.bytes).toString('utf8'));if(data.version!==1||!Array.isArray(data.gallery)||!data.progress)throw Error('Invalid state');
  data.parentDevices ||= {};return {data,etag:found.etag};
 }
 function deviceFor(req,s){
  const token=cookies(req)[COOKIE.device];
  if(!NAME.test(token||''))return null;
  const id=hash(token),record=s.parentDevices?.[id];
  return record&&record.expires>now()?{token,id,record}:null;
 }
 async function authorized(req,role,s){
  const c=cookies(req);
  if(role==='parent'){
   if(!await familyAuth(c[COOKIE.family]))return false;
   const device=deviceFor(req,s),[expiry,proof,...extra]=String(c[COOKIE.session]||'').split('.');
   return !!device&&!extra.length&&/^\d{1,12}$/.test(expiry||'')&&Number(expiry)>Math.floor(now()/1000)&&Number(expiry)<=Math.floor(now()/1000)+SESSION_AGE&&equal(proof,mac(device.token,'parent-session-v1:'+device.record.sessionNonce+':'+expiry));
  }
  if(role==='nonni')return s.expires>now()&&matches(c[COOKIE.nonni],s.inviteDigest);
  if(role==='family')return await familyAuth(c[COOKIE.family]);
  return false;
 }
 async function mutate(req,role,fn,authorize=async data=>authorized(req,role,data)){
  for(let i=0;i<4;i++){
   let record;try{record=await read(true);}catch(e){if(!store.conflict(e))throw e;await new Promise(resolve=>setTimeout(resolve,150*(i+1)));continue;}
   const {data,etag}=record;
   if(!(await authorize(data)))return {response:deny()};
   const next=structuredClone(data),result=await fn(next,data);
   if(result instanceof Response)return {response:result};
   try{await store.put(STATE,Buffer.from(JSON.stringify(next)),{etag,contentType:'application/json'});return {result,data:next};}
   catch(e){if(!store.conflict(e))throw e;await new Promise(resolve=>setTimeout(resolve,150*(i+1)));}
  }
  return {response:fail('Aggiornamento simultaneo. Riprova.',409)};
 }
 async function body(req,max=4096){
  const type=req.headers.get('content-type')||'';
  if(!type.startsWith('application/json'))throw Error('bad body');
  if(Number(req.headers.get('content-length')||0)>max)throw Error('too large');
  const bytes=await req.arrayBuffer();if(bytes.byteLength>max)throw Error('too large');
  return JSON.parse(Buffer.from(bytes).toString('utf8'));
 }
 return async function handler(req){
  try{
   const u=new URL(req.url);
   if(!enabled()||u.origin!==origin)return deny();
   const action=u.searchParams.get('action'),view=u.searchParams.get('view'),role=u.searchParams.get('audience')||'';
   const method=req.method.toUpperCase();
   if(method==='GET'&&view==='login'&&['parent','nonni'].includes(u.searchParams.get('role')))return render('login',u.searchParams.get('role'));
   if(method==='POST'&&req.headers.get('origin')!==origin)return deny();
   if(method==='POST'&&['parent-pair','parent-unlock','parent-change-pin','parent-lock'].includes(action)){
    const c=cookies(req);
    if(!await familyAuth(c[COOKIE.family]))return deny();
    let v;try{v=await body(req)}catch{return fail('Dati non validi.')}
    if(action==='parent-pair'){
     // Enrollment requires the separate high-entropy parent capability. A family
     // link, locally stored PIN or grandparent invite alone can never pair.
     if(!PIN.test(v.pin||'')||!matches(v.key||c[COOKIE.parent],parentDigest))return fail('Link di attivazione non valido.',403);
     const token=randomBytes(32).toString('base64url'),id=hash(token);
     const record={pinProof:pinProof(token,v.pin),expires:now()+DEVICE_AGE*1000,failures:0,blockedUntil:0,sessionNonce:randomBytes(16).toString('hex')};
     const r=await mutate(req,'parent',next=>{
      for(const [k,d] of Object.entries(next.parentDevices))if(d.expires<=now()||k===deviceFor(req,next)?.id)delete next.parentDevices[k];
      if(Object.keys(next.parentDevices).length>=20)return fail('Troppi dispositivi autorizzati.',409);
      next.parentDevices[id]=record;
     },async()=>true);
     return r.response||json({ok:true},200,parentCookies(token,record,now(),true));
    }
    const {data:s}=await read(),device=deviceFor(req,s);
    if(!device){
     if(action==='parent-unlock'&&matches(c[COOKIE.parent],parentDigest))return json({ok:false,code:'legacy_pair'},409);
     return json({ok:false,code:'setup_required',error:'Attiva questo dispositivo con il link riservato ai genitori.'},409);
    }
    if(action==='parent-lock'){
     // Close authorization on the server too, rather than hiding the panel only.
     const r=await mutate(req,'parent',next=>{next.parentDevices[device.id].sessionNonce=randomBytes(16).toString('hex');},async s=>!!deviceFor(req,s));
     if(r.response){r.response.headers.set('set-cookie',cookie('session','',0));return r.response;}return json({ok:true},200,clearedSession());
    }
    if(!PIN.test(v.pin||'')||(action==='parent-change-pin'&&!PIN.test(v.newPin||'')))return fail('PIN non valido.');
    const r=await mutate(req,'parent',next=>{
     const d=next.parentDevices[device.id],t=now();
     if(d.blockedUntil>t)return fail('Troppi tentativi. Riprova tra 15 minuti.',429);
     if(d.blockedUntil){d.blockedUntil=0;d.failures=0;}
     if(!equal(d.pinProof,pinProof(device.token,v.pin))){
      d.failures=(d.failures||0)+1;
      if(d.failures>=5)d.blockedUntil=t+RATE_WINDOW;
      d.sessionNonce=randomBytes(16).toString('hex');
      return {wrong:true,blocked:d.blockedUntil>t};
     }
     d.failures=0;d.blockedUntil=0;d.sessionNonce=randomBytes(16).toString('hex');
     if(action==='parent-change-pin')d.pinProof=pinProof(device.token,v.newPin);
     return {record:d};
    },async s=>!!deviceFor(req,s));
    if(r.response)return r.response;
    if(r.result.wrong)return json({error:r.result.blocked?'Troppi tentativi. Riprova tra 15 minuti.':'PIN non corretto.'},r.result.blocked?429:403,clearedSession());
    return action==='parent-change-pin'?json({ok:true},200,clearedSession()):json({ok:true},200,parentCookies(device.token,r.result.record,now()));
   }
   if(method==='POST'&&action==='login'){
    let v;try{v=await body(req)}catch{return fail('Link non valido.')}
    if(v.role!=='nonni'||!NAME.test(v.key||''))return deny();
    const {data:s}=await read();
    if(!(s.expires>now()&&matches(v.key,s.inviteDigest)))return deny();
    return json({ok:true,role:v.role},200,{'set-cookie':cookie(v.role,v.key)});
   }
   const requestedRole=method==='GET'&&['parent','nonni'].includes(view)?view:role;
   const c=cookies(req);
   if(requestedRole==='parent'&&!NAME.test(c[COOKIE.device]||''))return deny();
   if(requestedRole==='family'&&!await familyAuth(c[COOKIE.family]))return deny();
   if(requestedRole==='nonni'&&!NAME.test(c[COOKIE.nonni]||''))return deny();
   if(!['parent','family','nonni'].includes(requestedRole))return deny();
   const {data:s}=await read();
   if(method==='GET'&&['parent','nonni'].includes(view)){
    if(!await authorized(req,view,s))return deny();
    return render(view,'',view==='parent'&&u.searchParams.get('embedded')==='1');
   }
   if(!['parent','nonni','family'].includes(role)||!await authorized(req,role,s))return deny();
   if(method==='GET'&&action==='state')return json(stateView(s,role));
   if(method==='GET'&&action==='map'&&role!=='family'){const id=u.searchParams.get('id');if(!IDS.includes(id))return deny();const f=await mapFor(id);if(!f)return deny();return new Response(f,{headers:{...baseHeaders,'content-type':'image/webp'}});}
   if(method==='GET'&&action==='photo'){
    const id=u.searchParams.get('id');if(!PHOTO.test(id||''))return deny();
    const p=s.gallery.find(x=>x.id===id);if(!p||(role==='family'&&!p.approved))return deny();
    const f=await store.get(MEDIA+id+'.jpg');if(!f)return deny();
    return new Response(f.bytes,{headers:{...baseHeaders,'content-type':'image/jpeg','content-disposition':'inline'}});
   }
   if(method!=='POST')return deny();
   if(action==='logout'&&role==='parent'){const device=deviceFor(req,s);const r=await mutate(req,role,next=>{next.parentDevices[device.id].sessionNonce=randomBytes(16).toString('hex');});return r.response||json({ok:true},200,clearedSession());}
   if(action==='logout'&&role==='nonni')return json({ok:true},200,{'set-cookie':cookie(role,'',0)});
   if(role==='parent'){
    if(action==='invite'){
     const token=randomBytes(32).toString('base64url');
     const result=await mutate(req,role,next=>{next.inviteDigest=hash(token);next.expires=now()+90*24*60*60*1000;});
     if(result.response)return result.response;
     return json({url:origin+'/api/nonni?view=login&role=nonni#key='+token,expires:result.data.expires});
    }
    if(action==='revoke'){const r=await mutate(req,role,next=>{next.inviteDigest=null;next.expires=0;});return r.response||json({ok:true});}
    if(action==='settings'){
     let v;try{v=await body(req)}catch{return fail('Impostazioni non valide.')}
     if(typeof v.sharing!=='boolean'||typeof v.moderate!=='boolean')return fail('Impostazioni non valide.');
     const r=await mutate(req,role,next=>{next.sharing=v.sharing;next.moderate=v.moderate;});return r.response||json(stateView(r.data,role));
    }
    if(action==='demo'){
     const r=await mutate(req,role,next=>{if(Object.values(next.progress).some(p=>p.source!=='demo'))return fail('Esistono dati condivisi: non li sostituiamo.',409);next.progress=syntheticProgress();});return r.response||json(stateView(r.data,role));
    }
    if(action==='clear-demo'){
     const r=await mutate(req,role,next=>{for(const id of IDS)if(next.progress[id]?.source==='demo')delete next.progress[id];});return r.response||json(stateView(r.data,role));
    }
    if(action==='approve'||action==='remove'){
     let v;try{v=await body(req)}catch{return fail('Foto non valida.')}
     if(!PHOTO.test(v.id||''))return fail('Foto non valida.');
     const r=await mutate(req,role,next=>{const p=next.gallery.find(x=>x.id===v.id);if(!p)return deny();if(action==='approve')p.approved=true;else next.gallery=next.gallery.filter(x=>x.id!==v.id);});
     if(r.response)return r.response;
     if(action==='remove')try{await store.del(MEDIA+v.id+'.jpg')}catch{/* index removed, private orphan inaccessible; report retry via server logs without identifiers */return json({ok:true,warning:'Foto nascosta; eliminazione fisica da completare.'})}
     return json({ok:true});
    }
   }
   if(role==='family'&&action==='publish'){
    let v;try{v=cleanSnapshot(await body(req))}catch{return fail('Progressi non validi.')}
    if(!v)return fail('Progressi non validi.');
    const r=await mutate(req,role,next=>{
     if(!next.sharing)return fail('Condivisione non abilitata.',403);
     const old=next.progress[v.id];if(old?.source==='device'&&old.attempts>v.attempts)return fail('Conservati i progressi maggiori già condivisi.',409);
     if(old?.source==='device'&&old.attempts===v.attempts&&old.stars===v.stars&&old.points===v.points&&JSON.stringify(old.categories)===JSON.stringify(v.categories))return json({ok:true,unchanged:true});
     next.progress[v.id]={...v,source:'device',updatedAt:new Date(now()).toISOString()};
    });
    return r.response||json({ok:true});
   }
   if(role==='nonni'&&action==='upload'){
    let v;try{v=await body(req,2800000)}catch{return fail('Foto troppo grande o non valida.')}
    if(typeof v.image!=='string'||v.image.length>2700000||!/^[A-Za-z0-9+/]+={0,2}$/.test(v.image))return fail('Foto non valida.');
    if(s.gallery.length>=150)return fail('Album pieno: chiedi ai genitori di liberare spazio.',409);
    const caption=typeof v.caption==='string'?v.caption.trim().slice(0,100):'';
    let cleaned;try{cleaned=await cleanPhoto(Buffer.from(v.image,'base64'))}catch{return fail('Immagine non valida. Usa JPG, PNG o WebP.')}
    if(cleaned.length>650000)return fail('Foto troppo grande.');
    const id=randomUUID(),path=MEDIA+id+'.jpg';
    await store.put(path,cleaned,{etag:null,contentType:'image/jpeg'});
    try{
     const r=await mutate(req,role,next=>{if(next.gallery.length>=150)return fail('Album pieno.',409);const date=new Date(now()).toISOString();if(next.gallery.filter(p=>p.createdAt.slice(0,10)===date.slice(0,10)).length>=20)return fail('Limite giornaliero di foto raggiunto.',429);next.gallery.unshift({id,caption,createdAt:date,approved:!next.moderate});});
     if(r.response){await store.del(path);return r.response;}
     return json({ok:true,approved:!r.data.moderate});
    }catch(e){try{await store.del(path)}catch{}throw e}
   }
   return deny();
  }catch(e){console.error('nonni endpoint unavailable:',e?.name||'Error');return fail('Archivio momentaneamente non disponibile. Riprova più tardi.',503);}
 };
}
