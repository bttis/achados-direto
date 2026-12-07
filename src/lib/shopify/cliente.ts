import "server-only";

const dominio = process.env.SHOPIFY_STORE_DOMAIN?.replace(/^https?:\/\//, "").replace(/\/$/, "");
const token = process.env.SHOPIFY_STOREFRONT_TOKEN;
const versao = process.env.SHOPIFY_API_VERSION || "2026-10";

/** Sem as variáveis da Shopify, a loja roda com o catálogo ilustrativo do layout. */
export const shopifyConfigurada = Boolean(dominio && token);

export class ErroShopify extends Error {}

type RespostaGraphQL<T> = { data?: T; errors?: { message: string }[] };

/**
 * Chamada à Storefront API. Roda só no servidor: o token nunca vai para o navegador.
 * O cache fica a cargo de "use cache" nas funções que chamam esta.
 */
export async function shopifyFetch<T>(query: string, variables: Record<string, unknown> = {}): Promise<T> {
  if (!shopifyConfigurada) throw new ErroShopify("Shopify não configurada. Preencha o arquivo .env.local.");

  const res = await fetch(`https://${dominio}/api/${versao}/graphql.json`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Shopify-Storefront-Access-Token": token!,
    },
    body: JSON.stringify({ query, variables }),
  });

  if (!res.ok) {
    throw new ErroShopify(`Shopify respondeu ${res.status} ${res.statusText}`);
  }

  const json = (await res.json()) as RespostaGraphQL<T>;
  if (json.errors?.length) {
    throw new ErroShopify(json.errors.map((e) => e.message).join("; "));
  }
  return json.data as T;
}
