# GA4 e ícones

## Ativação

ID de produção informado para o build da Cloudflare: `G-TXLTKG7MEH`, na variável `VITE_GA_MEASUREMENT_ID`. O código continua lendo `import.meta.env.VITE_GA_MEASUREMENT_ID`; nenhum ID foi fixado no código da aplicação. Builds com esse ID e sem ID são verificados em navegador com gtag.js interceptado, sem enviar visitas artificiais à propriedade.

O GA4 é ativado após o aceite dos cookies de análise. O rodapé oferece acesso permanente às preferências e à Política de Privacidade. Consulte [codex.md](../codex.md) para o inventário e a verificação de publicação.

Criar `VITE_GA_MEASUREMENT_ID=G-XXXXXXXXXX` em `.env.local` (raiz do projeto) para uso local, ou nas variáveis do **ambiente de build** da hospedagem para produção. Substituir pelo Measurement ID do fluxo Web do GA4, não pelo ID numérico da propriedade. Reiniciar o Vite localmente; em produção é necessário novo build/deploy. Não colocar o ID em `.dev.vars`: ela configura apenas o Worker de frete. O Measurement ID é público; nenhuma outra variável VITE é exposta automaticamente.

Sem ID válido, o código da aplicação não carrega o GA4. Os eventos de diagnóstico da aplicação continuam no dataLayer. A fila nandicesAnalytics recebe somente os comandos e eventos permitidos após o aceite. A aplicação omite CEP, endereço, mensagem de WhatsApp e query/hash nas visualizações. Google Signals, armazenamento para anúncios e personalização de anúncios ficam desativados nessa configuração.

Pageviews são manuais: carregamento inicial e mudanças de pathname via pushState, replaceState e popstate; links atuais também funcionam por recarga de documento. Âncoras e mudanças somente de query não contam como novas páginas. Rotas desconhecidas não geram pageviews. Na propriedade GA4, mantenha a **Medição otimizada desativada** para usar os eventos manuais. Isso evita visualizações duplicadas e impede que a captura automática de cliques externos envie a URL completa do WhatsApp, que pode conter CEP e outros detalhes. Confira a retenção de eventos e os vínculos de publicidade da propriedade antes de publicar. [Medição otimizada do GA4](https://support.google.com/analytics/answer/9216061).

Eventos do site disponíveis:

- `page_view`
- `whatsapp_header`, `whatsapp_bolo`, `whatsapp_degustacao`, `whatsapp_personalizado`, `whatsapp_product`, `whatsapp_sweets_estimate`, `whatsapp_cake_estimate`, `whatsapp_delivery`
- `sweets_estimate_completed`, `cake_estimate_completed`
- `freight_calculated`, `freight_calculation_failed`
- `instagram_click`

Cliques no WhatsApp medem a intenção de contato. A entrega ao GA4 depende do ID, das configurações da conta e de bloqueadores. Os testes locais interceptam o script para evitar visitas de teste na propriedade.

Referência: [pageviews manuais e prevenção de duplicatas](https://developers.google.com/analytics/devguides/collection/ga4/views).

## Ícones

Mantido o monograma n azul/creme já utilizado pela Nandices, sem logo completa. `node scripts/generate-icons.mjs` reproduz PNGs e ICO a partir de public/favicon.svg com Sharp já instalado. favicon.png tem 96×96; apple-touch-icon 180×180; ícones 192×192 e 512×512; ICO com 16/32/48. Manifest em /site.webmanifest, sem service worker ou cache offline. O manifest.json na raiz é inventário de produtos e não foi alterado.

Todos os links usam caminhos absolutos desde a raiz, válidos nas quatro rotas. O Google precisa rastrear novamente a Home e os ícones após o deploy; a exibição não é imediata nem garantida. [Regras do Google para favicon](https://developers.google.com/search/docs/appearance/favicon-in-search).
