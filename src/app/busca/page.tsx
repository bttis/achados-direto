import type { Metadata } from "next";
import { Suspense } from "react";
import { PaginaCatalogo } from "@/components/pagina-catalogo";
import { buscarProdutos, modoDemonstracao } from "@/lib/catalogo";

export const metadata: Metadata = { title: "Busca" };

export default function Busca({ searchParams }: PageProps<"/busca">) {
  return (
    <Suspense fallback={<div className="container catalog-page" />}>
      <Resultados searchParams={searchParams} />
    </Suspense>
  );
}

async function Resultados({ searchParams }: Pick<PageProps<"/busca">, "searchParams">) {
  const q = (await searchParams).q;
  const termo = (Array.isArray(q) ? q[0] : q)?.trim().slice(0, 100) ?? "";
  const produtos = termo ? await buscarProdutos(termo) : [];

  return (
    <PaginaCatalogo
      titulo={termo ? `Resultados para “${termo}”` : "Busca"}
      migalha="Busca"
      descricao={
        modoDemonstracao
          ? "Encontre uma nova inspiração na nossa seleção ilustrativa."
          : "Encontre uma nova inspiração na nossa seleção."
      }
      produtos={produtos}
      busca
      demonstracao={modoDemonstracao}
    />
  );
}
