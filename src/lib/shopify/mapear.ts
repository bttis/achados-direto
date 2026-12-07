import type { Carrinho, Dinheiro, Imagem, Produto, ResumoProduto } from "../tipos";

// Tipos crus da Storefront API (só os campos que pedimos nas consultas).
type SImagem = { url: string; altText: string | null; width?: number; height?: number } | null;
type SDinheiro = { amount: string; currencyCode: string } | null;

export type SProduto = {
  handle: string;
  title: string;
  description: string;
  productType: string;
  availableForSale: boolean;
  featuredImage: SImagem;
  priceRange: { minVariantPrice: SDinheiro };
  compareAtPriceRange: { minVariantPrice: SDinheiro };
  options: { name: string; optionValues: { name: string }[] }[];
  variants: {
    nodes: {
      id: string;
      title: string;
      availableForSale: boolean;
      price: SDinheiro;
      compareAtPrice: SDinheiro;
      selectedOptions: { name: string; value: string }[];
      image: SImagem;
    }[];
  };
};

export type SCarrinho = {
  id: string;
  checkoutUrl: string;
  totalQuantity: number;
  cost: { subtotalAmount: SDinheiro };
  lines: {
    nodes: {
      id: string;
      quantity: number;
      cost: { totalAmount: SDinheiro };
      merchandise: {
        id: string;
        title: string;
        image: SImagem;
        product: { handle: string; title: string; productType: string; featuredImage: SImagem };
      };
    }[];
  };
};

function imagem(i: SImagem, alt: string): Imagem | null {
  if (!i) return null;
  return { url: i.url, alt: i.altText || alt, largura: i.width, altura: i.height };
}

function dinheiro(d: SDinheiro): Dinheiro | null {
  if (!d) return null;
  return { valor: Number(d.amount), moeda: d.currencyCode };
}

/** Preço "de" só aparece quando é maior que o preço atual. */
function comparativo(preco: Dinheiro | null, de: SDinheiro) {
  const d = dinheiro(de);
  return d && preco && d.valor > preco.valor ? d : null;
}

/** A Shopify chama de "Default Title" o produto sem variações. */
const semVariacao = (titulo: string) => titulo === "Default Title";

export function mapearProduto(p: SProduto): Produto {
  const preco = dinheiro(p.priceRange.minVariantPrice);
  const unico = p.variants.nodes.length === 1 && semVariacao(p.variants.nodes[0].title);
  return {
    handle: p.handle,
    titulo: p.title,
    descricao: p.description,
    rotulo: p.productType || "Achados",
    imagem: imagem(p.featuredImage, p.title),
    preco,
    precoComparativo: comparativo(preco, p.compareAtPriceRange.minVariantPrice),
    disponivel: p.availableForSale,
    opcoes: unico ? [] : p.options.map((o) => ({ nome: o.name, valores: o.optionValues.map((v) => v.name) })),
    variantes: p.variants.nodes.map((v) => {
      const vp = dinheiro(v.price);
      return {
        id: v.id,
        titulo: v.title,
        disponivel: v.availableForSale,
        preco: vp,
        precoComparativo: comparativo(vp, v.compareAtPrice),
        opcoes: v.selectedOptions.map((o) => ({ nome: o.name, valor: o.value })),
        imagem: imagem(v.image, p.title),
      };
    }),
  };
}

export function mapearResumo(p: { handle: string; title: string; productType: string; featuredImage: SImagem }): ResumoProduto {
  return { handle: p.handle, titulo: p.title, rotulo: p.productType || "Achados", imagem: imagem(p.featuredImage, p.title) };
}

export function mapearCarrinho(c: SCarrinho): Carrinho {
  return {
    id: c.id,
    checkoutUrl: c.checkoutUrl,
    quantidadeTotal: c.totalQuantity,
    subtotal: dinheiro(c.cost.subtotalAmount),
    demonstracao: false,
    linhas: c.lines.nodes.map((l) => ({
      id: l.id,
      quantidade: l.quantity,
      varianteId: l.merchandise.id,
      varianteTitulo: semVariacao(l.merchandise.title) ? "" : l.merchandise.title,
      produtoHandle: l.merchandise.product.handle,
      produtoTitulo: l.merchandise.product.title,
      rotulo: l.merchandise.product.productType,
      imagem: imagem(l.merchandise.image ?? l.merchandise.product.featuredImage, l.merchandise.product.title),
      total: dinheiro(l.cost.totalAmount),
    })),
  };
}
