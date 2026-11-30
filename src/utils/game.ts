import {Progress,Settings,Sign} from '../types';
export const defaultProgress:Progress={xp:0,correct:0,streak:0,best:0,phases:{},studied:[],history:[]};
export const defaultSettings:Settings={text:true,contrast:false,reduce:false,presentation:false,side:'right',speed:1,mediated:true,remote:true,vlibras:true};
export function shuffle<T>(arr:readonly T[],random=Math.random):T[]{const a=[...arr];for(let i=a.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
export function choices(target:Sign,pool:Sign[]):Sign[]{const related=shuffle(pool.filter(x=>x.id!==target.id&&x.category===target.category));const rest=shuffle(pool.filter(x=>x.id!==target.id&&x.category!==target.category));return shuffle([target,...[...related,...rest].slice(0,3)]);}
export function level(xp:number){return Math.floor(xp/100)+1;}
export const badges=[{id:'first',title:'Primeiro sinal',desc:'1 acerto',icon:'star',check:(p:Progress)=>p.correct>=1},{id:'streak',title:'Conexão',desc:'5 acertos seguidos',icon:'flame',check:(p:Progress)=>p.best>=5},{id:'memory',title:'Memória brilhante',desc:'Concluir memória',icon:'layers',check:(p:Progress)=>Object.keys(p.phases).some(k=>k.startsWith('memory'))},{id:'pair',title:'Juntos!',desc:'Concluir missão em dupla',icon:'users',check:(p:Progress)=>Object.keys(p.phases).some(k=>k.startsWith('pair'))},{id:'explore',title:'Explorador',desc:'Estudar 5 sinais',icon:'book',check:(p:Progress)=>p.studied.length>=5},{id:'level',title:'Mestre em evolução',desc:'Chegar ao nível 3',icon:'trophy',check:(p:Progress)=>level(p.xp)>=3}];
export function award(p:Progress):Progress{const ids=new Set(p.history.map(h=>h.id));return {...p,history:[...p.history,...badges.filter(b=>!ids.has(b.id)&&b.check(p)).map(b=>({id:b.id,date:new Date().toISOString()}))]};}
export function correct(p:Progress,points=20):Progress{const streak=p.streak+1;return award({...p,xp:p.xp+points,correct:p.correct+1,streak,best:Math.max(streak,p.best)});}
export function finish(p:Progress,key:string,stars:number):Progress{return award({...p,phases:{...p.phases,[key]:Math.max(p.phases[key]||0,stars)}});}
export function load<T>(key:string,fallback:T):T{try{const raw=localStorage.getItem(key);return raw?{...fallback,...JSON.parse(raw)}:fallback;}catch{return fallback;}}
export function save(key:string,value:unknown){try{localStorage.setItem(key,JSON.stringify(value));}catch{/* storage blocked: session remains playable */}}

// A missão começa por computação quando houver vocabulário suficiente.
export function technologyPool(pool:Sign[],minimum:number):Sign[]{
 const tech=pool.filter(s=>s.category==='Tecnologia');
 return tech.length>=minimum?tech:pool;
}
