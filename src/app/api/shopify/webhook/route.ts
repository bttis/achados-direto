import { createHmac, timingSafeEqual } from "node:crypto";
import { revalidateTag } from "next/cache";
import { TAG_CATALOGO } from "@/lib/catalogo";

// A Shopify chama este endereço quando um produto ou coleção muda.
// Assim o cache da loja é renovado sem esperar o prazo normal.
// Cadastre em: Shopify > Configurações > Notificações > Webhooks, apontando para
// https://SEU-DOMINIO/api/shopify/webhook com os tópicos de produtos e coleções.

const TOPICOS = new Set([
  "products/create",
  "products/update",
  "products/delete",
  "collections/create",
  "collections/update",
  "collections/delete",
  "inventory_levels/update",
]);

function assinaturaValida(corpo: string, assinatura: string | null) {
  const segredo = process.env.SHOPIFY_WEBHOOK_SECRET;
  if (!segredo || !assinatura) return false;
  const esperada = createHmac("sha256", segredo).update(corpo, "utf8").digest();
  const recebida = Buffer.from(assinatura, "base64");
  return recebida.length === esperada.length && timingSafeEqual(recebida, esperada);
}

export async function POST(request: Request) {
  const corpo = await request.text();
  if (!assinaturaValida(corpo, request.headers.get("x-shopify-hmac-sha256"))) {
    return new Response("Assinatura inválida", { status: 401 });
  }

  const topico = request.headers.get("x-shopify-topic") ?? "";
  if (TOPICOS.has(topico)) {
    revalidateTag(TAG_CATALOGO, "max");
  }
  return Response.json({ ok: true });
}
