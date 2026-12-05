export type Candidate = {id:string;name:string;family:'wall'|'floor';image:string;style:string;color:string;description:string;gallery:string[]};
const key='tilebase-candidates-v1';
let memory:string[]=[];
export const candidateEvent='tilebase:candidates';
export function normalizeModelIds(raw:string[],validIds:Iterable<string>):string[]{const valid=new Set(validIds);return [...new Set(raw.filter(id=>valid.has(id)))].slice(0,3);}
export function candidateCatalog():Candidate[]{const data=document.querySelector('#candidate-data')?.textContent;try{return JSON.parse(data||'[]');}catch{return [];}}
export function selectedModels():string[]{try{return normalizeModelIds(JSON.parse(sessionStorage.getItem(key)||JSON.stringify(memory)),candidateCatalog().map(p=>p.id));}catch{return memory;}}
export function saveModels(ids:string[]){const next=normalizeModelIds(ids,candidateCatalog().map(p=>p.id));memory=next;try{sessionStorage.setItem(key,JSON.stringify(next));}catch{/* Shared links carry IDs when session storage is unavailable. */}window.dispatchEvent(new CustomEvent(candidateEvent,{detail:next}));return next;}
export function queryModels(params:URLSearchParams,validIds:Iterable<string>){return normalizeModelIds((params.get('models')||params.get('model')||'').split(','),validIds);}
export function sampleLink(ids=selectedModels()){return '/wholesale/samples/'+(ids.length?'?models='+ids.map(encodeURIComponent).join(','):'');}
export function escapeHtml(value:string){return value.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]!));}
