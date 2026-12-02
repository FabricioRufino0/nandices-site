# Stack da Nandices

React 19 com JavaScript e JSX, CSS próprio e Vite 7. Consulte [package.json](package.json) e [package-lock.json](package-lock.json) para dependências e versões. [App.jsx](src/App.jsx) compõe as páginas e o [Vite](vite.config.js) gera o HTML das rotas públicas na build.

O Cloudflare Worker em [worker](worker) atende a estimativa de frete e a configuração de hospedagem fica em [wrangler.jsonc](wrangler.jsonc). O site encaminha pedidos pelo WhatsApp e oferece integração opcional com Analytics.

Use `npm ci` para instalar dependências, `npm run dev` para rodar localmente, `npm test` para executar os testes Node e Playwright com Edge e `npm run build` para gerar `dist/`. Consulte o [README](README.md) para rodar o Worker localmente.
