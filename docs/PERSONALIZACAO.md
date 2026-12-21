# Personalização

Os catálogos em src/data/ têm business (marca, slug, tipo, assinatura, horário, telefone, atendimento e crédito), theme (ink, paper, surface, accent, accentInk, muted, line, display, radius), categories (id único, nome, ordem), products (ID, categoryId, nome, descrição, preço inteiro em centavos, imagem local, alt, disponibilidade, ingredientes, destaque e variantes com extra em centavos), settings (demo, search, showOtherDemo e initialCategory).

A marca aparece como wordmark tipográfico. Use display condensed, serif ou sans; ajuste radius e cores. Garanta contraste e fotos autorizadas. O demo da cafeteria usa a mesma renderização e também prova produtos sem mídia. No catálogo real mantenha modo demo desativado somente após configurar WhatsApp autorizado e validar o conteúdo; remova links de demonstração. Não é necessário modificar os componentes.

O QR aponta para a URL pública estável. Regerar depois de mudar URL, não a cada ajuste de preço. Sem painel de administração ou carrinho neste MVP.
