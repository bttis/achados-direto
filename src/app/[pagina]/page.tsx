import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { BotaoApagarDados } from "@/components/pecas";
import { loja } from "@/lib/loja";

// Páginas institucionais: sobre, envio, trocas e reembolsos, privacidade e atendimento.
// Os mesmos textos estão cadastrados em Shopify > Configurações > Políticas (aparecem no checkout).

const Whats = () => (
  <a className="text-link" href={loja.whatsapp} target="_blank" rel="noopener noreferrer">
    {loja.telefone}
  </a>
);
const Email = () => (
  <a className="text-link" href={`mailto:${loja.email}`}>
    {loja.email}
  </a>
);

const paginas: Record<string, { titulo: string; corpo: ReactNode }> = {
  "sobre-a-loja": {
    titulo: "Da origem até você.",
    corpo: (
      <>
        <p>
          A Achados Direto é uma loja de moda, calçados e acessórios, com operação sob responsabilidade da {loja.operacao}, CNPJ{" "}
          {loja.cnpj}, sediada em {loja.cidade}.
        </p>
        <p>
          Reunimos diferentes categorias para facilitar a descoberta de peças e a escolha do que combina com cada pessoa. Nosso
          compromisso é apresentar as informações da compra com clareza, com o valor final já informado na página do produto, e
          acompanhar cada pedido até a entrega.
        </p>
        <h2>Como funciona</h2>
        <p>
          Grande parte das peças é enviada diretamente da origem até o seu endereço. O valor anunciado já inclui frete, seguro do envio
          e impostos de importação, e a previsão de entrega é de <strong>{loja.entrega}</strong> após a confirmação do pagamento.
        </p>
        <p>
          O pagamento é processado no checkout seguro da Shopify, e você recebe por e-mail a confirmação do pedido e, depois, o código
          de rastreio.
        </p>
        <h2>Uma relação próxima</h2>
        <p>
          Fale com a equipe pelo WhatsApp <Whats /> ou pelo e-mail <Email />.
        </p>
      </>
    ),
  },
  envio: {
    titulo: "Envio e entrega",
    corpo: (
      <>
        <h2>Prazo</h2>
        <p>
          A previsão de entrega é de <strong>{loja.entrega} após a confirmação do pagamento</strong>, considerando a preparação do
          pedido e o percurso até o endereço informado. Itens com estoque no Brasil, quando houver, terão o prazo específico informado
          na página do produto.
        </p>
        <h2>O valor anunciado já inclui</h2>
        <p>
          Frete, seguro do envio e impostos de importação. Você não paga nenhum valor adicional na entrega. Se algum tributo for cobrado
          indevidamente no recebimento, fale com a gente que cuidamos do reembolso.
        </p>
        <h2>Acompanhamento</h2>
        <p>
          Assim que o pedido for despachado, enviamos o código de rastreio para o e-mail usado na compra. Em envios internacionais, o
          rastreio pode levar alguns dias para mostrar as primeiras atualizações, e é normal o pedido passar por mais de uma
          transportadora até chegar a você.
        </p>
        <h2>Endereço de entrega</h2>
        <p>
          Confira o endereço com atenção no checkout. Se precisar corrigir algum dado, fale com a gente o quanto antes: depois do
          despacho, nem sempre é possível alterar o destino.
        </p>
        <h2>Atrasos e extravios</h2>
        <p>
          Se o prazo máximo passar sem a entrega, ou se o rastreio indicar devolução ou extravio, entre em contato pelo WhatsApp <Whats />{" "}
          ou pelo e-mail <Email />, informando o número do pedido. Nesses casos, reenviamos o produto ou fazemos o reembolso integral,
          como você preferir.
        </p>
      </>
    ),
  },
  reembolso: {
    titulo: "Trocas e reembolsos",
    corpo: (
      <>
        <p>
          Queremos que você fique satisfeito com a sua compra. Estas condições seguem o Código de Defesa do Consumidor e valem para
          todos os pedidos feitos na Achados Direto.
        </p>
        <h2>Arrependimento: 7 dias</h2>
        <p>
          Você pode desistir da compra em até <strong>7 dias corridos após o recebimento</strong>, sem precisar justificar. O produto
          deve ser devolvido sem sinais de uso, com etiquetas e embalagem original. O reembolso é integral, incluindo o valor pago pelo
          envio.
        </p>
        <h2>Produto com defeito ou diferente do anunciado</h2>
        <p>
          Se o produto chegar com defeito, avariado ou diferente do pedido, avise em até <strong>30 dias</strong> após o recebimento
          (ou 90 dias para produtos duráveis, como relógios, malas e óculos). Você pode escolher entre a troca por outro item igual,
          quando houver estoque, ou o reembolso integral.
        </p>
        <h2>Troca por tamanho ou cor</h2>
        <p>
          Dentro do prazo de 7 dias, você pode devolver a peça e fazer um novo pedido com o tamanho ou a cor desejados. Antes de
          comprar, confira as medidas informadas na página do produto.
        </p>
        <h2>Como solicitar</h2>
        <p>
          Envie uma mensagem pelo WhatsApp <Whats /> ou pelo e-mail <Email /> com o número do pedido, o motivo e, em caso de defeito,
          fotos do produto. Respondemos com as instruções de devolução. Nos casos de arrependimento e de defeito, o custo da devolução
          é da Achados Direto.
        </p>
        <h2>Reembolso</h2>
        <p>
          Depois de recebermos e conferirmos o produto devolvido, o reembolso é feito pelo mesmo meio de pagamento da compra. No
          cartão de crédito, o estorno pode aparecer em até duas faturas, conforme o banco emissor. No Pix ou boleto, o valor é
          devolvido em até 10 dias úteis.
        </p>
        <h2>Cancelamento antes do envio</h2>
        <p>Pedidos ainda não despachados podem ser cancelados a qualquer momento, com reembolso integral.</p>
        <a className="button button-dark" href={loja.whatsapp} target="_blank" rel="noopener noreferrer">
          Solicitar pelo WhatsApp
        </a>
      </>
    ),
  },
  privacidade: {
    titulo: "Sua privacidade",
    corpo: (
      <>
        <p>
          Esta política explica como a {loja.operacao} (CNPJ {loja.cnpj}), responsável pela Achados Direto, trata os seus dados
          pessoais, de acordo com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018).
        </p>
        <h2>Dados que coletamos</h2>
        <p>
          Ao fazer um pedido, coletamos nome, e-mail, telefone, CPF e endereço de entrega, informados por você no checkout. Os dados do
          cartão ou do pagamento são processados diretamente pela Shopify e pelo provedor de pagamento: a Achados Direto não armazena
          esses dados.
        </p>
        <p>
          Neste navegador, guardamos os seus favoritos e um identificador da sacola de compras, para que eles continuem aqui quando você
          voltar. Também podemos registrar dados técnicos de navegação, como páginas visitadas e tipo de dispositivo, para manter o site
          seguro e funcionando.
        </p>
        <h2>Para que usamos</h2>
        <p>
          Para processar e entregar os pedidos, enviar a confirmação e o rastreio, prestar atendimento, cumprir obrigações legais e
          fiscais e prevenir fraudes. Só enviamos novidades e ofertas por e-mail se você autorizar no checkout, e você pode cancelar a
          qualquer momento.
        </p>
        <h2>Com quem compartilhamos</h2>
        <p>
          Apenas com quem precisa dos dados para concluir o seu pedido: a Shopify (plataforma da loja e do checkout), o provedor de
          pagamento, as transportadoras e os fornecedores responsáveis pelo envio, além de autoridades, quando exigido por lei. Não
          vendemos os seus dados.
        </p>
        <h2>Seus direitos</h2>
        <p>
          Você pode pedir acesso, correção, portabilidade ou exclusão dos seus dados, ou revogar um consentimento, pelo e-mail <Email />.
          Alguns dados de pedidos precisam ser mantidos pelo prazo exigido pela legislação fiscal.
        </p>
        <h2>Dados guardados neste navegador</h2>
        <p>Você pode apagar agora os favoritos e a sacola salvos neste navegador:</p>
        <BotaoApagarDados />
      </>
    ),
  },
  atendimento: {
    titulo: "Estamos por perto.",
    corpo: (
      <>
        <p>
          A <strong>{loja.operacao}</strong> é responsável pela operação da Achados Direto.
        </p>
        <p>
          <strong>CNPJ:</strong> {loja.cnpj}
          <br />
          <strong>Cidade:</strong> {loja.cidade}
        </p>
        <div className="contact-options">
          <a className="button button-dark" href={loja.whatsapp} target="_blank" rel="noopener noreferrer">
            Conversar no WhatsApp
          </a>
          <a className="button button-outline" href={`tel:${loja.telefoneInternacional}`}>
            Ligar para a BTTIS
          </a>
        </div>
        <p>
          <strong>Telefone e WhatsApp:</strong> <Whats />
          <br />
          <strong>E-mail:</strong> <Email />
        </p>
        <p>
          Atendemos de segunda a sexta-feira, em horário comercial. Mensagens recebidas fora desse horário são respondidas no próximo
          dia útil.
        </p>
        <p>Para falar sobre um pedido existente, tenha o número do pedido em mãos e conte para a equipe como podemos ajudar.</p>
      </>
    ),
  },
};

export function generateStaticParams() {
  return Object.keys(paginas).map((pagina) => ({ pagina }));
}

export async function generateMetadata({ params }: PageProps<"/[pagina]">): Promise<Metadata> {
  const p = paginas[(await params).pagina];
  return { title: p?.titulo ?? "Página" };
}

export default async function PaginaInformativa({ params }: PageProps<"/[pagina]">) {
  const p = paginas[(await params).pagina];
  if (!p) notFound();

  return (
    <section id="info-view" className="container info-page">
      <nav className="breadcrumb" aria-label="Localização">
        <Link href="/">Início</Link>
        <span>/</span>
        <span id="info-breadcrumb">{p.titulo}</span>
      </nav>
      <div id="info-content">
        <p className="eyebrow">ACHADOS DIRETO · OPERAÇÃO BTTIS</p>
        <h1>{p.titulo}</h1>
        {p.corpo}
      </div>
    </section>
  );
}
