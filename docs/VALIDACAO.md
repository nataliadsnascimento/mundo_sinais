# Roteiro de validação antes da apresentação

| Caso | Resultado neste ambiente |
|---|---|
| Transpilação sintática dos módulos TypeScript/TSX | Executada com TypeScript local |
| Instalação npm e build oficial | Bloqueados: registro inacessível/cache ausente |
| Descubra o sinal | Quatro acertos em mediação, fase desbloqueada |
| Qual é a letra | Quatro acertos em mediação |
| Missão em dupla | Quatro rodadas, alternância, conclusão |
| Memória | Três pares, conferência e conclusão |
| Aprenda Libras | Seleção e marcação de estudo |
| XP, sequência, fases e medalhas | Estado e escrita JSON verificados em armazenamento simulado |
| Layout 390 px | Sem overflow horizontal na tela inicial |
| Acessibilidade | Alto contraste e área lateral acionados no teste |
| Erros JS | Nenhum erro no percurso de teste isolado |
| IndexedDB, vídeos externos, tela cheia | Não verificados: ambiente sem origem navegável/rede e fullscreen bloqueado |
| Precisão linguística | Pendente; não há sinal SVG apresentado como válido |

## Testes na máquina de apresentação

1. `npm install`, `npm run build`, `npm test`, `npm run dev`.
2. Abra a biblioteca, importe um vídeo autorizado de teste e recarregue a página; verifique a persistência. Teste pausar, repetir, velocidade 0,5×/0,75×/1× e o término.
3. Desative vídeos online. Complete um desafio com vídeos locais. Confirme que um item sem mídia não libera resposta sem mediação.
4. Teste respostas incorretas, novas tentativas, fase pulada, comparação de cartas diferentes, reinício e níveis bloqueados.
5. Teste navegação Tab/Shift+Tab, Enter/Espaço, foco, alto contraste, modo sem texto de apoio e redução de animações.
6. Projete em tela cheia e posicione a intérprete ao lado; confira distância e tamanho das alternativas.
7. Revise conteúdo e instruções em Libras com pessoa fluente da comunidade surda local. Não apresente o produto como pedagogicamente validado antes dessa etapa.
