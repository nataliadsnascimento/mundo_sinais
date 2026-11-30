import {mkdir,readFile,writeFile,copyFile,stat} from 'node:fs/promises';
import {resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('../',import.meta.url));
const review=resolve(root,'revisao-sinais'), dest=resolve(root,'public/signs');
const args=process.argv.slice(2);
const labels={...Object.fromEntries(Array.from('ABCDEFGHIJKLMNOPQRSTUVWXYZ',letter=>[letter,'Letra '+letter])),apple:'Maçã',banana:'Banana',grape:'Uva',watermelon:'Melancia',cat:'Gato',dog:'Cachorro',blue:'Azul',eraser:'Borracha',hello:'Oi',happy:'Feliz',computer:'Informática',A:'Letra A',P:'Letra P',N:'Letra N',C:'Letra C',J:'Letra J',Z:'Letra Z'};
const gov='https://goiaslibras.educacao.go.gov.br/';
const index='https://raw.githubusercontent.com/DavidVinicius/concatenating-videos-for-sign-language-translation/main/v-librasil.json';
const ufpe='https://libras.cin.ufpe.br/';
const norm=x=>String(x).normalize('NFD').replace(/\p{Diacritic}/gu,'').toLowerCase().replace(/[-_]/g,' ').replace(/\s+/g,' ').trim();
const entries={};
function add(id,url,reference,source){(entries[id]??=[]).push({url,reference,source});}
for(const [id,slug,file] of [['banana','banana','banana'],['hello','oi','oi'],['P','p','p'],['N','n','n'],['J','j','j']])add(id,gov+'api/media/ines/palavras/videos/'+file+'Sm_Prog001.mp4',gov+'sinal/'+slug,'GoiásLibras / INES');
add('dog','https://upload.wikimedia.org/wikipedia/commons/d/d3/Libras-cachorro.ogv','https://commons.wikimedia.org/wiki/File:Libras-cachorro.ogv','Fred Maranhão • CC BY-SA 3.0');
for(const [id,number,file] of [['watermelon',1276,'20210128062543_60132bd750a82.mp4'],['cat',279,'20201224083723_5fe47d73b5f6e.mp4'],['blue',223,'20201224074815_5fe471ef54975.mp4'],['eraser',961,'20210127111641_601175c91f167.mp4'],['happy',584,'20210117051131_600499f381087.mp4']])add(id,ufpe+'storage/videos/'+file,ufpe+'sign/'+number,'V-LIBRASIL / UFPE');
async function get(url){return fetch(url,{signal:AbortSignal.timeout(20000),headers:{'User-Agent':'MundoEmSinais/1.1 (educational local preparation)'}});}
async function readJSON(path,fallback){try{return JSON.parse(await readFile(path,'utf8'));}catch(e){if(e.code==='ENOENT')return fallback;throw e;}}
function isVideo(b){return b.length>1000&&(b.subarray(4,8).toString()==='ftyp'||b.subarray(0,4).toString()==='OggS'||b.subarray(0,4).equals(Buffer.from([0x1a,0x45,0xdf,0xa3])));}
if(args.includes('--ativar')){
  const ids=args.slice(args.indexOf('--ativar')+1);
  if(!ids.length||ids.some(id=>!Object.hasOwn(labels,id)))throw Error('Informe IDs revisados: '+Object.keys(labels).join(' '));
  const manifest=await readJSON(resolve(review,'manifest.json'),{}), approved=await readJSON(resolve(dest,'approved.json'),{});
  await mkdir(dest,{recursive:true});
  for(const id of ids){const m=manifest[id];if(!m){console.warn(id+': sem vídeo baixado. Importe manualmente na biblioteca.');continue;}if(!/^[a-zA-Z0-9-]+\.(mp4|ogv|webm)$/.test(m.file))throw Error('Nome inválido');const from=resolve(review,m.file);if(!isVideo(await readFile(from)))throw Error('Vídeo inválido: '+id);await copyFile(from,resolve(dest,m.file));approved[id]=m;console.log('Ativado: '+labels[id]);}
  await writeFile(resolve(dest,'approved.json'),JSON.stringify(approved,null,2)+'\n');
  console.log('Reinicie o jogo. A ativação declara autorização, revisão linguística e ausência de resposta escrita no vídeo.');
}else if(args.includes('--baixar')){
  await mkdir(review,{recursive:true});const manifest=await readJSON(resolve(review,'manifest.json'),{});
  try{const r=await get(index);if(!r.ok)throw Error('HTTP '+r.status);const rows=await r.json();for(const [id,word] of Object.entries(labels)){const matches=rows.filter(row=>norm(row.sign)===norm(word)&&typeof row.video_url==='string'&&row.video_url.startsWith(ufpe+'storage/videos/')&&typeof row.page_link==='string'&&row.page_link.startsWith(ufpe+'sign/'));for(const row of matches)add(id,row.video_url,row.page_link,'V-LIBRASIL / UFPE');}}catch(e){console.warn('Índice UFPE indisponível; usando referências já cadastradas. '+e.message);}
  const selected=args.filter(x=>!x.startsWith('--'));if(selected.some(id=>!Object.hasOwn(labels,id)))throw Error('ID desconhecido.');
  for(const id of selected.length?selected:Object.keys(labels)){
    if(manifest[id]&&await stat(resolve(review,manifest[id].file)).then(()=>true,()=>false)){console.log('Já baixado: '+id);continue;}
    let ok=false;for(const m of [...new Map((entries[id]??[]).map(x=>[x.url,x])).values()]){try{const r=await get(m.url);if(!r.ok)throw Error('HTTP '+r.status);const max=40*1024*1024;if(Number(r.headers.get('content-length'))>max)throw Error('Vídeo muito grande');const reader=r.body.getReader();const chunks=[];let size=0;while(true){const {done,value}=await reader.read();if(done)break;size+=value.length;if(size>max){await reader.cancel();throw Error('Vídeo muito grande');}chunks.push(Buffer.from(value));}const b=Buffer.concat(chunks);if(!isVideo(b))throw Error('Resposta não é vídeo');const ext=b.subarray(0,4).toString()==='OggS'?'ogv':b.subarray(4,8).toString()==='ftyp'?'mp4':'webm';const file=id+'.'+ext;await writeFile(resolve(review,file),b);manifest[id]={...m,file};await writeFile(resolve(review,'manifest.json'),JSON.stringify(manifest,null,2)+'\n');console.log('Para revisão: '+labels[id]+' → '+file);ok=true;break;}catch(e){console.warn(id+': '+e.message);}}
    if(!ok)console.warn('Sem vídeo disponível: '+labels[id]+' — consultar VLibras ou importar vídeo autorizado.');
  }
  console.log('Arquivos em revisao-sinais/. Confira sinais e direitos; ative somente os aprovados com npm run sinais -- --ativar ID ...');
}else{console.log('npm run sinais -- --baixar [IDs]   (somente se autorizado a baixar as fontes)\nnpm run sinais -- --ativar ID ...  (após revisar e autorizar uso local)\nIDs: '+Object.keys(labels).join(' '));}
