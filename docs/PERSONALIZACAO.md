# Configuração de novo cardápio · Premium 2.0

A interface usa os dois JSONs existentes; a escolha da doceria acontece por `?demo=doceria` (alias `?demo=cafeteria`). Para instalação de cliente, adapte o catálogo padrão e desative o link da outra demo. Não é necessário reescrever a lógica.

- **business:** nome, slug único (isola carrinho), tipo, horário, serviço, crédito, WhatsApp autorizado, headline, subtitle, hero (imagem do catálogo), heroProduct (id disponível), heroAction.
- **theme:** ink, paper, surface, accent, accentInk, muted, line, heroBg/heroText, logo local SVG, display (condensed/serif/sans), radius (0–32), brand (street/atelier). Os estilos são um ponto de partida; valide contraste.
- **settings:** demo, search, showOtherDemo, initialCategory, modes (table, pickup, delivery), deliveryFee (inteiro em centavos, ou null para consulta). Só liste modalidades validadas.
- **categories:** id único, name, order, intro. **products:** id, categoryId, name, description, price em centavos, image local WebP/AVIF/JPG/PNG, alt, available, featured, ingredients, allergens (apenas com dados confirmados). kind: burger, combo, box, cake, ou omitido para item comum.
- **groups:** id, name, min, max e options [{id,name,extra}]. min=max=1 é escolha obrigatória exclusiva; min=0 é opcional; max>1 limita seleção múltipla. Todos os valores `extra` são centavos por unidade. O grupo `carne` do burger e os grupos `extras/remover` alimentam o esquema de seleção. Para combo, cada grupo obrigatório descreve o que está incluído; trocas têm preço extra.
- **box:** sizes [{id,name,extra,slots}], flavors [{id,name,extra,color}]. Base price vale para o tamanho inicial; extra do tamanho é somado e extra do sabor multiplica a quantidade. A caixa só entra no carrinho completa.
- **cake:** groups em ordem de etapas; madeToOrder=true. A última etapa exige data pretendida e aceita observação. Valor é estimado, nunca aprovação de data. Altere os grupos para modelar porções, massa, recheios, cobertura, decoração.
- **Atendimento:** URL `?mesa=05` identifica mesa. Sem taxa configurada, a revisão indica "a combinar", não zero/frete grátis. Dados pessoais do atendimento ficam em memória, não em localStorage.
- **Fotos:** nomes locais e alt; use fotos factuais do cliente com permissão ou conceitos identificados; não reutilize imagens genéricas. As 9 imagens da doceria foram geradas para este conceito e recortadas em WebP. As 12 anteriores são originais do conceito anterior da hamburgueria e reaproveitadas. Fontes OFL locais preservadas.

Valide com `npm run validate && npm test` e entenda que os preços são exemplos. Após aprovação, teste a URL real, toque, foco, baixo viewport, QR impresso e envio voluntário da mensagem ao número autorizado.
