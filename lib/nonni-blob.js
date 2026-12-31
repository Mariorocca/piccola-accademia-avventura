import {get,put,del,BlobPreconditionFailedError} from '@vercel/blob';
export const blobStore={
 async get(path){const r=await get(path,{access:'private',useCache:false});if(!r)return null;if(r.statusCode!==200||!r.stream)throw Error('Blob read failed');return {bytes:new Uint8Array(await new Response(r.stream).arrayBuffer()),etag:r.blob.etag};},
 async put(path,bytes,{etag,contentType}){await put(path,bytes,{access:'private',addRandomSuffix:false,allowOverwrite:Boolean(etag),...(etag?{ifMatch:etag}:{}),contentType,cacheControlMaxAge:60});},
 async del(path){await del(path);},
 conflict(e){return e instanceof BlobPreconditionFailedError||/already exists|precondition/i.test(String(e?.message||''));}
};
