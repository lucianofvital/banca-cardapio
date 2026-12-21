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
- Limitação: não houve acesso ao redimensionamento de viewport de 360, 390, 768 e 1440px no navegador conectado; necessário checar em telefone e tablet físicos antes de revender. Não há medição móvel de performance ou auditoria WCAG completa.
