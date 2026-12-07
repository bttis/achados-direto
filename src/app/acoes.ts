"use server";

import * as catalogo from "@/lib/catalogo";
import * as sacola from "@/lib/carrinho";
import { ErroShopify } from "@/lib/shopify/cliente";
import type { Carrinho, Produto, ResumoProduto } from "@/lib/tipos";

// Funções chamadas pelo navegador. Toda conversa com a Shopify acontece aqui, no servidor.

type Resposta = { carrinho: Carrinho | null; erro?: string };

async function executar(fn: () => Promise<Carrinho | null>): Promise<Resposta> {
  try {
    return { carrinho: await fn() };
  } catch (e) {
    console.error("[sacola]", e);
    const erro = e instanceof ErroShopify && e.message ? e.message : "Não foi possível atualizar a sacola. Tente novamente.";
    return { carrinho: null, erro };
  }
}

export async function obterSacola(): Promise<Resposta> {
  return executar(() => sacola.lerCarrinho());
}

export async function adicionarNaSacola(varianteId: string): Promise<Resposta> {
  if (typeof varianteId !== "string" || !varianteId) return { carrinho: null, erro: "Selecione uma opção." };
  return executar(() => sacola.adicionar(varianteId, 1));
}

export async function alterarQuantidade(linhaId: string, quantidade: number): Promise<Resposta> {
  if (typeof linhaId !== "string" || !Number.isInteger(quantidade) || quantidade < 0 || quantidade > 99) {
    return { carrinho: null, erro: "Quantidade inválida." };
  }
  return executar(() => sacola.atualizar(linhaId, quantidade));
}

export async function apagarSacola(): Promise<void> {
  await sacola.esvaziar();
}

export async function carregarProduto(handle: string): Promise<Produto | null> {
  if (typeof handle !== "string" || handle.length > 255) return null;
  return catalogo.obterProduto(handle);
}

export async function sugerirProdutos(termo: string): Promise<ResumoProduto[]> {
  const q = typeof termo === "string" ? termo.trim().slice(0, 100) : "";
  if (!q) return [];
  try {
    return await catalogo.buscaRapida(q);
  } catch (e) {
    console.error("[busca]", e);
    return [];
  }
}
