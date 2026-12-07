import type { MetadataRoute } from "next";
import { cacheLife, cacheTag } from "next/cache";
import { listarProdutos, TAG_CATALOGO } from "@/lib/catalogo";
import { categorias, loja } from "@/lib/loja";

// Páginas fixas, coleções e produtos. Renovado junto com o catálogo (webhook da Shopify).
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  "use cache";
  cacheLife("hours");
  cacheTag(TAG_CATALOGO);

  const fixas = ["", "/sobre-a-loja", "/envio", "/reembolso", "/privacidade", "/atendimento"];
  const produtos = await listarProdutos();
  return [
    ...fixas.map((p) => ({ url: `${loja.site}${p}` })),
    ...categorias.map((c) => ({ url: `${loja.site}/colecoes/${c.handle}` })),
    ...produtos.map((p) => ({ url: `${loja.site}/produtos/${p.handle}` })),
  ];
}
