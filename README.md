# Mundo em Sinais — Aprendendo com Libras

> Um jogo educativo para aprender Libras, explorar a computação e aproximar estudantes surdos e ouvintes.

## Sobre o projeto

O Mundo em Sinais foi desenvolvido como proposta acadêmica de tecnologia educacional inclusiva do curso de Engenharia de Software. Destina-se especialmente a estudantes do 8º ano do Ensino Fundamental e valoriza a Libras como língua, a aprendizagem visual, a cultura surda e a colaboração.

O jogo apresenta imagens, desafios, um alfabeto manual de A a Z, vocabulário de computação e o avatar 3D do VLibras. Não exige cadastro, câmera, microfone nem áudio. As atividades não têm limite obrigatório de tempo.

## Como abrir o jogo — passo a passo

Estas instruções são para quem nunca utilizou ferramentas de programação. Não é necessário instalar o Git ou o VS Code.

### 1. Instalar o Node.js (somente na primeira vez)

O Node.js é um programa gratuito necessário para iniciar o jogo no computador.

1. Acesse [nodejs.org/pt](https://nodejs.org/pt).
2. Baixe a versão **LTS** (recomendada) correspondente ao seu sistema. No Windows, escolha o instalador do Windows.
3. Abra o instalador e siga as instruções, mantendo as opções padrão. No Linux, siga as instruções de instalação indicadas pelo site para a sua distribuição.
4. Se houver uma janela de terminal aberta, feche-a e abra novamente após a instalação.

### 2. Baixar o jogo

1. Abra o [repositório Mundo em Sinais no GitHub](https://github.com/nataliadsnascimento/mundo_sinais).
2. Clique no botão verde **Code** (Código).
3. Clique em **Download ZIP**.
4. Na pasta Downloads, clique com o botão direito no arquivo ZIP e selecione **Extrair tudo** (Windows) ou **Extrair aqui** (Linux).
5. Abra a pasta extraída, normalmente chamada `mundo_sinais-main`. Confirme que nela estão os arquivos `package.json` e `README.md` e a pasta `src`.

> Se o repositório estiver privado, será necessário solicitar acesso à equipe. O ZIP da versão atual já contém as atualizações enviadas ao GitHub; não é preciso baixar pacotes de atualização separados.

### 3. Abrir o terminal dentro da pasta do jogo

O terminal é uma janela na qual você pode digitar comandos. Não é necessário saber programar.

**No Windows:** abra a pasta extraída no Explorador de Arquivos. Clique na barra de endereço (na parte de cima da janela), apague o endereço, digite `cmd` e pressione **Enter**. Uma janela de Prompt de Comando será aberta na pasta correta.

**No Linux:** abra a pasta extraída, clique com o botão direito em um espaço vazio e escolha **Abrir no terminal**, se disponível. Outra opção é abrir o terminal, digitar `cd ` (com um espaço no final), arrastar a pasta extraída para a janela do terminal e pressionar Enter.

### 4. Preparar o jogo (somente na primeira vez ou quando houver uma atualização de dependências)

Na janela do terminal, digite ou copie o comando abaixo e pressione **Enter**:

```bash
npm install
```

Esse comando instala automaticamente os arquivos necessários ao funcionamento do jogo. É preciso estar conectado à internet. Aguarde o término e o reaparecimento do cursor do terminal.

### 5. Iniciar o jogo

Na mesma janela, digite:

```bash
npm run dev
```

Após pressionar **Enter**, aparecerá um endereço semelhante a este:

```text
Local: http://localhost:5173/
```

Abra o Google Chrome, Microsoft Edge ou Firefox e acesse **[http://localhost:5173](http://localhost:5173)**. Se o terminal mostrar outro endereço ou número de porta, utilize aquele que ele informar.

A página inicial do Mundo em Sinais será exibida. Mantenha o terminal aberto enquanto estiver jogando.

### 6. Jogar novamente em outro dia

Não é necessário reinstalar o Node.js nem repetir o download. Abra o terminal na mesma pasta do jogo e execute apenas:

```bash
npm run dev
```

Abra novamente o endereço informado no navegador. Para encerrar, feche a página e pressione **Ctrl + C** no terminal.

## Como utilizar o jogo

| Modo | O que fazer |
| --- | --- |
| **Aprenda Libras** | Escolha uma categoria ou letra, clique em uma ilustração e observe a sinalização. Utilize os controles para repetir ou ajustar a velocidade. |
| **Descubra o sinal** | Observe o avatar e escolha a imagem correspondente. É possível responder antes do fim da sinalização e tentar novamente se errar. |
| **Memória em Libras** | Vire as cartas e encontre os pares formados pelo sinal e pela imagem do seu significado. |
| **Qual é a letra?** | Observe o alfabeto manual e identifique a letra correspondente. |
| **Missão em dupla** | Um estudante observa a pista e sinaliza para o colega, que escolhe a imagem. Depois, os papéis são invertidos. |
| **Conquistas** | Consulte os pontos de experiência, estrelas e medalhas conquistados. |

Na biblioteca, as 26 letras são organizadas na categoria **Alfabeto**. A categoria **Tecnologia** reúne itens como computador, teclado, mouse, monitor, impressora e componentes de hardware, conforme a disponibilidade do dicionário. Não é necessário baixar vídeos separadamente para utilizar o avatar do VLibras.

## Acessibilidade e utilização em sala de aula

Clique no ícone de engrenagem na parte superior da tela para abrir as configurações de acessibilidade.

- **Palavras de apoio:** mostra ou oculta os nomes abaixo das imagens dos desafios.
- **Alto contraste:** reforça as bordas e o contraste visual.
- **Reduzir animações:** reduz efeitos decorativos, como confetes e viradas animadas.
- **Velocidade padrão:** permite ajustar a velocidade de reprodução dos sinais.
- **Modo apresentação:** reserva uma área lateral na tela para facilitar a organização da projeção junto à intérprete.
- **Tela cheia:** amplia o espaço disponível para a atividade.
- **Mediação presencial:** permite que uma pessoa fluente em Libras apresente os sinais.

Sugestão para a aula: abra primeiro a biblioteca, explore os sinais com a turma e depois inicie os desafios. Posicione a intérprete perto da projeção, de modo que os estudantes possam observar a sinalização e o material sem deslocamentos excessivos do olhar.

## Sobre os sinais em Libras

O projeto utiliza o avatar 3D e o dicionário do [VLibras](https://www.gov.br/governodigital/pt-br/acessibilidade-e-usuario/vlibras), um recurso gratuito. Luna é a mascote ilustrada do jogo e não é apresentada como intérprete de Libras.

- É necessária conexão com a internet para carregar o avatar e consultar o dicionário. O primeiro carregamento pode demorar.
- As 26 letras aparecem na biblioteca; letras ainda não confirmadas são identificadas e não entram nos desafios automáticos. O vocabulário de tecnologia também depende da disponibilidade dos verbetes.
- Encontrar uma palavra no dicionário não garante que a sinalização esteja correta para todos os contextos. A professora ou uma pessoa fluente em Libras deve conferir os sinais, especialmente termos técnicos e variantes regionais, antes da atividade.
- Se o avatar não carregar, utilize um vídeo local autorizado e revisado ou a mediação presencial. Na biblioteca, a opção **Preparar vídeos locais** permite importar materiais e instruções em Libras. Sem esses vídeos, as instruções dos desafios dependem de apoio visual e mediação.
- O progresso é salvo neste navegador e computador. Ele não é compartilhado automaticamente entre dispositivos ou estudantes.

## Se algo não funcionar

| Problema | Como resolver |
| --- | --- |
| O computador diz que `npm` não é reconhecido. | Instale o Node.js LTS e feche e abra o terminal novamente. |
| Aparece um erro informando que `package.json` não foi encontrado. | Abra o terminal na pasta extraída que contém esse arquivo. |
| O navegador diz que não foi possível acessar a página. | Confirme que `npm run dev` está em execução e utilize o endereço informado pelo terminal. |
| O avatar demora ou não aparece. | Confira a conexão com a internet, aguarde o carregamento inicial e tente recarregar a página. Utilize um navegador atualizado com suporte a WebGL; se continuar indisponível, use a mediação presencial. |
| Um componente de computação não aparece. | O termo pode não estar disponível no dicionário do VLibras. Não é necessário reinstalar o jogo. |

## Para a equipe desenvolvedora

**Tecnologias:** React, TypeScript, Vite, CSS, SVG, LocalStorage, IndexedDB e integração com VLibras.

Comandos adicionais (não necessários para jogar):

```bash
npm test                         # Testes unitários
npm run build                    # Verificação TypeScript e build
node scripts/verificar-vlibras.mjs # Consulta ao dicionário
```

Documentação complementar:

- [Referências dos sinais](docs/REFERENCIAS.md)
- [Integração com VLibras](docs/VLIBRAS.md)
- [Lista de verificações e validação](docs/VALIDACAO.md)
- [Histórico técnico das versões e preparação de mídias](docs/GUIA-TECNICO.md)

**Limitações:** a disponibilidade dos servidores externos, a revisão linguística e a avaliação de acessibilidade com os estudantes devem ser verificadas antes da apresentação. O jogo não substitui a atuação de profissionais de Libras.

---

Projeto acadêmico — Engenharia de Software | Educação inclusiva, comunicação e tecnologia.
