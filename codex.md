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

## Privacidade e cookies em 2026-12-29

A branch codex/privacidade-cookies parte da revisão publicada 9b46fe6. As rotas /privacidade e /termos têm HTML pré-renderizado e links no rodapé. Os termos documentam confirmação pelo WhatsApp, frete estimado e atendimento para alterações e cancelamentos conforme o fluxo vigente.

O aceite e a recusa dos cookies de análise têm o mesmo destaque. O GA4 fica bloqueado até o aceite e pode ser revogado no rodapé ou na política. A preferência é registrada no navegador por até 180 dias de validade. O GA4 usa os cookies próprios _ga e _ga_* após aceite. A revogação desativa a coleta e expira cookies acessíveis no domínio. A fila dedicada ao Google impede o reenvio retroativo dos eventos feitos antes do aceite.

O contato por link externo leva ao WhatsApp. Instagram também é link externo. A consulta de frete envia o CEP ao Worker explicitamente e resolve a localidade pelo ViaCEP e a rota pelo Mapbox. Não há conta ou checkout. O Cloudflare Web Analytics observado no site público é independente do GA4 e documentado pela Cloudflare como medição de desempenho sem cookies de análise. Logs e controles de proteção da hospedagem exigem revisão no ambiente publicado.

Antes de publicar, validar com a Nanda a identificação formal do negócio, o canal de atendimento e as práticas de retenção e cancelamento. No fluxo GA4, revisar retenção e manter a medição otimizada desativada, especialmente cliques externos que poderiam capturar detalhes de encomenda na URL. Depois de publicar, repetir a inspeção de rede, cookies e armazenamento em sessão limpa e conferir o beacon da Cloudflare. Consulte [GA4 e ícones](docs/ga4-e-icones.md), o [guia de cookies da ANPD](https://www.gov.br/anpd/pt-br/centrais-de-conteudo/materiais-educativos-e-publicacoes/guia-orientativo-cookies-e-protecao-de-dados-pessoais.pdf/@@display-file/file) e o [Decreto 7.962/2013](https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2013/decreto/d7962.htm).

Validação local em Chrome headless a 390 e 1440 px. A suíte passou com 66 testes e a build gerou as oito páginas. O teste de consentimento interceptou o script do GA4 para verificar a ativação, simulou os dois cookies e confirmou a remoção e a sincronização da revogação entre abas. O ambiente local não tinha Edge, então a suíte usou Chrome. A alteração ainda está na cópia de trabalho local.

### Revisão final de termos e privacidade

Os textos esclarecem conferência e correção dos dados da encomenda antes do aceite, o exercício do direito de arrependimento pelo WhatsApp quando aplicável e os direitos de privacidade e critérios de retenção. A revisão tomou como referência a LGPD (arts. 7º, 8º, 9º, 18 e 33), o CDC (art. 49), o Decreto 7.962/2013 (arts. 2º, 4º e 5º), o guia de cookies da ANPD e a Resolução CD/ANPD nº 19/2024.

Pendências de publicação e operação:

- Obter com a Nanda o nome formal do fornecedor, a identificação fiscal aplicável e os endereços físico e eletrônico autorizados para divulgação. O catálogo identifica a marca e o WhatsApp, mas isso ainda não resolve a identificação do fornecedor nos termos do art. 2º.
- Conferir as condições da oferta e as informações essenciais dos produtos, inclusive riscos e ingredientes relevantes, e validar no WhatsApp a rotina de resumo e confirmação da encomenda, atendimento, cancelamento, arrependimento e reembolso conforme aplicável. O texto não comprova a execução do atendimento.
- Confirmar o canal para exercer direitos da LGPD, as práticas de retenção e descarte, as bases legais por finalidade e os fornecedores envolvidos. Avaliar se há transferência internacional e confirmar as salvaguardas aplicáveis. O prazo configurado dos cookies não informa quanto tempo os eventos ficam na propriedade GA4.
- Verificar na propriedade real do GA4 a retenção e a desativação da Medição otimizada para evitar captura da URL completa do WhatsApp. A inspeção local usa uma tag simulada e não valida o painel nem o que a hospedagem injeta. Repetir a checagem em sessão limpa no domínio após a publicação.

O procedimento reutilizável foi incorporado à nota Cookies e Privacidade em Sites do Segundo Cérebro. A revisão local não encerra as pendências acima.

Após a revisão editorial, a suíte completa passou novamente com 66 testes em Chrome. A verificação de navegador simulou a tag do GA4 e confirmou o posicionamento central na parte inferior a 390 e 1440 px, além de recusa, aceite e revogação entre abas. A build gerou as oito rotas públicas.

### Dados comerciais confirmados por Fabrício

A Nanda atua como pessoa física, sem CNPJ. A responsável informada é Maria Fernanda Farias Jeveaux, no Condomínio RK, em Sobradinho/DF. Ela aceita Pix e dinheiro, não cobra sinal atualmente e confirma encomendas pelo WhatsApp. As conversas e os registros de atendimento ficam nesse canal sem prazo fixo de exclusão. A política explicita o fim da finalidade e as hipóteses legais de conservação; a prática de descarte ainda precisa ser validada. Isso se refere aos dados de atendimento e não muda o inventário de Cloudflare, frete e GA4. O catálogo descreve ingredientes de destaque, entre eles leite e derivados, amendoim e pistache; a composição completa e o contato cruzado não foram verificados.

O nome civil completo e a localização autorizada foram registrados. Ainda é preciso confirmar se a identificação do Condomínio RK sem complemento atende à identificação física do fornecedor. Confirmar a rotina de descarte das conversas e as condições de cancelamento e reembolso que ainda não foram relatadas. A propriedade GA4 continua inacessível pela conta ativa no navegador.

### Identificação pública do fornecedor

Revisão pré-publicação com dez agentes. 66 testes passaram em Chrome e a build gerou oito páginas. Corrigidos contraste e recorte dos banners, menu no tablet, CEP inválido no link de atendimento, unidade da estimativa de bolo no GA4 e expiração do consentimento com a aba aberta. A propriedade real segue pendente de verificação.

Fabrício autorizou o uso do CPF e do Condomínio RK na prévia. A identificação fiscal em Termos e Privacidade depende de PUBLIC_SUPPLIER_CPF no ambiente de build. O valor fica fora do Git e do vault e aparece no HTML gerado. Conferir a configuração no ambiente de publicação.

Verificação da versão de entrega após a atualização do lockfile: npm audit sem vulnerabilidades, 66 testes aprovados em Chrome, oito páginas em nove larguras, GA4 interceptado e simulação de publicação via Wrangler aprovada. A revisão do painel GA4 ficou para depois da publicação por decisão de Fabrício.
