import {next} from '@vercel/functions';
import {gate} from './access-gate.js';
export default async function middleware(request) {
 if(new URL(request.url).pathname==='/api/nonni')return next();
 const response=await gate(request);
 return response||next();
}
