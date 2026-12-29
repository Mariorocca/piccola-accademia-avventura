import assert from 'node:assert/strict';
import {storageKeys,PRODUCTION_HOST,LEGACY_PROGRESS_KEY,LEGACY_TIME_KEY} from '../src/storage-keys.js';
const prod=storageKeys(PRODUCTION_HOST);
assert.equal(prod.production,true);assert.notEqual(prod.progress,LEGACY_PROGRESS_KEY);assert.notEqual(prod.time,LEGACY_TIME_KEY);
for(const host of ['','localhost','piccola-accademia-avventura-git-jarvis-acade-48eed8-gend-lamone.vercel.app','piccola-accademia-avventura-29b3i1fee-gend-lamone.vercel.app','example.org',PRODUCTION_HOST+'.example.org']){
 const test=storageKeys(host);assert.equal(test.production,false);assert.equal(test.progress,LEGACY_PROGRESS_KEY);assert.equal(test.time,LEGACY_TIME_KEY);
}
console.log('Production clean namespace, existing TEST namespaces preserved.');
