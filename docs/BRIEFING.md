# BANCA CARDÁPIO — Briefing de produção para Codex · histórico v1

**Produto:** Cardápio Digital Interativo + QR Code\
**Estúdio:** Banca Criativa · Luciano F. Vital · Recife/PE\
**Demonstração:** Mesa da Rua — Projeto conceito · marca fictícia\
**Repositório proposto:** `lucianofvital/banca-cardapio`\
**Versão:** MVP comercial 1.0 · 21/12/2026

## 1. Sua função e missão

Atue como creative developer sênior, diretor de arte digital, especialista em UX mobile, acessibilidade, desempenho web e arquitetura de templates. Trabalhe efetivamente no código. Não entregue apenas uma pesquisa, imagem de interface, plano, tutorial ou protótipo estático.

Crie um produto replicável que permita à Banca Criativa entregar cardápios de hamburguerias e lanchonetes com identidade própria, navegação interativa, acesso por link ou QR Code e encaminhamento de pedidos ao WhatsApp do comércio. A mesma base deve ser adaptável a pizzarias, cafeterias, açaíterias, bares e restaurantes sem reescrever componentes.

O produto é um catálogo navegável, não um PDF, marketplace ou loja virtual. Não processe pagamento, não prometa entrega, não simule pedidos confirmados e não exija login ou instalação. O atendimento e a confirmação acontecem no WhatsApp.

## 2. Preparação do repositório e regras criativas

