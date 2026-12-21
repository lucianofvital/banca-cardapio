# Banca Cardápio

Template estático de cardápio digital da Banca Criativa · Luciano F. Vital. Mesa da Rua e Quintal Café são marcas fictícias; valores e fotografias geradas para a demonstração.

## Rodar
Node 20+; não é preciso instalar dependências para o catálogo, validação, teste unitário ou build.
`npm run dev` → http://127.0.0.1:4173
`npm test` · `npm run validate` · `npm run build`.
O site estático também funciona por servidor HTTP em subdiretório. Não abrir via file://.

## Trocar estabelecimento
Edite src/data/mesa-da-rua.json, a pasta images/ e tokens de theme. O segundo catálogo prova a mesma interface com ?demo=cafeteria. Para cliente real, ajuste settings.demo=false e settings.showOtherDemo=false, confira todos os textos, imagens, preços e variantes; configure business.whatsapp somente com telefone autorizado (DDI+DDD+número, apenas dígitos). O pedido é iniciado pelo visitante e confirmado pelo comércio. Não há checkout, backend ou envio automático.

## Demonstrações publicadas
- [Mesa da Rua](https://lucianofvital.github.io/banca-cardapio/)
- [Quintal Café](https://lucianofvital.github.io/banca-cardapio/?demo=cafeteria)

## Publicar
Em novo repositório do cliente: envie index.html, favicon.svg, src/, images/, fonts/ e .nojekyll à raiz de main. Settings > Pages > Deploy from a branch > main > /(root). Aguarde a publicação; confirme a URL HTTPS e navegue pelo cardápio. Não altere a URL após imprimir o QR.
Para gerar o QR: `npm install` e `npm run qr -- https://URL-publica-verificada`. O script confere a resposta HTTP. Para produzir também a arte A6, use Python 3 com ReportLab (BSD) e Pillow (HPND): `python scripts/print-card.py https://URL-publica-verificada/ --confirmed-live`. A arte é gerada em vetor, sem logo sobre o QR. Validação independente e prova de câmera são necessárias antes de imprimir.

## Checklist de onboarding
- Nome, logo, cores, catálogo, preços em centavos, variantes/adicionais
- Fotos autorizadas e textos alternativos
- Dias/horários, formas de atendimento, WhatsApp autorizado, disponibilidade
- Endereço e mapa somente com dados fornecidos
- Aprovação e URL permanente; teste de leitura do QR, inclusive impresso
- Não publicar dados fictícios como reais.

Veja docs/ para briefing, pesquisa, personalização e testes. A seleção de vários itens é uma extensão futura, priorizou-se consulta direta por item.
