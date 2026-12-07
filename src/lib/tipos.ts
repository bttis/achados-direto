export type Dinheiro = { valor: number; moeda: string };

export type Imagem = { url: string; alt: string; largura?: number; altura?: number };

export type Variante = {
  id: string;
  titulo: string;
  disponivel: boolean;
  preco: Dinheiro | null;
  precoComparativo: Dinheiro | null;
  opcoes: { nome: string; valor: string }[];
  imagem: Imagem | null;
};

export type Produto = {
  handle: string;
  titulo: string;
  descricao: string;
  /** Rótulo curto da categoria, ex.: "Tênis". Vem do "Tipo de produto" na Shopify. */
  rotulo: string;
  imagem: Imagem | null;
  preco: Dinheiro | null;
  precoComparativo: Dinheiro | null;
  disponivel: boolean;
  opcoes: { nome: string; valores: string[] }[];
  variantes: Variante[];
  /** Recorte da foto editorial de roupas, igual ao layout aprovado. */
  recorteRoupa?: boolean;
  /** Produto conceitual do modo demonstração. */
  ilustrativo?: boolean;
};

/** Dados mínimos de um produto, usados em favoritos e na busca rápida. */
export type ResumoProduto = Pick<Produto, "handle" | "titulo" | "rotulo" | "imagem" | "recorteRoupa" | "ilustrativo">;

export type LinhaCarrinho = {
  id: string;
  quantidade: number;
  varianteId: string;
  varianteTitulo: string;
  produtoHandle: string;
  produtoTitulo: string;
  rotulo: string;
  imagem: Imagem | null;
  total: Dinheiro | null;
  recorteRoupa?: boolean;
};

export type Carrinho = {
  id: string;
  checkoutUrl: string | null;
  quantidadeTotal: number;
  subtotal: Dinheiro | null;
  linhas: LinhaCarrinho[];
  demonstracao: boolean;
};

export function resumir(p: Produto): ResumoProduto {
  return { handle: p.handle, titulo: p.titulo, rotulo: p.rotulo, imagem: p.imagem, recorteRoupa: p.recorteRoupa, ilustrativo: p.ilustrativo };
}
