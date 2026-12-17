import {planDeEstudios} from './cursos.js';
export const courses=planDeEstudios;
export const byId=new Map(courses.map(c=>[c.id,c]));
export const edges=courses.flatMap(c=>c.prq.map(source=>({source,target:c.id})));
export const groupCredits=c=>c.credits+(c.lab?.credits||0);
export const creditsOf=approved=>courses.reduce((s,c)=>s+(approved.has(c.id)?groupCredits(c):0),0);
export const nextOf=id=>courses.filter(c=>c.prq.includes(id));
export function traverse(id,direction){const visited=new Set(),queue=[id];while(queue.length){const current=queue.shift();const items=direction==='up'?(byId.get(current)?.prq||[]):nextOf(current).map(c=>c.id);for(const x of items)if(!visited.has(x)){visited.add(x);queue.push(x);}}return visited;}
export function requirements(c,approved){const missing=c.prq.filter(id=>!approved.has(id));const deficit=Math.max(0,c.minCredits-creditsOf(approved));return {missing,deficit,eligible:missing.length===0&&deficit===0};}
export const normalize=value=>String(value).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
export const matches=(c,query)=>normalize([c.label,c.id,c.lab?.label,c.lab?.id].filter(Boolean).join(' ')).includes(normalize(query));
