import type { Dinheiro, Imagem } from "./tipos";

export function formatarPreco(d: Dinheiro | null | undefined) {
  if (!d) return "";
  return new Intl.NumberFormat("pt-BR", { style: "currency", currency: d.moeda }).format(d.valor);
}

/** Remove acentos e caixa para buscas, como no layout aprovado. */
export function normalizar(s: string) {
  return s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
}

/** URL da imagem no tamanho pedido. O CDN da Shopify redimensiona pelo parâmetro width. */
export function urlImagem(img: Imagem | null | undefined, largura: number) {
  if (!img) return "";
  if (!img.url.startsWith("https://cdn.shopify.com/")) return img.url;
  const u = new URL(img.url);
  u.searchParams.set("width", String(largura));
  return u.toString();
}
