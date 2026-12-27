import {next} from '@vercel/functions';
import {gate} from './access-gate.js';
export default async function middleware(request) {
 const response=await gate(request);
 return response||next();
}
