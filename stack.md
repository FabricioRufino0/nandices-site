# Stack da Nandices

React 19 com JavaScript e JSX, CSS próprio e Vite 7. Consulte [package.json](package.json) e [package-lock.json](package-lock.json) para dependências e versões. [App.jsx](src/App.jsx) compõe as páginas e o [Vite](vite.config.js) gera o HTML das rotas públicas na build.

O Cloudflare Worker em [worker](worker) atende a estimativa de frete e a configuração de hospedagem fica em [wrangler.jsonc](wrangler.jsonc). O site encaminha pedidos pelo WhatsApp e oferece integração opcional com Analytics.

Use `npm ci` para instalar dependências, `npm run dev` para rodar localmente, `npm test` para executar os testes Node e Playwright com Edge e `npm run build` para gerar `dist/`. Consulte o [README](README.md) para rodar o Worker localmente.

## Privacidade e cookies em 2026-12-29

O React renderiza o painel de preferências. A decisão versionada fica em localStorage com validade de 180 dias. O GA4 usa a fila nandicesAnalytics e é carregado por script sob demanda. As páginas legais seguem as rotas pré-renderizadas existentes. O Playwright intercepta a tag do Google e testa aceite, rejeição, persistência, revogação e sincronização entre abas sem enviar dados ao GA4. Consulte [codex.md](codex.md) para a validação de publicação.
A preferência de análise é reavaliada ao vencer e ao retornar à aba. O teste de navegador usa relógio simulado para verificar a expiração em 180 dias.
