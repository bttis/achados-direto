import "server-only";
import { cookies } from "next/headers";
import { produtosDemo } from "./demo";
import { ErroShopify, shopifyFetch, shopifyConfigurada } from "./shopify/cliente";
import { consultaCarrinho, mutacaoAdicionar, mutacaoAtualizar, mutacaoCriarCarrinho, mutacaoRemover } from "./shopify/consultas";
import { mapearCarrinho, type SCarrinho } from "./shopify/mapear";
import type { Carrinho } from "./tipos";

// A sacola vive na Shopify. O navegador guarda só o ID dela num cookie.
// Sem Shopify configurada, uma sacola de demonstração fica no próprio cookie.

const COOKIE = "ad-sacola";
const COOKIE_DEMO = "ad-sacola-demo";
const DURACAO = 60 * 60 * 24 * 14; // a Shopify mantém carrinhos inativos por cerca de 10 dias

const opcoesCookie = {
  httpOnly: true,
  sameSite: "lax" as const,
  secure: process.env.NODE_ENV === "production",
  path: "/",
  maxAge: DURACAO,
};

type Mutacao = { cart: SCarrinho | null; userErrors: { message: string }[] };

function resultado(m: Mutacao): Carrinho {
  if (m.userErrors.length) throw new ErroShopify(m.userErrors.map((e) => e.message).join(" "));
  if (!m.cart) throw new ErroShopify("A Shopify não devolveu a sacola.");
  return mapearCarrinho(m.cart);
}

export async function lerCarrinho(): Promise<Carrinho | null> {
  if (!shopifyConfigurada) return lerDemo();
  const id = (await cookies()).get(COOKIE)?.value;
  if (!id) return null;
  const data = await shopifyFetch<{ cart: SCarrinho | null }>(consultaCarrinho, { id });
  // Carrinho expirado ou já finalizado no checkout: começa um novo na próxima compra.
  if (!data.cart) return null;
  return mapearCarrinho(data.cart);
}

export async function adicionar(varianteId: string, quantidade = 1): Promise<Carrinho> {
  if (!shopifyConfigurada) return alterarDemo(varianteId, quantidade, true);
  const loja = await cookies();
  const linhas = [{ merchandiseId: varianteId, quantity: quantidade }];
  const atual = await lerCarrinho();

  if (atual) {
    const data = await shopifyFetch<{ cartLinesAdd: Mutacao }>(mutacaoAdicionar, { id: atual.id, linhas });
    return resultado(data.cartLinesAdd);
  }
  const data = await shopifyFetch<{ cartCreate: Mutacao }>(mutacaoCriarCarrinho, { linhas });
  const carrinho = resultado(data.cartCreate);
  loja.set(COOKIE, carrinho.id, opcoesCookie);
  return carrinho;
}

export async function atualizar(linhaId: string, quantidade: number): Promise<Carrinho | null> {
  if (!shopifyConfigurada) return alterarDemo(linhaId, quantidade, false);
  const id = (await cookies()).get(COOKIE)?.value;
  if (!id) return null;
  if (quantidade <= 0) {
    const data = await shopifyFetch<{ cartLinesRemove: Mutacao }>(mutacaoRemover, { id, linhas: [linhaId] });
    return resultado(data.cartLinesRemove);
  }
  const data = await shopifyFetch<{ cartLinesUpdate: Mutacao }>(mutacaoAtualizar, {
    id,
    linhas: [{ id: linhaId, quantity: quantidade }],
  });
  return resultado(data.cartLinesUpdate);
}

export async function esvaziar() {
  const loja = await cookies();
  loja.delete(COOKIE);
  loja.delete(COOKIE_DEMO);
}

// ---------- Sacola de demonstração ----------

type ItemDemo = { v: string; q: number };

async function itensDemo(): Promise<ItemDemo[]> {
  try {
    const bruto = JSON.parse((await cookies()).get(COOKIE_DEMO)?.value ?? "[]");
    return Array.isArray(bruto) ? bruto.filter((x) => typeof x?.v === "string" && Number.isInteger(x?.q) && x.q > 0) : [];
  } catch {
    return [];
  }
}

function montarDemo(itens: ItemDemo[]): Carrinho | null {
  const linhas = itens.flatMap((x) => {
    const p = produtosDemo.find((p) => p.variantes.some((v) => v.id === x.v));
    const v = p?.variantes.find((v) => v.id === x.v);
    if (!p || !v) return [];
    return [{
      id: v.id,
      quantidade: x.q,
      varianteId: v.id,
      varianteTitulo: v.titulo,
      produtoHandle: p.handle,
      produtoTitulo: p.titulo,
      rotulo: p.rotulo,
      imagem: p.imagem,
      total: null,
      recorteRoupa: p.recorteRoupa,
    }];
  });
  if (!linhas.length) return null;
  return {
    id: "demonstracao",
    checkoutUrl: null,
    quantidadeTotal: linhas.reduce((n, l) => n + l.quantidade, 0),
    subtotal: null,
    linhas,
    demonstracao: true,
  };
}

async function lerDemo() {
  return montarDemo(await itensDemo());
}

/** Limite de 20 unidades por item, como na sacola do layout aprovado. */
async function alterarDemo(varianteId: string, quantidade: number, somar: boolean): Promise<Carrinho> {
  const itens = await itensDemo();
  const item = itens.find((x) => x.v === varianteId);
  if (somar && item && item.q >= 20) throw new ErroShopify("Limite de 20 unidades na demonstração.");
  if (item) item.q = Math.min(20, somar ? item.q + quantidade : quantidade);
  else if (quantidade > 0) itens.push({ v: varianteId, q: Math.min(20, quantidade) });
  const restantes = itens.filter((x) => x.q > 0);
  (await cookies()).set(COOKIE_DEMO, JSON.stringify(restantes), opcoesCookie);
  return montarDemo(restantes) ?? { id: "demonstracao", checkoutUrl: null, quantidadeTotal: 0, subtotal: null, linhas: [], demonstracao: true };
}
