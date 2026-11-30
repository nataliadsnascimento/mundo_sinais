# Integração direta do VLibras (player WebGL v7)

O `LibrasAvatar` agora escolhe o avatar 3D do VLibras por padrão. Luna permanece como mascote. A integração utiliza o iframe do player Unity oficial e o protocolo de mensagens do código-fonte da versão web 7, não o widget flutuante nem um pacote npm de terceiros.

## Fluxo

1. O navegador consulta uma única vez a árvore do dicionário nacional (cache em memória; nova tentativa após erro).
2. `resolveGloss` verifica se o verbete completo existe. Para grafias com acentos, espaços e letras, tenta variantes ortográficas; não inventa sinônimos e não envia palavras ausentes à reprodução. Os candidatos devem ser revisados por uma pessoa fluente em Libras, inclusive as letras e os homônimos.
3. O iframe carrega o Unity. Ao receber `on_load_player`, o jogo configura o endereço do dicionário, desliga legendas, escolhe Hosana e configura velocidade.
4. O jogador usa reproduzir, pausar/continuar, repetir, velocidade e seleção de avatar. Em desafios, as alternativas ficam disponíveis imediatamente e o sinal é iniciado automaticamente.
5. Se o dicionário ou avatar falhar, o jogador pode usar vídeo local / mediação. Os vídeos já preparados continuam funcionando. Nas configurações, desative Avatar VLibras para priorizar vídeos.

O player é criado apenas onde existe um sinal sendo exibido; ao trocar o sinal durante a mesma missão ou seleção da biblioteca, o iframe é reutilizado. As mensagens recebidas são filtradas pela origem e janela de origem. Nenhuma chave ou dependência npm adicional é necessária. Internet e WebGL são necessários para o avatar. Os vídeos locais continuam disponíveis offline.

## Endpoints e fontes

- Player: https://vlibras.gov.br/app/unity/index.html
- Dicionário (trie): https://dicionario2.vlibras.gov.br/static/TREES/2018.3.1.json
- Base de animações nacional: https://dicionario2.vlibras.gov.br/2018.3.1/WEBGL/BR/
- Manual oficial: https://vlibras.gov.br/doc/widget/installation/content-security-policy.html
- Código do player e protocolo: https://github.com/spbgovbr-vlibras/vlibras-web-browsers/tree/dev/src/player
- Configuração dos endpoints: https://github.com/spbgovbr-vlibras/vlibras-web-browsers/blob/dev/src/core/config/index.ts
- Licença do código VLibras: LGPL-3.0-or-later; o jogo incorpora o player remoto, sem redistribuir seus arquivos Unity. Crédito: Suíte VLibras, Governo Federal e UFPB/LAVID.

## Teste no computador do educador

`npm run dev`, abra a biblioteca, escolha Maçã ou Banana e aguarde o botão Reproduzir ficar habilitado. Teste velocidade, pausa e repetição. Entre em Descubra o sinal e confirme que o avatar não mostra legendas e que as respostas estão disponíveis antes de terminar a reprodução. Teste também as letras A, J e Z, verificando os movimentos. Confira se todos os verbetes escolhidos têm o sentido correto para o desafio. Caso algum não corresponda, use vídeo autorizado e revisado ou mediação. O protocolo do player é interno e pode mudar em futuras versões do VLibras.

`node scripts/verificar-vlibras.mjs` testa o acesso ao dicionário e lista os verbetes que existem; não valida o sentido ou a animação.

## Limitações

Não foi possível acessar os servidores reais ou instalar as dependências Vite no ambiente de desenvolvimento desta atualização. Os testes unitários e o teste em Chromium com mensagens de um player simulado passaram, mas não garantem a reprodução real do Unity, disponibilidade de todos os sinais, ausência de legendas no serviço real nem precisão linguística. A revisão pedagógica do catálogo continua necessária. Os termos de computação entram somente após consulta ao dicionário. As instruções longas seguem com gravações locais ou mediação; não foram substituídas por tradução automática. O VLibras é recurso complementar, não substituto do intérprete.
