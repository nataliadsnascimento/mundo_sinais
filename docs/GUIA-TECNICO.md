# Histórico técnico — Mundo em Sinais

Este documento preserva as notas das versões anteriores. Os quantitativos e detalhes das seções iniciais são históricos; as últimas seções descrevem as expansões mais recentes. Para instalar e jogar, consulte o [README principal](../README.md).

Jogo web educativo para o 8º ano, com foco em comunicação visual, colaboração, cultura surda e participação de estudantes surdos e ouvintes.

## Instalação

Requisitos: Node.js 18 ou 20+ e npm. A conexão à internet é necessária na primeira instalação para baixar as dependências.

```bash
npm install
npm run dev
```

Abra o endereço mostrado pelo Vite, normalmente `http://localhost:5173`. Para produção: `npm run build` e `npm run preview`. Para testes da lógica: `npm test`.

Stack: React 18, TypeScript, Vite, SVG original e CSS responsivo. CSS próprio e ícones vetoriais substituem Tailwind, Framer Motion e Lucide para manter poucas dependências. LocalStorage guarda XP, fases, estrelas, configurações e medalhas; IndexedDB guarda vídeos/imagens importados. Não há cadastro, câmera, reconhecimento de gestos, serviço pago ou servidor externo de dados do estudante.

## O que está implementado

- Descubra o sinal: quatro alternativas ilustradas, erros permitem nova tentativa, três fases.
- Memória: 3, 4 ou 6 pares, embaralhamento, virada visual, conferência manual, tentativas e estrelas. Abra a carta de sinal e observe o painel ao lado. Se duas cartas de sinal estiverem abertas, use os botões Sinal 1, Sinal 2 etc. para alternar. O tempo é livre.
- Qual é a letra?: seis letras de referência (A, C, J, N, P, Z), três fases, complementar à Libras lexical. J e Z requerem vídeo ou demonstração presencial.
- Missão em dupla: alternância de papéis, pista privada e escolha ilustrada. A pessoa que vai sinalizar vê a imagem e, se necessário, o vídeo. O colega desvia o olhar. O botão esconde a pista; a comunicação é presencial.
- Aprenda Libras: 13 sinais lexicais em oito categorias e seis letras. Filtros, referências, seleção visual, marcação de estudo e importação de mídias locais.
- XP, níveis a cada 100 XP, sequência, seis medalhas, três estrelas, histórico e desbloqueio de fases. Acertos valem 20 XP, ou 25 XP em dupla. Erros não retiram XP; podem afetar sequência e estrelas, nunca bloqueiam o jogador. Pular uma rodada não dá pontos nem conclui a fase.
- Alto contraste, ocultação dos nomes de imagens nos desafios, redução de animações, velocidade de vídeo, navegação por teclado, foco visível, feedback textual/visual e modo de apresentação com espaço lateral para a intérprete.

## Importante: conteúdo de Libras e preparação

**A lógica dos jogos está implementada. O avatar SVG não é um intérprete validado de Libras.** Luna, Kai e Bia são personagens ilustrados; a animação decorativa da Luna na tela inicial é apenas um piscar de olhos. Os vídeos de referência externos estão vinculados quando foi possível identificar a URL direta; não são vídeos incorporados ao ZIP. Não houve acesso ao conteúdo audiovisual para conferir a sinalização, a reprodução, as legendas ou a variante regional. Não se atribui validação linguística a nenhum gesto do avatar. Os campos de parâmetros não confirmados estão explicitamente marcados como não anotados. Ver `docs/REFERENCIAS.md`.

Há duas formas de utilizar o jogo:

### A. Com mediação presencial (padrão)

1. Ative ou confirme **Mediação ativa** no topo da missão.
2. A pessoa fluente em Libras abre a **Pista privada • mediador** sem que os estudantes vejam a tela. Em projeção, faça isso em um dispositivo ou momento não visível para quem responde. A pista não é uma barreira de privacidade criptográfica; é uma interação cooperativa.
3. A pessoa apresenta o sinal de forma natural, observando a variante local; clica em **Sinal apresentado** para registrar a apresentação (as alternativas já estão disponíveis). É possível repetir o sinal quantas vezes necessário.
4. Se não houver pessoa fluente nem mídia, não use a rodada como exercício de Libras. Pule sem pontuar ou volte à biblioteca.

