import fs from 'node:fs';
import {createRequire} from 'node:module';
const ts=createRequire(import.meta.url)('typescript');
function load(file){const source=fs.readFileSync(new URL(file,import.meta.url),'utf8');const js=ts.transpileModule(source,{compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.CommonJS}}).outputText;const m={exports:{}};new Function('exports','module',js)(m.exports,m);return m.exports;}
const {allCandidates:catalog}=load('../src/data/signs.ts');
const {resolveGloss,SIGNS_URL}=load('../src/utils/vlibras.ts');
console.log('Consultando:',SIGNS_URL);
try{let total=0;for(const s of catalog){const gloss=await resolveGloss(s);console.log(`${gloss?'OK':'AUSENTE'} | ${s.id} | ${s.word} | ${gloss??'usar vídeo local/mediação'}`);if(gloss)total++;}console.log(`${total}/${catalog.length} verbetes encontrados. Confira a sinalização no navegador. A existência do verbete não é uma validação linguística.`);}catch(e){console.error('Falha ao consultar o dicionário:',e.message);process.exitCode=1;}
