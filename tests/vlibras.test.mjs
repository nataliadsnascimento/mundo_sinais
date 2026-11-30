import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createRequire} from 'node:module';
const ts=createRequire(import.meta.url)('typescript');
const js=ts.transpileModule(fs.readFileSync(new URL('../src/utils/vlibras.ts',import.meta.url),'utf8'),{compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.CommonJS}}).outputText;
const mod={exports:{}};new Function('exports','module',js)(mod.exports,mod);
const {hasSign,candidates,command,playingState,resolveGloss,availableCatalog}=mod.exports;
function trie(words){const root={children:{},end:false};for(const word of words){let node=root;for(const c of word){node.children[c]??={children:{},end:false};node=node.children[c];}node.end=true;}return root;}
test('dicionário exige verbete completo, não apenas prefixo',()=>{const root=trie(['MAÇÃ','BANANA','LETRA-J']);assert.equal(hasSign(root,'MAÇÃ'),true);assert.equal(hasSign(root,'BAN'),false);assert.equal(hasSign(root,'UVA'),false);});
test('candidatos preservam acentos, admitem grafia alternativa e priorizam letra explícita',()=>{assert.deepEqual(candidates({id:'apple',word:'Maçã',category:'Frutas'}),['MAÇÃ','MACA']);assert.equal(candidates({id:'J',word:'J',category:'Alfabeto'})[0],'LETRA-J');assert.deepEqual(candidates({id:'instruction-memory',word:'Memória em Libras',category:'Cumprimentos'}),[]);});
test('mensagens correspondem ao protocolo do player',()=>{assert.deepEqual(command('playNow','BANANA'),{type:'unity',object:'PlayerManager',method:'playNow',params:'BANANA'});assert.equal(command('setSubtitlesState',0).params,0);assert.deepEqual(playingState(['True','False','False','False']),{playing:true,paused:false,loading:false});assert.equal(playingState({}),null);});
test('consulta resolve apenas sinais existentes usando API simulada',async()=>{const original=globalThis.fetch;let requests=0;globalThis.fetch=async()=>{requests++;return {ok:true,json:async()=>({root:trie(['MACA','BANANA','LETRA-J'])})};};try{assert.equal(await resolveGloss({id:'apple',word:'Maçã',category:'Frutas'}),'MACA');assert.equal(await resolveGloss({id:'J',word:'J',category:'Alfabeto'}),'LETRA-J');assert.equal(await resolveGloss({id:'grape',word:'Uva',category:'Frutas'}),null);assert.deepEqual((await availableCatalog([{id:"banana",word:"Banana",category:"Frutas"},{id:"mouse",word:"Mouse",category:"Tecnologia"}])).map(s=>s.id),["banana"]);assert.equal(requests,1);}finally{globalThis.fetch=original;}});