### B. Com vídeos revisados (recomendado para uso autônomo)

1. Abra **Aprender → Preparar vídeos locais**. Confirme autorização e revisão linguística. Importe arquivos de até 40 MB por sinal. Use MP4 (H.264) ou WebM para melhor compatibilidade. Vídeos devem mostrar mãos, rosto e tronco e não revelar a resposta em legendas ou letreiros.
2. Importe também vídeos de instrução dos cinco modos, gravados e revisados em Libras. O painel de cada fase exibirá a instrução correspondente. Sem eles, as instruções são ícones + português curto e mediação presencial; portanto o requisito de Libras como língua principal ainda depende da preparação.
3. Para demonstração sem internet, desative **Vídeos online** em Acessibilidade e mantenha os arquivos locais. O navegador deve ser o mesmo, na mesma origem/porta. Importações ficam no IndexedDB; não são enviadas a terceiros. Os links de referência são opcionais e exigem internet.
4. No desafio, as alternativas ficam liberadas imediatamente, sem exigir término da reprodução. Repetir, pausar e reduzir velocidade são ações do vídeo. Use vídeo para qualquer sinal em que movimento ou expressão sejam essenciais; J e Z não aceitam imagem.

A opção de ocultar palavras é específica para alternativas dos jogos; a biblioteca e comandos ainda possuem português complementar. A cor azul é uma exceção semântica: o próprio significado exige representação cromática, mas acertos e erros também têm ícones e texto. A aplicação não foi certificada conforme WCAG nem avaliada por estudantes surdos.

## Apresentação universitária

Sugestão: deixe a intérprete junto à lateral escolhida em **Acessibilidade → Modo apresentação**; use tela cheia. Demonstre primeiro uma fase de Descubra o sinal com mediação, depois memória e dupla. O modo cooperativo deve valorizar o protagonismo e conhecimento linguístico dos estudantes surdos sem obrigá-los a serem instrutores. Prepare vídeos e ensaie antes da apresentação. Não use a imagem de Luna como exemplo de um sinal.

## Estrutura

```text
src/
  components/          controles, cartas, progresso e acessibilidade
    avatars/           Luna, rig de mãos e LibrasAvatar
    games/             Quiz e Memory
  data/                catálogo, categorias e referências
  hooks/               funções de persistência
  pages/               Home, Library e Awards
  types/               contratos TypeScript
  utils/               regras de jogos e mídia local
  styles.css           design e responsividade
  App.tsx              navegação e estado global
  main.tsx             entrada React
public/signs/         pasta reservada para organização de mídia do educador
  (a importação efetiva acontece na biblioteca)
docs/                 documentação de referências e validação
tests/                testes unitários
```

## Verificação realizada e limites

A execução em ambiente de geração foi limitada: não havia acesso ao registro npm, nem às mídias externas. O TypeScript disponível transpôs os módulos; testes de navegador Chromium foram executados em uma página isolada com um runtime React 16 disponível localmente (adaptador de teste para Fragment), sem navegar para o servidor Vite. Foram concluídos os quatro desafios em mediação, verificadas escrita de progresso em armazenamento simulado, biblioteca, desbloqueio e layout em 390 px. A compilação oficial React 18 + Vite, IndexedDB real, vídeos reais e tela cheia não foram verificadas neste ambiente. Rode `npm install`, `npm run build` e `npm test` na sua máquina e faça o teste com a intérprete. A lista de verificação está em `docs/VALIDACAO.md`.

## Atualização: vídeos reais e VLibras

A biblioteca agora oferece consulta ao widget oficial do VLibras em uma página separada (para não revelar respostas durante os desafios). Requer internet. Abra o botão flutuante, selecione a palavra ou consulte o dicionário. O avatar da ferramenta não é a Luna.

Para preparar vídeos locais, execute com Node 18+ e conexão à internet:

```bash
npm run sinais -- --baixar
```

