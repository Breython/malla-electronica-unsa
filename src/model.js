import {planDeEstudios} from './cursos.js';
import {plan2017} from './cursos2017.js';
export const plans=Object.freeze({'2017':plan2017,'2025':planDeEstudios});
export const groupCredits=c=>c.credits+(c.lab?.credits||0);
export const normalize=value=>String(value).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
export const matches=(c,query)=>normalize([c.label,c.id,c.lab?.label,c.lab?.id,c.integratedLabHours?'laboratorio integrado':''].filter(Boolean).join(' ')).includes(normalize(query));
export const approvalKey=year=>`malla-unsa-${year}-v2-approved`;
export function createPlanModel(year='2025'){
  if(!Object.hasOwn(plans,year))throw new Error('Plan desconocido');
  const courses=plans[year];
  const byId=new Map(courses.map(c=>[c.id,c]));
  const edges=courses.flatMap(c=>c.prq.map(source=>({source,target:c.id})));
  const creditsOf=approved=>courses.reduce((s,c)=>s+(approved.has(c.id)?groupCredits(c):0),0);
  const nextOf=id=>courses.filter(c=>c.prq.includes(id));
  function traverse(id,direction){const visited=new Set(),queue=[id];while(queue.length){const current=queue.shift();const items=direction==='up'?(byId.get(current)?.prq||[]):nextOf(current).map(c=>c.id);for(const x of items)if(!visited.has(x)){visited.add(x);queue.push(x);}}return visited;}
  function requirements(c,approved){const missing=c.prq.filter(id=>!approved.has(id));const deficit=Math.max(0,c.minCredits-creditsOf(approved));return {missing,deficit,eligible:missing.length===0&&deficit===0};}
  const thresholds=[...new Set(courses.map(c=>c.minCredits).filter(Boolean))].sort((a,b)=>a-b);
  return {courses,byId,edges,creditsOf,nextOf,traverse,requirements,thresholds};
}
// Compatibilidad con las pruebas y los datos de la versión 2.0.
export const {courses,byId,edges,creditsOf,nextOf,traverse,requirements}=createPlanModel('2025');