- Verifique se `lucianofvital/banca-cardapio` já existe. Se existir, inspecione arquivos, branches, instruções e histórico antes de alterar; preserve trabalho existente. Se não existir, crie-o no GitHub sob a conta autorizada de Luciano. O objetivo é publicar a demonstração em GitHub Pages. Se não houver permissão para criar ou publicar, prepare o projeto localmente, registre o bloqueio exato e solicite somente o acesso necessário; não afirme que publicou.
- Use o arquivo original `AGENTS.md` de experiências imersivas fornecido por Luciano, preservando-o integralmente na raiz. Leia-o antes de escolher bibliotecas ou escrever a interface. Se ele não estiver no contexto/repositório, solicite o arquivo real em vez de inventar ou substituir seu conteúdo. Localização do arquivo: [https://chatgpt.com/library?file_id=libfile_8a06130454088191b089e7afef1fa76c&account_id=personal](https://chatgpt.com/library?file_id=libfile_8a06130454088191b089e7afef1fa76c\&account_id=personal)
- Salve este briefing como `docs/BRIEFING.md`, documente referências em `docs/REFERENCIAS.md` e mantenha um `README.md` com instalação, edição e publicação.
- Crie commits descritivos. Nunca exponha tokens ou credenciais. Não altere os repositórios atuais da Banca Criativa ou do portfólio; integração posterior só quando autorizada.

## 3. Pesquisa antes de implementar

Abra as referências abaixo. Quando possível, examine a demonstração publicada em mobile e desktop e execute os exemplos técnicos. Registre se observou somente o case, o código ou a interação funcionando; não alegue testes que não realizou. Pesquise mais exemplos pertinentes no Behance, CodePen e Awwwards; use GitHub para verificar bibliotecas e licenças.

| Referência                                                                                                             | Princípio a estudar                                                                                                             |
| ---------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| [Crav Burgers — Awwwards](https://www.awwwards.com/sites/crav-burgers)                                                 | Direção de arte gastronômica, tipografia de impacto, ritmo das interações e GSAP. Não reproduzir seu layout nem seu carregador. |
| [Pretty Patty — Awwwards](https://www.awwwards.com/sites/pretty-patty)                                                 | Identidade de marca coerente, composição e transições; manter o menu fácil de encontrar.                                        |
| [Burger House — Behance](https://www.behance.net/gallery/246697701/Burger-House-Modern-Restaurant-Website-UI-Design)   | Hierarquia de cardápio, fotografia, preço e categoria. Case conceitual: não pressupor funcionamento.                            |
| [Burger & Shake — Behance](https://www.behance.net/gallery/247988671/Burger-Shake-Rebranding-Food-Ordering-App-Design) | Identidade gastronômica ligada à experiência de pedido por celular.                                                             |
| [Filterable Menu — CodePen](https://codepen.io/ali1raz/pen/RwzoXjm)                                                    | Renderização dinâmica e filtros de categorias.                                                                                  |
| [Responsive Restaurant Menu — CodePen](https://codepen.io/mavieth/pen/aOZYRz)                                          | Organização adaptável para outros segmentos, além de burgers.                                                                   |
| [Mobile Excellence Guidelines — Awwwards](https://www.awwwards.com/mobile-excellence-guidelines.pdf)                   | Orientações de experiência móvel, rapidez, legibilidade e acesso às ações.                                                      |

Compare duas direções:

1. Landing page gastronômica cinematográfica: marca forte, fotografia e apresentação antes do catálogo.
2. Cardápio editorial com comportamento de aplicativo: reconhecer o comércio, escolher a categoria, ver produtos e pedir imediatamente.

Priorize a segunda, incorporando a linguagem visual e o motion da primeira sem bloquear o acesso ao cardápio. Use os trabalhos como referência de princípios, não como moldes visuais. Não copiar identidade, telas, fotografias, marcas, textos ou código proprietário. Só use ativos próprios, gerados para o conceito ou licenciados; registre procedência e licença.

## 4. Conceito criativo: do QR à escolha

**Gesto:** quando a pessoa toca em uma categoria, a composição muda como uma aba de cardápio impresso e revela os produtos mantendo a orientação. Ao tocar em um produto, abre-se uma ficha com foto, ingredientes, preço e ação de pedir. Ao voltar, a lista conserva categoria e posição.

Faça primeiro uma cena funcional: cabeçalho, categorias, três produtos reais de demonstração, uma ficha de produto e ação de WhatsApp em modo de teste. Prove o fluxo antes de multiplicar telas ou efeitos.

Direção original: o encontro de um cardápio de balcão bem diagramado com uma interface mobile editorial. Tipografia marcante, fotos apetitosas, contraste, composição limpa, margens generosas e poucos elementos simultâneos. Evite aparência de painel administrativo, cards genéricos repetitivos, visual copiado de aplicativo de delivery ou banners que empurrem os preços para baixo.

## 5. Demonstração: Mesa da Rua

Marca fictícia de uma hamburgueria independente do Recife. Crie identidade própria para a demonstração, distinta da identidade institucional da Banca. Use carvão, marfim quente e uma cor picante como ponto inicial; fonte de título condensada e pesada, texto funcional confortável, fotografias gastronômicas consistentes. Todas as cores, formas e fontes devem ser parametrizáveis.

Use dados fictícios coerentes, sinalizados como **Projeto conceito · marca fictícia**:

- Burgers: Smash da Casa, Duplo Bacon, Brasa da Rua, opção vegetariana.
- Combos, porções, bebidas e sobremesas: ao menos dois itens por categoria, com preços ilustrativos em BRL e descrições curtas.
- Logo tipográfico, horário demonstrativo, métodos de atendimento e destaque configuráveis.
- Imagens locais otimizadas dos itens, preferencialmente fotografias reais autorizadas ou imagens criadas para a demonstração; não apresente imagens de terceiros como produtos reais.
- Não invente endereço real, avaliações, depoimentos, números de vendas, telefone de terceiros ou alegações de contratação.
- Modo demo deve permitir testar a geração da mensagem e copiá-la, sem abrir conversa para número fictício ou enviar pedido real. O contato do comércio só será ativado com configuração válida e autorização.

## 6. Jornada do consumidor e funcionalidades obrigatórias

1. Escanear QR Code ou abrir o link de divulgação diretamente.
2. Na primeira dobra, reconhecer a marca, encontrar categorias e enxergar pelo menos o início dos produtos. Cabeçalho compacto com logo e horários/atendimento quando configurados. Não faça splash screen obrigatório, vídeo pesado ou hero de tela inteira.
3. Navegar por categorias com abas/âncoras fáceis de tocar, persistentes durante a rolagem quando útil. Mostrar estado ativo, permitir teclado e não criar rolagem horizontal global. Oferecer busca simples por nome/descrição e estado vazio útil.
4. Exibir nome, preço em real brasileiro, descrição curta, imagem quando houver e disponibilidade. Destaques opcionais; itens indisponíveis claramente marcados, sem ação de pedido habilitada.
5. Abrir ficha expandida ou painel inferior com ingredientes/variações cadastrados, preço e botão de pedir. Fechar via botão, Escape e comportamento de voltar sem perder posição. Não tornar informações essenciais dependentes de modal ou hover.
6. Permitir pedir pelo WhatsApp por item, com mensagem legível preenchida (nome do item, variação/quantidade se aplicável e pergunta de confirmação), e botão geral de atendimento. Nunca simular confirmação. Em modo comercial, construir URL `https://wa.me/<numero-com-DDI-e-DDD>?text=<mensagem-codificada>`; validar número configurado e codificar a mensagem. Não enviar nada automaticamente.
7. Como extensão simples e configurável, permitir selecionar itens e quantidades numa lista de intenção de pedido com subtotal informativo, editar/remover, copiar e encaminhar ao WhatsApp. Não mostrar checkout, status de entrega, frete inventado, cadastro ou pagamento. Entregar primeiro o fluxo direto por item; só incluir a lista se isso não atrasar o MVP.
8. Rodapé discreto com dados fornecidos do estabelecimento, compartilhamento/cópia do link e crédito opcional “Feito por Luciano F. Vital · Banca Criativa”. Não misturar marcas ou identidades artísticas do criador.

Movimento: transições de 150–350 ms para seleção, ficha e feedback; revele o necessário, sem atraso antes de navegar. CSS antes de GSAP; use GSAP apenas se demonstrar benefício. Não usar scroll lock, Lenis, WebGL, autoplay ou animação contínua dispensável. Respeite `prefers-reduced-motion`.

## 7. Arquitetura reutilizável

Prefira HTML semântico, CSS moderno e JavaScript modular (ou Vite vanilla se simplificar testes/build), sem backend e sem dependência paga. Use caminhos relativos compatíveis com GitHub Pages em subdiretório. Justifique qualquer dependência essencial; fixe versões/licenças. Não escolha framework apenas por tendência.

Estrutura sugerida (ajuste se houver convenções melhores):

```
AGENTS.md
README.md
docs/
  BRIEFING.md
  REFERENCIAS.md
  PERSONALIZACAO.md
  TESTES.md
index.html
src/
  main.js
  catalog.js
  whatsapp.js
  styles.css
  components/
  data/
    mesa-da-rua.json
    demo-cafeteria.json
public/
  images/
  fonts/
  favicon.svg
scripts/
  validate-menu.mjs
  generate-qr.mjs
tests/
```

Use um modelo de dados validado e separado da interface:

- business: nome, slug, identidade, logo, descrição, horários exibidos, telefone WhatsApp opcional, tipos de atendimento, links e crédito.
- theme: tokens semânticos de cor, tipografia, raio, densidade, bordas, superfícies e estados.
- categories: id, nome, ordem e destaque.
- products: id estável, categoryId, nome, descrição, preço em centavos inteiros, mídia e alt, disponibilidade, destaque, variantes/adicionais opcionais.
- settings: modo demo, busca, lista de intenção opcional, recursos e configuração de publicação.

Dados exibidos devem ser renderizados a partir dessa fonte única, não duplicados em HTML. Formate valores em pt-BR; evite erro de ponto flutuante. Não injete HTML arbitrário de dados; valide conteúdo, IDs, preços e caminhos de mídia. Se persistir a seleção opcional, use localStorage com chave por comércio e trate falhas; não colecionar dados pessoais.

Prove reutilização com um segundo catálogo de teste fictício (cafeteria ou açaíteria) com paleta, categorias e produtos distintos. A troca de dados e tokens deve funcionar sem reescrever CSS ou componentes. Não construa painel visual de administração ou multi-tenancy no MVP. A manutenção é feita pela Banca via configuração e novo deploy, com instruções claras para futura evolução.

## 8. QR Code e material físico

O QR Code deve apontar para a URL pública estável do cardápio, e não para arquivo PDF, número de WhatsApp, localhost ou endereço provisório. Atualizar produtos e preços sem trocar o URL deve manter o QR válido. Gere QR localmente com uma biblioteca licenciada e documente o comando de regeneração.

Após confirmar o endereço HTTPS de publicação:

- Gere SVG vetorial e PNG de resolução suficiente para impressão (por exemplo, 1200 × 1200 px).
- Faça uma arte original de balcão/mesa em A6 (105 × 148 mm), com logo do comércio, “Aponte a câmera e veja o cardápio”, QR com margem de segurança e link curto legível. Entregue PDF vetorial/imprimível e, se viável, PNG de prévia a 300 ppi (1240 × 1748 px aproximadamente). Priorize contraste e área livre de quatro módulos; não sobreponha logo ao código.
- Decodifique o QR gerado por teste automatizado ou ferramenta independente e confira URL resultante. Verifique abertura no navegador. Tente leitura em câmera real se disponível, registrando quando apenas emulação foi feita.
- Se Pages não estiver publicado, não invente URL final. Entregue script e arte de prova claramente marcada, mais instrução para produzir QR definitivo quando o link real estiver disponível.

## 9. Acessibilidade, desempenho e robustez

- Mobile-first. Verificar 360, 390, 768 e 1440 px; incluir tela baixa e orientação alterada. Nenhum texto cortado nem scroll lateral da página. Desktop deve ocupar o espaço de forma intencional, sem esticar cards de celular.
- Alvos principais de toque \~44 × 44 px; foco visível, ordem lógica, rótulos acessíveis, navegação com teclado, contraste adequado (4,5:1 em texto comum). Estados não comunicados apenas por cor.
- Imagens dimensionadas e otimizadas em WebP/AVIF quando adequado, carregamento tardio fora da primeira dobra; preservar leitura sem foto; evitar dependências pesadas e saltos ao carregar. Meta de orçamento inicial: até 500 KB transferidos para recursos necessários à primeira dobra, ou justificar desvios medidos. Relatar dados de laboratório e condições em vez de inventar nota de desempenho.
- Evitar depender de serviços de terceiros para renderizar o catálogo. Sem service worker no MVP se não houver estratégia segura para dados de preço atualizados; PWA instalável pode ser etapa futura, sem cache obsoleto.
- Testar busca com acentos, filtros, retorno de ficha, preço, item indisponível, mídia ausente, clique em WA demo vs comercial (sem enviar pedido real), URLs, mudança de tema e segundo catálogo, reload, movimento reduzido e teclado. Testar quantidade/subtotal se recurso opcional ativado.
- Use testes unitários para validação, formatação monetária e construção da mensagem. Use testes automatizados de navegador quando disponíveis. Rode build e testes; corrija regressões e registre resultados reais.

## 10. Entrega e critérios de aceite

Entregue em etapas com commits verificáveis:

1. Pesquisa registrada, AGENTS.md preservado e proposta funcional.
2. Primeira cena operacional em telefone e desktop.
3. Catálogo completo, configurações e segundo catálogo de prova.
4. Testes, correções, documentação de personalização e acessibilidade.
5. Publicação no GitHub Pages, validação do link e QR definitivo, se autorizado e disponível.

Considere pronto somente quando:

- A marca e os itens aparecem imediatamente, sem precisar assistir a animação.
- Categorias e pesquisa funcionam de verdade; preços, disponibilidade e fichas estão consistentes.
- A mensagem de WhatsApp corresponde ao item; modo demo não contata terceiros.
- Trocar a marca e produtos exige apenas editar arquivos de dados/tokens e ativos.
- O catálogo funciona em mobile/desktop, carrega em conexão modesta e não tem controles decorativos.
- O QR aponta para a URL final verificada (ou o bloqueio de publicação está explicitamente documentado).
- README ensina como rodar localmente, trocar marca, editar cardápio, configurar WhatsApp e publicar a versão de um cliente. Inclua um checklist de onboarding: nome, logo, cores, cardápio, preços, fotos autorizadas, horário, WhatsApp, disponibilidade, endereço/link de mapa se fornecidos, aprovação final e URL permanente.
- Registre capturas das telas essenciais, referências utilizadas, comandos executados, commits, limitações e links verificados. Não alegue entrega ou teste que não ocorreu.

**Prioridade comercial:** fazer um MVP demonstrável que Luciano consiga apresentar a comerciantes e adaptar com rapidez. Não gaste semanas construindo editor, sistema de pedidos, checkout, infra avançada ou efeitos cinematográficos. Depois que a oferta for testada com potenciais clientes, avaliar painel de edição, QR por mesa, listas avançadas e PWA. Nenhuma simulação de sucesso ou métrica inventada.

Comece agora: leia AGENTS.md, inspecione/crie o repositório, valide as referências, execute a primeira cena e prossiga até uma versão funcional testada. Ao concluir, informe exatamente onde o projeto foi salvo/publicado e o que falta para uso comercial.