Execute somente se autorizado a baixar os materiais das fontes. O script consulta as referências conhecidas do GoiásLibras/INES, Wikimedia Commons e o índice V-LIBRASIL (UFPE) publicado no repositório de pesquisa https://github.com/DavidVinicius/concatenating-videos-for-sign-language-translation. Usa correspondência exata de termos, sem substituir automaticamente palavras ambíguas. Não garante disponibilidade de todas as entradas. Os arquivos baixados ficam em `revisao-sinais/`, fora da aplicação. Alguns vídeos de pesquisa têm o termo escrito no quadro; não aprove para quizzes se revelarem a resposta. Confira a execução, variante linguística (preferencialmente de Pernambuco), permissão de uso e ausência de legendas reveladoras. Depois ative apenas IDs aprovados:

```bash
npm run sinais -- --ativar banana dog J
```

O exemplo não declara os três sinais previamente revisados: substitua pelos IDs que efetivamente aprovou. `npm run sinais` lista os IDs. O script gera `public/signs/approved.json` e copia os vídeos aprovados; recarregue a página. Os jogos usam esses vídeos automaticamente, inclusive sem internet. Importações anteriores pela biblioteca têm prioridade. Arquivos de terceiros estão no `.gitignore`; não os publique sem autorização. A consulta automática pode falhar por indisponibilidade das fontes. Nesse caso, importe material autorizado pela interface.

Referências: https://www.vlibras.gov.br/doc/widget/installation/webpageintegration.html ; https://libras.cin.ufpe.br/ ; https://goiaslibras.educacao.go.gov.br/ ; https://commons.wikimedia.org/wiki/File:Libras-cachorro.ogv (Fred Maranhão, CC BY-SA 3.0, https://creativecommons.org/licenses/by-sa/3.0/).

## Atualização: avatar VLibras integrado aos desafios

O jogo usa por padrão o avatar 3D oficial, com consulta direta ao dicionário nacional de sinais. Não é mais necessário executar `npm run sinais -- --baixar` para tentar usar o avatar. Os vídeos existentes continuam disponíveis pelo botão **Usar vídeo local / mediação** ou ao desativar **Avatar VLibras** nas configurações.

- Execute `npm run dev` e abra a biblioteca ou um desafio.
- Aguarde o carregamento e pressione Reproduzir. Selecione Hosana, Ícaro ou Guga, velocidade, pausa e repetição.
- Para diagnóstico do dicionário: `node scripts/verificar-vlibras.mjs`.
- Leia [docs/VLIBRAS.md](VLIBRAS.md) para fontes, arquitetura, testes e limitações. A reprodução real e a revisão linguística precisam ser verificadas no seu navegador.

## Atualização de desempenho e computação

- Respostas disponíveis desde o começo da rodada. O avatar inicia automaticamente nos desafios e mantém o mesmo player WebGL entre rodadas; a primeira inicialização e o download de cada animação ainda dependem do VLibras.
- Sala de aula e Bem-vindo foram removidos; Oi é o sinal inicial.
- O catálogo consulta a árvore oficial na abertura e inclui novos termos de tecnologia somente se houver verbete completo. Se a consulta falhar, usa os 17 verbetes anteriormente encontrados pelo educador. A primeira fase de Descubra o sinal e as missões de memória/dupla priorizam tecnologia quando há itens suficientes.
- `node scripts/verificar-vlibras.mjs` lista os candidatos encontrados e ausentes. A disponibilidade não valida o sentido de homônimos como Mouse e Monitor; confira com a intérprete antes da atividade.
- Não é preciso apagar o progresso nem baixar vídeos novamente.

### Expansão do alfabeto e hardware

A biblioteca apresenta A–Z em ordem alfabética. Letras não confirmadas são identificadas e podem receber vídeos revisados; para preservar o movimento, a importação de letras exige vídeo. Apenas verbetes encontrados no dicionário entram nos novos desafios (em modo offline, mantém-se o catálogo anterior).

São 32 candidatos de tecnologia, além de Informática, com ilustrações próprias. Os candidatos não encontrados são omitidos da biblioteca e dos jogos. Consulte `node scripts/verificar-vlibras.mjs` para ver a cobertura real. A existência de um verbete não garante a acepção técnica; confira com uma pessoa fluente em Libras antes da aula. Referência complementar: [InfoLibras IFBA](https://infolibras.ifbaseabra.edu.br/sinais?categoria_id=1).
