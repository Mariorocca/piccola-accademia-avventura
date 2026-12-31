import sharp from 'sharp';
import {readFile} from 'node:fs/promises';
const maps={ethan:new URL('../public/archipelago.webp',import.meta.url),ryan:new URL('../public/archipelago-ryan.webp',import.meta.url),jason:new URL('../public/archipelago-jason.webp',import.meta.url)};
import {validToken} from '../access-gate.js';
import {createNonniHandler,TEST_HOST} from '../lib/nonni-core.js';
import {blobStore} from '../lib/nonni-blob.js';
import {renderPortal} from '../lib/nonni-portal.js';
// TEST parent capability hash only. The plaintext capability is never committed.
const PARENT_DIGEST='a9e62c965171bc4a90a42d9a649ad47c0b20e1bfb21f60e0da14a16bf8f6699b';
const handler=createNonniHandler({store:blobStore,parentDigest:PARENT_DIGEST,familyAuth:validToken,origin:'https://'+TEST_HOST,enabled:()=>process.env.VERCEL_ENV==='preview'&&Boolean(process.env.BLOB_STORE_ID),render:renderPortal,mapFor:async id=>readFile(maps[id]),cleanPhoto:async bytes=>{
 const image=sharp(bytes,{limitInputPixels:24000000,failOn:'error'});const meta=await image.metadata();
 if(!['jpeg','png','webp'].includes(meta.format))throw Error('Format');
 return await image.rotate().resize({width:1280,height:1280,fit:'inside',withoutEnlargement:true}).jpeg({quality:76,mozjpeg:true}).toBuffer();
}});
export default {fetch:handler};
