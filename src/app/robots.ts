import type { MetadataRoute } from "next";
import { loja } from "@/lib/loja";

// Segue a mesma chave do layout: sem LOJA_PERMITIR_INDEXACAO=true, nada é indexado.
export default function robots(): MetadataRoute.Robots {
  if (process.env.LOJA_PERMITIR_INDEXACAO !== "true") {
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/busca"] },
    sitemap: `${loja.site}/sitemap.xml`,
  };
}
