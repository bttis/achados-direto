import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { BotaoApagarDados } from "@/components/pecas";
import { loja } from "@/lib/loja";

// Páginas institucionais, com os textos do layout aprovado.
// Atenção: os avisos de "prévia" precisam ser trocados pelas políticas definitivas antes de abrir as vendas.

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
        <p>A Achados Direto é uma loja de moda, calçados e acessórios, com operação sob responsabilidade da BTTIS, CNPJ {loja.cnpj}.</p>
        <p>
          Nosso espaço reúne diferentes categorias para facilitar a descoberta de peças e a escolha do que combina com cada pessoa. A
          proposta é apresentar as informações da compra com clareza e acompanhar o pedido até a entrega.
        </p>
        <h2>Uma relação próxima</h2>
        <p>
          Fale com a equipe pelo WhatsApp <Whats /> ou pelo e-mail <Email />.
        </p>
        <p className="info-note">
          Esta é uma prévia do layout. O catálogo apresentado é ilustrativo. O endereço, os horários de atendimento e as condições
          definitivas serão incluídos antes da abertura das compras.
        </p>
      </>
    ),
  },
  envio: {
    titulo: "Envio e entrega",
    corpo: (
      <>
        <p>
          Para produtos com envio internacional, a proposta da Achados Direto é uma previsão de entrega de{" "}
          <strong>15 a 30 dias úteis após a confirmação do pagamento</strong>, considerando a preparação e o percurso até o endereço
          informado.
        </p>
        <h2>O valor anunciado contempla</h2>
        <p>
          Frete, seguro do envio internacional, impostos e encargos. Essas condições serão exibidas na página do produto e no resumo da
          compra.
        </p>
        <h2>Acompanhamento do pedido</h2>
        <p>
          Assim que o código de rastreio estiver disponível, ele será encaminhado ao cliente. A operação BTTIS acompanhará o andamento do
          envio.
        </p>
        <h2>Estoque nacional</h2>
        <p>Itens disponíveis no Brasil terão essa informação e seu prazo específico na página do produto.</p>
        <p className="info-note">
          Resumo para avaliação do layout, baseado nas condições informadas para a loja. A política completa de frete e entrega será
          finalizada antes da abertura das compras.
        </p>
      </>
    ),
  },
  reembolso: {
    titulo: "Trocas e reembolsos",
    corpo: (
      <>
        <p>Este espaço receberá as condições de troca, devolução, cancelamento e reembolso da Achados Direto.</p>
        <p>
          A política será finalizada para a operação da BTTIS, com os canais de solicitação, etapas de atendimento e prazos
          correspondentes, antes da abertura das compras.
        </p>
        <p className="info-note">Esta prévia não recebe pedidos reais nem pagamentos.</p>
        <a className="button button-dark" href={`mailto:${loja.email}`}>
          Entrar em contato
        </a>
      </>
    ),
  },
  privacidade: {
    titulo: "Sua privacidade",
    corpo: (
      <>
        <p>
          Esta prévia utiliza o armazenamento local do seu navegador para lembrar os favoritos e os itens da sacola de demonstração.
          Esses dados não são enviados a um cadastro de clientes.
        </p>
        <p>
          O layout não solicita dados de pagamento e não contém formulário de cadastro. Ao abrir um link de e-mail, a mensagem será
          preparada no aplicativo de e-mail escolhido por você.
        </p>
        <h2>Política definitiva</h2>
        <p>
          A política completa de privacidade será preparada para a operação da BTTIS e para os serviços efetivamente utilizados na loja,
          antes da habilitação das compras.
        </p>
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
        <p>Para falar sobre um pedido existente, tenha o número do pedido em mãos e conte para a equipe como podemos ajudar.</p>
        <p className="info-note">
          O endereço e os horários de atendimento serão acrescentados na próxima etapa, junto com as condições completas do SAC.
        </p>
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
