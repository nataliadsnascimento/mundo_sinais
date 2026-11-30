import {Category,Sign} from '../types';
const go='https://goiaslibras.educacao.go.gov.br/sinal/';
const sing='https://www.singlibras.com/dicionario/';
const video='https://goiaslibras.educacao.go.gov.br/api/media/ines/palavras/videos/';
const pending='Não anotado: conferir vídeo com sinalizante fluente.';
function entry(id:string,word:string,category:Category,reference:string,source:string,clip?:string,hand=pending,location=pending,movement=pending,expression=pending,orientation=pending):Sign{return {id,word,category,reference,source,video:clip,hand,location,movement,expression,orientation,validation:'referência publicada; revisão local pendente',avatarStatus:'pendente'};}
const g=(id:string,word:string,category:Category,slug:string,clip?:string)=>entry(id,word,category,go+slug,'GoiásLibras / SEDUC-GO',clip?video+clip+'Sm_Prog001.mp4':undefined);
const s=(id:string,word:string,category:Category,slug:string,hand?:string,location?:string,movement?:string,expression?:string)=>entry(id,word,category,sing+slug,'Sing Libras',undefined,hand,location,movement,expression);
export const signs:Sign[]=[
entry('apple','Maçã','Frutas',sing+'maca','Sing Libras / GoiásLibras (verbete maçã)',undefined,'Mão em C','Próximo à boca',pending,pending,'Palma voltada para a boca'),
g('banana','Banana','Frutas','banana','banana'),
s('grape','Uva','Frutas','uva','Duas mãos em pinça, outros dedos abertos','Boca','Uma mão se aproxima da boca'),
s('watermelon','Melancia','Frutas','melancia','Duas mãos como se segurassem uma fatia','Diante da boca','Deslocamento lateral','Movimento de boca associado'),
s('cat','Gato','Animais','gato',undefined,'Perto do nariz','Movimento bilateral semelhante a bigodes'),
entry('dog','Cachorro','Animais','https://commons.wikimedia.org/wiki/File:Libras-cachorro.ogv','Fred Maranhão / Wikimedia Commons, CC BY-SA 3.0','https://upload.wikimedia.org/wikipedia/commons/d/d3/Libras-cachorro.ogv'),
s('blue','Azul','Cores','azul','Pinça indicador e polegar, demais dedos fechados',undefined,'Abrir e fechar a pinça'),
g('eraser','Borracha','Objetos','borracha'),g('hello','Oi','Cumprimentos','oi','oi'),g('happy','Feliz','Emoções','feliz1'),s('computer','Informática','Tecnologia','informatica'),
];
const knownLetters:Sign[]=[s('A','A','Alfabeto','letra-a'),g('P','P','Alfabeto','p','p'),g('N','N','Alfabeto','n','n'),g('C','C','Alfabeto','c-993'),g('J','J','Alfabeto','j','j'),s('Z','Z','Alfabeto','letra-z',undefined,undefined,'Traçar Z no ar')];
// O alfabeto completo fica disponível para estudo; jogos exigem verbete confirmado.
export const letters:Sign[]=Array.from('ABCDEFGHIJKLMNOPQRSTUVWXYZ',word=>knownLetters.find(x=>x.id===word)??entry(word,word,'Alfabeto','https://fonologia.org/libras/','VLibras / referência de alfabeto manual (Fonologia.org)'));
export const offlineLetters=knownLetters;
export const categories:Category[]=['Animais','Frutas','Cores','Objetos','Cumprimentos','Emoções','Tecnologia','Alfabeto'];
export const catalog=[...signs,...letters];
export const welcome=signs.find(s=>s.id==='hello')!;

// Candidatos: só entram na biblioteca e nos jogos após confirmação no dicionário.
export const technologyCandidates:Sign[]=[
 ['desktop','Computador'],['keyboard','Teclado'],['mouse','Mouse'],['monitor','Monitor'],['printer','Impressora'],['laptop','Notebook'],['processor','Processador'],['ram','Memória RAM'],['motherboard','Placa-mãe'],['harddrive','HD'],['ssd','SSD'],['router','Roteador'],['networkcable','Cabo de rede'],['usb','Pen drive'],['internet','Internet'],['phone','Celular'],
 ['case','Gabinete'],['gpu','Placa de vídeo'],['psu','Fonte de alimentação'],['fan','Ventoinha'],['heatsink','Dissipador de calor'],['webcam','Webcam'],['scanner','Scanner'],['microphone','Microfone'],['headphones','Fone de ouvido'],['speaker','Caixa de som'],['projector','Projetor'],['tablet','Tablet'],['memorycard','Cartão de memória'],['opticaldisc','CD'],['modem','Modem'],['switch','Switch de rede']
].map(([id,word])=>entry(id,word,'Tecnologia','https://infolibras.ifbaseabra.edu.br/sinais?categoria_id=1','VLibras / InfoLibras (IFBA) • verificar sentido e variante'));
export const allCandidates=[...catalog,...technologyCandidates];

export const instructions:Sign[]=[
  ['discover','Descubra o sinal'],['memory','Memória em Libras'],['letters','Qual é a letra?'],['pair','Missão em dupla'],['library','Aprenda Libras']
].map(([id,word])=>entry('instruction-'+id,word,'Cumprimentos','https://dicionario.ines.gov.br/','Instrução do jogo • gravação local a revisar'));
