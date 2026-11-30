import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createRequire} from 'node:module';
const ts=createRequire(import.meta.url)('typescript');
const read=path=>fs.readFileSync(new URL(path,import.meta.url),'utf8');
function load(path){const m={exports:{}};new Function('exports','module',ts.transpileModule(read(path),{compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.CommonJS}}).outputText)(m.exports,m);return m.exports;}
const {letters,offlineLetters,technologyCandidates,allCandidates}=load('../src/data/signs.ts');
test('alfabeto A–Z completo, ordenado e sem duplicatas',()=>{assert.equal(letters.map(s=>s.id).join(''),'ABCDEFGHIJKLMNOPQRSTUVWXYZ');assert.equal(letters.length,26);assert.equal(offlineLetters.length,6);assert.ok(letters.every(x=>x.category==='Alfabeto'));});
test('candidatos de tecnologia têm IDs únicos e arte própria',()=>{assert.equal(technologyCandidates.length,32);assert.equal(new Set(allCandidates.map(x=>x.id)).size,allCandidates.length);const art=read('../src/components/GameCard.tsx');for(const x of technologyCandidates)assert.ok(art.includes(`case '${x.id}':`),x.id);});
test('biblioteca usa catálogo completo de letras e sinaliza verbetes não confirmados',()=>{assert.match(read('../src/App.tsx'),/\.\.\.letters\]/);assert.match(read('../src/pages/Library.tsx'),/Sinal ainda não confirmado/);});
