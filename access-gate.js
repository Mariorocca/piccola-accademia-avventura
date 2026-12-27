// SHA-256 of the high-entropy private URL token, not the token itself.
const DIGEST = '865dbbc68688b8a04c4d7c35dbb6cd09f7f1d25d2dc8fa7cef11af5f1118fbb2';
const COOKIE = '__Host-academy-access';
const tokenFormat = /^[A-Za-z0-9_-]{43}$/;
const noStore = {'cache-control':'private, no-store','referrer-policy':'no-referrer','x-robots-tag':'noindex, nofollow'};
export async function validToken(token, digest=DIGEST) {
 if(typeof token!=='string'||!tokenFormat.test(token))return false;
 const bytes=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(token));
 const hex=Array.from(new Uint8Array(bytes),x=>x.toString(16).padStart(2,'0')).join('');
 let different=hex.length^digest.length;
 for(let i=0;i<hex.length;i++) different|=hex.charCodeAt(i)^(digest.charCodeAt(i)||0);
 return different===0;
}
export async function gate(request) {
 const url=new URL(request.url);
 const query=url.searchParams.get('access');
 if(query!==null){
  if(url.pathname==='/'&&await validToken(query)){
   url.searchParams.delete('access');
   return new Response(null,{status:303,headers:{...noStore,location:url.pathname+(url.search||''),'set-cookie':COOKIE+'='+query+'; Path=/; Max-Age=2592000; Secure; HttpOnly; SameSite=Lax'}});
  }
  return denied();
 }
 const cookie=(request.headers.get('cookie')||'').split(';').map(x=>x.trim()).find(x=>x.startsWith(COOKIE+'='));
 if(cookie&&await validToken(cookie.slice(COOKIE.length+1))) return null;
 return denied();
}
function denied(){return new Response('Accesso riservato. Apri il link personale ricevuto dal genitore.',{status:404,headers:{...noStore,'content-type':'text/plain; charset=utf-8'}});}
