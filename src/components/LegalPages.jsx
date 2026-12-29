import React from 'react';
import {createWhatsAppLink} from '../lib/orders.js';

const privacyContact=createWhatsAppLink('Olá, Nanda! Gostaria de falar sobre a privacidade dos meus dados.');
const orderContact=createWhatsAppLink('Olá, Nanda! Gostaria de tratar de uma encomenda com você.');

const supplierCpf=import.meta.env.PUBLIC_SUPPLIER_CPF;
const supplierId=supplierCpf && ' (CPF '+supplierCpf.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/,'$1.$2.$3-$4')+')';

export function PrivacyPolicy({onManageCookies}){
 return <article className="section legal-page">
  <h1>Política de Privacidade</h1>
  <p>Maria Fernanda Farias Jeveaux{supplierId}, da Nandices Confeitaria, é responsável pelo tratamento dos dados das encomendas e deste site. O atendimento é feito no Condomínio RK, em Sobradinho, no Distrito Federal. Para perguntas ou solicitações sobre seus dados, <a href={privacyContact}>fale com a Nanda pelo WhatsApp</a>.</p>

  <h2>Encomendas e atendimento</h2>
  <p>Quando você conversa com a Nanda pelo WhatsApp, tratamos seu número de telefone e as informações que você compartilha, como nome, data do evento, itens, quantidades e endereço de entrega. Usamos esses dados na medida necessária para responder ao seu pedido de orçamento e, se você confirmar, executar a encomenda. O WhatsApp, da Meta, processa os dados da conversa conforme suas próprias condições. O Instagram é acessado por link externo e aplica sua própria política.</p>

  <h2>Consulta de frete e operação do site</h2>
  <p>Ao solicitar uma estimativa, seu CEP é enviado à API do site, hospedada na Cloudflare. O ViaCEP identifica a localidade. O Mapbox recebe informações de localização para estimar a rota e a distância. Esses dados são usados para responder à consulta solicitada. A calculadora de frete não solicita nome, telefone nem número da residência.</p>
  <p>A Cloudflare também fornece hospedagem, proteção e métricas de desempenho. Dados técnicos, como endereço IP e informações de requisição, podem ser processados para entregar e proteger o site. O Cloudflare Web Analytics mede o desempenho das páginas sem usar cookies de análise. Alguns fornecedores podem processar dados fora do Brasil.</p>

  <h2 id="cookies">Cookies e preferências</h2>
  <p>O site registra sua escolha no armazenamento local do navegador e usa essa preferência por até 180 dias. Essa preferência serve para lembrar se você autorizou a análise. Recursos de segurança da hospedagem podem usar cookies quando necessários para proteger a navegação.</p>
  <p>Com sua autorização, o Google Analytics 4 usa os cookies <code>_ga</code> e <code>_ga_*</code> para distinguir navegadores e sessões. O site configura esses cookies para expirar em até 180 dias, sem renovar o prazo a cada visita. O Google recebe dados de navegação e interação, como páginas visitadas e cliques. Os eventos de análise definidos pelo site não incluem CEP, endereço nem o texto da mensagem do WhatsApp.</p>
  <p>Você pode recusar a análise e continuar navegando, consultando o frete e usando os links de contato. Para mudar de ideia, use <button type="button" className="legal-link" onClick={onManageCookies}>Preferências de cookies</button>. Ao revogar a autorização, o site bloqueia novas medições do GA4 e remove os cookies de análise que consegue acessar neste domínio.</p>

  <h2>Retenção e direitos</h2>
  <p>O atendimento e o registro das encomendas ficam nas conversas do WhatsApp da Nandices. As conversas não têm prazo fixo de exclusão. A necessidade de manter os dados depende da finalidade do atendimento ou da encomenda. Encerrada essa finalidade, os dados devem ser eliminados, salvo nas hipóteses de conservação previstas em lei. O prazo dos cookies no navegador é separado da retenção dos dados nos serviços de análise.</p>
  <p>Você pode pedir confirmação do tratamento, acesso, correção, informações sobre compartilhamento e, nos casos previstos na LGPD, portabilidade, anonimização, bloqueio ou eliminação. Você também pode pedir a eliminação de dados tratados com seu consentimento, ressalvadas as hipóteses de conservação previstas em lei, saber o que acontece se recusar o consentimento, revogá-lo, opor-se a tratamento irregular e apresentar uma petição à Autoridade Nacional de Proteção de Dados. <a href={privacyContact}>Envie sua solicitação pelo WhatsApp da Nandices</a>.</p>
 </article>;
}

export function TermsOfUse(){
 return <article className="section legal-page">
  <h1>Termos de Uso e Encomendas</h1>
  <p>O site da Nandices Confeitaria apresenta o catálogo de bolos e doces e ajuda a planejar a sua encomenda. A responsável pelo atendimento é Maria Fernanda Farias Jeveaux{supplierId}, a Nanda, no Condomínio RK, em Sobradinho, no Distrito Federal.</p>

  <h2>Orçamento e confirmação</h2>
  <p>Escolha os itens no catálogo e fale com a Nanda pelo WhatsApp. Consultar o catálogo, usar as calculadoras ou enviar uma mensagem não reserva uma data nem confirma a encomenda. Antes de confirmar pelo WhatsApp, confira os produtos, sabores, quantidades, disponibilidade, data, valor total, eventual custo de entrega e condições de pagamento. O pagamento pode ser feito por Pix ou em dinheiro. Atualmente, a Nandices não cobra sinal para confirmar a encomenda. A Nanda confirma a encomenda pelo WhatsApp. Se algum detalhe estiver incorreto, peça a correção na conversa antes da confirmação.</p>

  <h2>Entrega e retirada</h2>
  <p>A consulta de frete mostra uma estimativa a partir do CEP. Confirme pelo WhatsApp a disponibilidade de entrega, o valor final e o horário. Se optar pela retirada, combine o local e o horário com a Nanda.</p>

  <h2>Ingredientes e restrições alimentares</h2>
  <p>O catálogo indica os principais ingredientes das receitas e finalizações. Entre os ingredientes mencionados estão leite e derivados, amendoim e pistache. Em caso de alergia, intolerância ou outra restrição alimentar, confirme com a Nanda a composição do produto e as condições de preparo antes de encomendar.</p>

  <h2>Alterações, cancelamentos e atendimento</h2>
  <p>Para solicitar uma alteração, cancelamento, devolução ou relatar problema com o pedido, <a href={orderContact}>entre em contato pelo WhatsApp</a>. Você também pode usar esse canal para exercer o direito de arrependimento nos casos previstos no Código de Defesa do Consumidor. As condições combinadas na encomenda respeitam os direitos previstos na legislação de defesa do consumidor.</p>

  <h2>Privacidade</h2>
  <p>Veja como tratamos informações de atendimento, frete e navegação na <a href="/privacidade">Política de Privacidade</a>.</p>
 </article>;
}
