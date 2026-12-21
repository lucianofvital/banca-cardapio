# Verificação do MVP

Data: 21/12/2026

- Validação de ambos os catálogos (12 itens da hamburgueria, 6 da cafeteria).
- Testes automatizados de dados, centavos em BRL, busca sem acentos, filtro por categoria, validação de mídia, mensagem com quantidade e variação, bloqueio de pedidos em demo, URL comercial e disponibilidade.
- Build estático sem dependências em tempo de execução.
- Fontes locais OFL e fotografias conceituais WebP. Não depende de CDN.
- Tentativa de teste de navegador local: Playwright instalado, mas o executável Chromium não está disponível no ambiente.
- Antes da publicação definitiva: verificar navegação, mobile/desktop, teclado, fluxo WhatsApp demo, acessibilidade e QR em navegador real. Não se deve interpretar este documento como certificação de acessibilidade, performance ou teste físico.

## Publicação e testes reais
- Pages em main, raiz. Deploy #1 concluído com sucesso (96699a80370bb364981325a146dab7c5841c4b95).
- URL HTTPS aberta no Chrome conectado: https://lucianofvital.github.io/banca-cardapio/ — identidade, quatro burgers e respectivas imagens renderizaram corretamente. Largura real da área medida: 1348px, sem overflow horizontal.
- Busca "aneis": encontrou somente Anéis de Cebola; consulta sem resultado e limpar busca (12 itens) verificadas. Sobremesas: dois itens e Sundae indisponível com botão desativado.
- Ficha: 2 unidades do Smash da Casa + extra queijo produziram R$ 57,80 na mensagem. Fechamento por Escape devolveu foco ao produto, voltar do navegador fechou ficha. Cópia apresentou confirmação na UI; clipboard externo não foi verificado. Nenhum pedido foi enviado.
- Quintal Café aberto pela navegação interna: tema, categorias e itens de café independentes.
- PDF A6 de 105 × 148 mm gerado e renderizado a 300 dpi. QR 1200 × 1200 px, margem de quatro módulos e correção M. Libzbar decodificou o PNG do QR e o PNG renderizado do PDF, ambos exatamente para https://lucianofvital.github.io/banca-cardapio/. Não foi realizado teste físico com câmera ou impressão.
- Viewports emuladas pelo harness tests/responsive.html no Chrome: 360×640, 390×844, 768×1024, 1440×900 e 667×375. Largura do conteúdo igual à largura útil (345, 375, 753, 1425 e 652 px, respectivamente; diferença de 15 px pela barra de rolagem). Os quatro CTAs iniciais mediram 44 px de altura. Ficha em 360 px com valor e variação corretos. Escape fechou a ficha. Identificamos necessidade de compactar a primeira dobra em tela baixa. Não são testes em dispositivos físicos, medição de performance móvel ou auditoria WCAG completa.
- Comparação dos módulos do SVG renderizado com o PNG: todos os 41×41 centros (incluindo margem) coincidiram.
