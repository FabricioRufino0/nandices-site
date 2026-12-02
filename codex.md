# Nandices Confeitaria

Catálogo de confeitaria artesanal para clientes do Distrito Federal. O site apresenta bolos e docinhos, estima quantidades e frete e encaminha a encomenda para confirmação com a Nanda pelo WhatsApp.

As regras de trabalho estão em [AGENTS.md](AGENTS.md). Os dados comerciais ficam em [commerce.js](src/data/commerce.js) e os sabores em [catalog.js](src/data/catalog.js). Consulte também [design.md](design.md) e [stack.md](stack.md).

O contexto de produto está no Segundo Cérebro, em `01 - Projetos/Nandices/Nandices - MOC.md`. O [README](README.md) reúne as rotas públicas e condições comerciais.

O código publicado e a versão do Worker são acompanhados nas notas de Arquitetura Técnica e Frete e Cloudflare do projeto no vault.

## Atualização de 2026-12-02

Base GitHub `main` em `6aba7f9`, com alteração local em `codex/cardapio-precos`.

- Bolos a R$ 100,00/kg na página inicial, no cálculo de estimativa e no valor encaminhado pelo WhatsApp.
- Docinhos de 20 g e preços por 100 unidades em `/docinhos`: Tradicionais a R$ 220,00, Gourmet a R$ 250,00 e Pistache a R$ 280,00. Os dados comerciais armazenam o equivalente em centavos por lote de 50.
- Build de produção e suíte de 65 testes aprovadas em 02/12/2026. Os testes de navegador usaram Chrome em 390 px e 1440 px para o catálogo, pois o Edge esperado pela suíte estava ausente.
- A nota Regras Comerciais do vault ainda registra o preço anterior do bolo. A escrita no arquivo do OneDrive retornou acesso negado.

## QA antes da publicação em 2026-12-02

- Ajustados os nomes acessíveis da marca e os botões do catálogo. Os links da página 404 passaram a oferecer áreas de toque de 44 px.
- O sitemap atualiza a data da Home, de Docinhos e de Quanto pedir? por causa da mudança de preços e gramagem.
- Seis rotas e página 404 verificadas com Chrome e Worker local, em 320, 390, 768, 1024 e 1440 px. Verificados título, canonical, imagens, overflow, CSP, redirecionamento 301 e resposta 400 de CEP inválido. A varredura automatizada com axe em 390 e 1440 px não encontrou violações nas regras testadas.
- `npm audit --omit=dev` registrou zero vulnerabilidades. A auditoria completa registrou sete entradas de severidade alta nas dependências de desenvolvimento e deploy. A simulação da atualização recomendada incluiu uma versão beta do Miniflare e uma mudança ampla no lockfile. Essa atualização segue pendente.
- Os scripts auxiliares `check-ui.mjs` e `check-delivery-navigation.mjs` ainda pressupõem um configurador e âncoras de uma versão anterior. A suíte ativa cobre a navegação de hoje. O frete com provedor real permanece sem validação nesta cópia local, pois o QA usou respostas simuladas para os CEPs válidos.
- Verificação final aprovada com 65 testes, build de produção, empacotamento Wrangler em dry-run com 165 arquivos e `git diff --check`.


## Privacidade antes da publicação em 2026-12-02

Em sessões limpas de Chrome nas seis rotas, não foram observados cookies, cabeçalhos Set-Cookie nem chaves em localStorage ou sessionStorage. A prévia fez requisições à própria origem. A versão então publicada também carregou o beacon do Cloudflare Web Analytics. O contato com a Nanda é feito por link do WhatsApp e o Worker recebe o CEP apenas quando o visitante solicita a estimativa. Esta atualização mantém as integrações e a configuração de analytics existentes. A verificação após o deploy deve confirmar as mesmas origens e repetir a inspeção de armazenamento.
