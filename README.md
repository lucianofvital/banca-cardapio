# Banca Cardápio · Premium 2.0

Template estático da Banca Criativa · Luciano F. Vital. **Chapa de Bairro (hamburgueria)** e **Fatia & Afeto (doceria)** são projetos conceito, com preços, horários e fotografias ilustrativos. Não representam estabelecimentos reais.

## Rodar e testar
Node 20+. Sem dependências em tempo de execução. Na raiz:
- `npm run dev` → http://127.0.0.1:4173
- `npm test` · `npm run validate` · `npm run build`
- `/index.html` abre Chapa; `?demo=doceria` abre Fatia. `?demo=cafeteria` continua válido e abre Fatia. `?mesa=05` pré-seleciona consumo no local e o número da mesa (combine com `&mesa=05` para doceria).

## Adaptar a um cliente
Edite `src/data/mesa-da-rua.json` para o catálogo padrão ou `src/data/demo-cafeteria.json` para o segundo. Os nomes dos arquivos são legados e mantidos para compatibilidade. Consulte [personalização](docs/PERSONALIZACAO.md). Configure marca, imagens, categorias, produtos, grupos, caixa, horários e modalidades; preço em centavos. Carrinho é persistido por slug no navegador; endereço e nome não são armazenados. Em navegador com armazenamento bloqueado, o carrinho funciona em memória durante a sessão.

Mantenha `settings.demo=true` durante aprovação. Para cliente real, somente com autorização, defina `settings.demo=false`, `settings.showOtherDemo=false`, `business.whatsapp` com DDI+DDD+número autorizado (apenas dígitos) e revise as informações. O usuário revisa a mensagem e abre o WhatsApp voluntariamente; pagamento, estoque, data e confirmação ficam com o estabelecimento. Taxa de entrega `null` significa "a combinar"; só configure número acordado com o cliente.

## URLs previstas após publicação
- Chapa: https://lucianofvital.github.io/banca-cardapio/
- Fatia: https://lucianofvital.github.io/banca-cardapio/?demo=doceria
- URL antiga `?demo=cafeteria` permanece funcional.

## Publicar (somente após autorização)
No repo do cliente: index.html, favicon.svg, src/, images/, fonts/ e .nojekyll na raiz; GitHub Pages branch main /(root). Para a Banca, publique primeiro banca-cardapio, valide as duas URLs, depois integre a página comercial. Não altere a URL após imprimir QR.

Geração de QR: `npm install`, `npm run qr -- https://URL-publica-verificada`. O script confere HTTPS/HTTP. Para prova A6, `python scripts/print-card.py https://URL-publica-verificada/ --confirmed-live`. O layout impresso existente é de estudo anterior; adapte marca, não reutilize arte antiga como se fosse do cliente. Faça teste físico antes de imprimir.

Veja [referências](docs/REFERENCIAS.md) e [testes](docs/TESTES.md). Não há backend, pagamento, rastreamento, confirmação automática ou estoque em tempo real.
