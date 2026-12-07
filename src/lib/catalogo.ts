import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { colecaoDemo, produtosDemo } from "./demo";
import { normalizar } from "./formato";
import { shopifyFetch, shopifyConfigurada } from "./shopify/cliente";
import { consultaBusca, consultaBuscaRapida, consultaColecao, consultaProduto, consultaProdutos } from "./shopify/consultas";
import { mapearProduto, mapearResumo, type SProduto } from "./shopify/mapear";
import { resumir, type Produto, type ResumoProduto } from "./tipos";

// Leitura do catálogo. Os resultados ficam em cache e são renovados quando a
// Shopify avisa uma mudança pelo webhook (ver app/api/shopify/webhook).

export const TAG_CATALOGO = "catalogo";
export const modoDemonstracao = !shopifyConfigurada;

const LIMITE = 100;

export async function listarProdutos(limite = LIMITE): Promise<Produto[]> {
  "use cache";
  cacheLife("hours");
  cacheTag(TAG_CATALOGO);

  if (modoDemonstracao) return produtosDemo.slice(0, limite);
  const data = await shopifyFetch<{ products: { nodes: SProduto[] } }>(consultaProdutos, {
    first: limite,
    sortKey: "CREATED_AT",
    reverse: true,
  });
  return data.products.nodes.map(mapearProduto);
}

/** Produtos de uma coleção. "todas" devolve o catálogo inteiro. null se a coleção não existe. */
export async function listarColecao(handle: string): Promise<{ titulo: string; descricao: string; produtos: Produto[] } | null> {
  "use cache";
  cacheLife("hours");
  cacheTag(TAG_CATALOGO);

  if (handle === "todas") return { titulo: "", descricao: "", produtos: await listarProdutos() };

  if (modoDemonstracao) {
    return { titulo: "", descricao: "", produtos: produtosDemo.filter((p) => colecaoDemo[p.handle] === handle) };
  }
  const data = await shopifyFetch<{ collection: { title: string; description: string; products: { nodes: SProduto[] } } | null }>(
    consultaColecao,
    { handle, first: LIMITE },
  );
  if (!data.collection) return null;
  return {
    titulo: data.collection.title,
    descricao: data.collection.description,
    produtos: data.collection.products.nodes.map(mapearProduto),
  };
}

export async function obterProduto(handle: string): Promise<Produto | null> {
  "use cache";
  cacheLife("hours");
  cacheTag(TAG_CATALOGO);

  if (modoDemonstracao) return produtosDemo.find((p) => p.handle === handle) ?? null;
  const data = await shopifyFetch<{ product: SProduto | null }>(consultaProduto, { handle });
  return data.product ? mapearProduto(data.product) : null;
}

export async function buscarProdutos(termo: string): Promise<Produto[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag(TAG_CATALOGO);

  if (modoDemonstracao) {
    const q = normalizar(termo);
    return produtosDemo.filter((p) => normalizar(`${p.titulo} ${p.rotulo} ${p.descricao}`).includes(q));
  }
  const data = await shopifyFetch<{ search: { nodes: SProduto[] } }>(consultaBusca, { termo, first: LIMITE });
  return data.search.nodes.map(mapearProduto);
}

/** Sugestões enquanto a pessoa digita na busca. */
export async function buscaRapida(termo: string): Promise<ResumoProduto[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag(TAG_CATALOGO);

  if (modoDemonstracao) {
    const q = normalizar(termo);
    return produtosDemo.filter((p) => normalizar(`${p.titulo} ${p.rotulo}`).includes(q)).map(resumir);
  }
  const data = await shopifyFetch<{ predictiveSearch: { products: Parameters<typeof mapearResumo>[0][] } }>(
    consultaBuscaRapida,
    { termo },
  );
  return data.predictiveSearch.products.map(mapearResumo);
}
