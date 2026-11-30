import type {Sign} from '../types';

// Endpoints and messages used by VLibras Web v7 (official source in docs/VLIBRAS.md).
export const PLAYER_ORIGIN='https://vlibras.gov.br';
export const PLAYER_URL=PLAYER_ORIGIN+'/app/unity/index.html';
export const DICTIONARY_URL='https://dicionario2.vlibras.gov.br/2018.3.1/WEBGL/BR/';
export const SIGNS_URL='https://dicionario2.vlibras.gov.br/static/TREES/2018.3.1.json';
export type TrieNode={children?:Record<string,TrieNode>;end?:boolean};
export function hasSign(root:TrieNode,word:string):boolean {
  let node:TrieNode|undefined=root;
  for(const char of word){node=node?.children?.[char];if(!node)return false;}
  return node?.end===true;
}
export function candidates(sign:Pick<Sign,'id'|'word'|'category'>):string[]{
  if(sign.id.startsWith('instruction-'))return [];
  const original=sign.word.toUpperCase().normalize('NFC');
  const plain=original.normalize('NFD').replace(/[\u0300-\u036f]/g,'');
  // Somente sinônimos técnicos específicos; não usar termos genéricos como "fonte" ou "memória".
  const aliases:Record<string,string[]>={harddrive:['DISCO RÍGIDO','DISCO RIGIDO','HARD DISK'],usb:['PENDRIVE','PEN-DRIVE'],gpu:['PLACA GRÁFICA','PLACA GRAFICA'],headphones:['FONES DE OUVIDO'],case:['GABINETE DE COMPUTADOR'],laptop:['LAPTOP'],networkcable:['CABO ETHERNET'],ssd:['UNIDADE DE ESTADO SÓLIDO','UNIDADE DE ESTADO SOLIDO']};
  const variants=(s:string)=>[s,s.replace(/ /g,'-'),s.replace(/ /g,'_')];
  // For letters prefer explicit dictionary entries; bare letters are manual alphabet entries.
  return [...new Set(sign.category==='Alfabeto'?[`LETRA-${original}`,`LETRA_${original}`,`LETRA ${original}`,original]:[...variants(original),...variants(plain),...(aliases[sign.id]??[]).flatMap(variants)])];
}
let dictionary:Promise<TrieNode>|undefined;
export function loadDictionary():Promise<TrieNode>{
  if(!dictionary){dictionary=(async()=>{
    const controller=new AbortController();const timer=setTimeout(()=>controller.abort(),15000);
    try{const response=await fetch(SIGNS_URL,{signal:controller.signal,credentials:'omit'});
      if(!response.ok)throw new Error('Dicionário HTTP '+response.status);
      const data=await response.json();if(!data?.root?.children)throw new Error('Formato inesperado do dicionário');return data.root as TrieNode;
    }finally{clearTimeout(timer);}
  })().catch(e=>{dictionary=undefined;throw e;});}
  return dictionary;
}
export async function resolveGloss(sign:Sign):Promise<string|null>{const root=await loadDictionary();return candidates(sign).find(g=>hasSign(root,g))??null;}
export function command(method:string,params?:string|number){return {type:'unity',object:'PlayerManager',method,params};}
export function playingState(data:unknown){if(!Array.isArray(data)||data.length<4)return null;const bool=(x:unknown)=>x===true||x==='True';return {playing:bool(data[0]),paused:bool(data[1]),loading:bool(data[3])};}

export async function availableCatalog(entries:Sign[]):Promise<Sign[]>{
 const root=await loadDictionary();
 return entries.filter(sign=>candidates(sign).some(g=>hasSign(root,g)));
}
