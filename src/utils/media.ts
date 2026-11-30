import {Media} from '../types';
function db():Promise<IDBDatabase>{return new Promise((resolve,reject)=>{const r=indexedDB.open('mes-media-v1',1);r.onupgradeneeded=()=>r.result.createObjectStore('clips');r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);});}
export async function storeMedia(id:string,file:File|null){const d=await db();try{await new Promise<void>((resolve,reject)=>{const t=d.transaction('clips','readwrite');const s=t.objectStore('clips');if(file)s.put(file,id);else s.delete(id);t.oncomplete=()=>resolve();t.onerror=()=>reject(t.error);t.onabort=()=>reject(t.error);});}finally{d.close();}}
export async function readMedia():Promise<Record<string,Media>>{const d=await db();try{return await new Promise((resolve,reject)=>{const r=d.transaction('clips').objectStore('clips').openCursor();const result:Record<string,Media>={};r.onsuccess=()=>{const c=r.result;if(!c){resolve(result);return;}const b=c.value as Blob;result[String(c.key)]={url:URL.createObjectURL(b),kind:b.type.startsWith('image/')?'image':'video'};c.continue();};r.onerror=()=>reject(r.error);});}finally{d.close();}}

/** Arquivos que o educador aprovou e preparou no computador. */
export async function readPreparedMedia():Promise<Record<string,Media>> {
  try {
    const base=new URL('./',document.baseURI).pathname;
    const response=await fetch(base+'signs/approved.json',{cache:'no-store'});
    if(!response.ok)return {};
    const rows=await response.json() as Record<string,{file:string;source:string;reference:string}>;
    const result:Record<string,Media>={};
    for(const [id,m] of Object.entries(rows)){
      if(!/^[a-zA-Z0-9-]+$/.test(id)||!m||!/^[-a-zA-Z0-9_]+\.(mp4|webm|ogv)$/.test(m.file))continue;
      result[id]={kind:'video',url:base+'signs/'+m.file,source:m.source,reference:m.reference};
    }
    return result;
  }catch{return {};}
}
