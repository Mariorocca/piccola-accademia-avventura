// The portrait is encrypted at rest. The capability is a random 256-bit key in a URL fragment,
// which browsers do not send to the HTTP server. Never commit or log the capability.
export async function privatePortrait() {
 const key = new URLSearchParams(location.hash.slice(1)).get('portrait');
 if(!key||! /^[A-Za-z0-9_-]{43}$/.test(key)||!crypto.subtle)return null;
 try{
  const raw=Uint8Array.from(atob(key.replace(/-/g,'+').replace(/_/g,'/')+'='),c=>c.charCodeAt(0));
  const data = await fetch('/family-portrait.bin',{cache:'force-cache'});if(!data.ok)return null;
  const bytes=new Uint8Array(await data.arrayBuffer());
  const secret=await crypto.subtle.importKey('raw',raw,'AES-GCM',false,['decrypt']);
  const plain=await crypto.subtle.decrypt({name:'AES-GCM',iv:bytes.slice(0,12)},secret,bytes.slice(12));
  return URL.createObjectURL(new Blob([plain],{type:'image/jpeg'}));
 }catch{return null;}
}
