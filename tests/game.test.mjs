import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createRequire} from 'node:module';
const ts=createRequire(import.meta.url)('typescript');
const source=fs.readFileSync(new URL('../src/utils/game.ts',import.meta.url),'utf8');
const js=ts.transpileModule(source,{compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.CommonJS}}).outputText;
const mod={exports:{}};new Function('exports','module',js)(mod.exports,mod);
const {shuffle,choices,level,defaultProgress,correct,finish,award,load,save,technologyPool}=mod.exports;
test('shuffle mantém todos os elementos e não modifica entrada',()=>{const a=[1,2,3,4];const b=shuffle(a,()=>0);assert.deepEqual([...b].sort(),a);assert.deepEqual(a,[1,2,3,4]);assert.notDeepEqual(a,b);});
test('alternativas são únicas e incluem resposta',()=>{const p=['a','b','c','d','e'].map(id=>({id,category:'Frutas'}));const c=choices(p[0],p);assert.equal(c.length,4);assert.equal(new Set(c.map(x=>x.id)).size,4);assert.ok(c.some(x=>x.id==='a'));});
test('XP, níveis, sequência e medalhas',()=>{let p=defaultProgress;for(let i=0;i<10;i++)p=correct(p);assert.equal(p.xp,200);assert.equal(p.correct,10);assert.equal(p.best,10);assert.equal(level(p.xp),3);assert.equal(new Set(p.history.map(h=>h.id)).size,p.history.length);assert.ok(p.history.some(h=>h.id==='level'));});
test('fases guardam melhor número de estrelas',()=>{const p=finish(finish(defaultProgress,'memory-1',3),'memory-1',1);assert.equal(p.phases['memory-1'],3);assert.ok(p.history.some(h=>h.id==='memory'));});
test('medalha de estudo não duplica',()=>{const p=award({...defaultProgress,studied:['1','2','3','4','5']});assert.deepEqual(award(p).history,p.history);});
test('persistência usa JSON, com fallback quando indisponível',()=>{const data=new Map();globalThis.localStorage={getItem:k=>data.get(k),setItem:(k,v)=>data.set(k,v)};save('p',{xp:40});assert.equal(load('p',defaultProgress).xp,40);data.set('bad','{');assert.deepEqual(load('bad',defaultProgress),defaultProgress);delete globalThis.localStorage;});

test("prioriza tecnologia quando há vocabulário suficiente",()=>{const pool=[{id:"a",category:"Frutas"},...Array.from({length:4},(_,i)=>({id:String(i),category:"Tecnologia"}))];assert.equal(technologyPool(pool,4).length,4);assert.equal(technologyPool(pool,6).length,5);});
