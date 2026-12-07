import Link from "next/link";
import { preload } from "react-dom";
import { GradeProdutos } from "@/components/cartao-produto";
import { Destaques } from "@/components/destaques";
import { Editorial } from "@/components/editorial";
import { I } from "@/components/icone";
import { listarProdutos, modoDemonstracao } from "@/lib/catalogo";
import { loja } from "@/lib/loja";

const colecoes = [
  { handle: "tenis", nome: "Tênis", frase: "Para acompanhar você", img: "tenis.webp", alt: "Coleção de tênis — imagem ilustrativa" },
  { handle: "bolsas", nome: "Bolsas", frase: "Elegância em cada detalhe", img: "bolsa.webp", alt: "Coleção de bolsas — imagem ilustrativa" },
  { handle: "roupas", nome: "Roupas", frase: "Uma expressão de quem você é", img: "hero.webp", alt: "Coleção de roupas — editorial ilustrativo", roupa: true },
  { handle: "oculos", nome: "Óculos", frase: "Um novo ponto de vista", img: "oculos.webp", alt: "Coleção de óculos — imagem ilustrativa" },
  { handle: "relogios", nome: "Relógios", frase: "Seu tempo, seu estilo", img: "relogio.webp", alt: "Coleção de relógios — imagem ilustrativa" },
  { handle: "mochilas", nome: "Mochilas", frase: "Essenciais para ir além", img: "mochila.webp", alt: "Coleção de mochilas — imagem ilustrativa" },
  { handle: "malas", nome: "Malas", frase: "Para a sua próxima história", img: "mala.webp", alt: "Coleção de malas — imagem ilustrativa" },
];

export default async function Inicio() {
  preload("/assets/hero.webp", { as: "image", fetchPriority: "high" });
  const destaques = await listarProdutos(4);

  return (
    <div id="home-view">
      <Destaques />

      <section className="benefits container" aria-label="Informações de compra">
        <div>
          <I nome="truck" />
          <p>
            <strong>Frete incluído</strong>
            <span>Para todo o Brasil</span>
          </p>
        </div>
        <div>
          <I nome="shield" />
          <p>
            <strong>Preço completo</strong>
            <span>Seguro, impostos e encargos inclusos</span>
          </p>
        </div>
        <div>
          <I nome="box" />
          <p>
            <strong>Entrega acompanhada</strong>
            <span>Rastreio do envio até você</span>
          </p>
        </div>
        <div>
          <I nome="headphones" />
          <p>
            <strong>Atendimento próximo</strong>
            <span>Uma operação BTTIS</span>
          </p>
        </div>
      </section>

      <Editorial />

      <section className="collections container section-space" id="colecoes" aria-labelledby="collections-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow">ENCONTRE O QUE COMBINA COM VOCÊ</p>
            <h2 id="collections-title">Nossas coleções</h2>
          </div>
          <Link className="text-link" href="/colecoes/todas">
            Explore todas
          </Link>
        </div>
        <div className="category-grid">
          {colecoes.map((c) => (
            <Link key={c.handle} className="category" href={`/colecoes/${c.handle}`}>
              <div className={c.roupa ? "clothes-image" : undefined}>
                <img
                  src={`/assets/${c.img}`}
                  loading="lazy"
                  alt={c.alt}
                  width={c.roupa ? 1942 : 1254}
                  height={c.roupa ? 809 : 1254}
                />
              </div>
              <h3>{c.nome}</h3>
              <span>{c.frase}</span>
            </Link>
          ))}
          <Link className="category category-promo" href="/colecoes/promocoes">
            <div>
              <span className="promo-eyebrow">BOAS ESCOLHAS</span>
              <span className="promo-title">
                Achados
                <br />
                especiais.
              </span>
              <span className="promo-line" />
              <span className="promo-bottom">DESCUBRA A SELEÇÃO</span>
            </div>
            <h3>Promoções</h3>
            <span>Oportunidades para descobrir</span>
          </Link>
        </div>
      </section>

      <section className="new-arrivals container section-space" aria-labelledby="selection-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow">FORMAS, TEXTURAS E POSSIBILIDADES</p>
            <h2 id="selection-title">Sua próxima descoberta</h2>
          </div>
          <Link className="text-link" href="/colecoes/todas">
            Ver a seleção
          </Link>
        </div>
        {modoDemonstracao && (
          <p className="preview-note">Seleção ilustrativa para apresentação do layout. Catálogo e preços em preparação.</p>
        )}
        <GradeProdutos produtos={destaques} id="home-products" />
      </section>

      <section className="feature-pair container section-space" aria-label="Inspirações">
        <Link className="feature feature-bag" href="/colecoes/bolsas">
          <img src="/assets/bolsa.webp" alt="Bolsa ilustrativa chocolate" loading="lazy" />
          <div>
            <p className="eyebrow">PEÇAS QUE ACOMPANHAM</p>
            <h2>
              Menos excesso.
              <br />
              Mais presença.
            </h2>
            <span className="text-link">Encontre sua bolsa</span>
          </div>
        </Link>
        <Link className="feature feature-shoe" href="/colecoes/tenis">
          <img src="/assets/tenis.webp" alt="Tênis ilustrativo em tons claros" loading="lazy" />
          <div>
            <p className="eyebrow">O SEU PRÓXIMO PASSO</p>
            <h2>
              Simplesmente
              <br />
              essenciais.
            </h2>
            <span className="text-link">Explore os tênis</span>
          </div>
        </Link>
      </section>

      <section className="brand-story section-space" id="sobre">
        <div className="container story-inner">
          <div className="story-mark" aria-hidden="true">
            AD<span>ACHADOS DIRETO</span>
          </div>
          <div>
            <p className="eyebrow">MAIS PERTO DO SEU ESTILO</p>
            <h2>Da origem até você.</h2>
            <p>
              A Achados Direto reúne moda, calçados e acessórios para diferentes momentos da sua vida. Um espaço para descobrir,
              escolher com calma e encontrar o que combina com você.
            </p>
            <p>Com a BTTIS à frente da operação, nossa proposta é acompanhar cada etapa: da sua escolha à chegada do pedido.</p>
            <Link className="text-link light" href="/sobre-a-loja">
              Conheça a Achados Direto
            </Link>
          </div>
        </div>
      </section>

      <section className="service-preview container section-space">
        <div>
          <p className="eyebrow">PODE CONTAR COM A GENTE</p>
          <h2>
            Uma boa compra começa
            <br />
            com tranquilidade.
          </h2>
          <a className="text-link" href={`mailto:${loja.email}`}>
            Fale com a Achados Direto
          </a>
        </div>
        <div className="faq-list">
          <details>
            <summary>
              Como funciona a entrega?
              <I nome="plus" />
            </summary>
            <p>
              Para os itens com envio internacional, a previsão de entrega é de 15 a 30 dias úteis após a confirmação do pagamento,
              considerando o percurso completo. O prazo dos itens em estoque nacional será informado no anúncio.
            </p>
          </details>
          <details>
            <summary>
              O que está incluído no preço?
              <I nome="plus" />
            </summary>
            <p>
              O valor anunciado contempla o frete, o seguro do envio internacional, os impostos e os encargos. As condições completas
              serão apresentadas antes da confirmação da compra.
            </p>
          </details>
          <details>
            <summary>
              Quem cuida do meu pedido?
              <I nome="plus" />
            </summary>
            <p>
              A BTTIS é responsável pela operação da Achados Direto. Nosso WhatsApp é (33) 99847-9333 e nosso e-mail é
              achadosdiretobrasil@gmail.com.
            </p>
          </details>
        </div>
      </section>
    </div>
  );
}
