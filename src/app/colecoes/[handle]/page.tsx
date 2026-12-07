import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PaginaCatalogo } from "@/components/pagina-catalogo";
import { listarColecao, modoDemonstracao } from "@/lib/catalogo";
import { categoria, categorias } from "@/lib/loja";

export function generateStaticParams() {
  return categorias.map((c) => ({ handle: c.handle }));
}

async function dados(handle: string) {
  const fixa = categoria(handle);
  const colecao = await listarColecao(handle);
  // Coleção do menu que ainda não existe na Shopify aparece vazia, como no layout.
  if (!colecao && !fixa) return null;
  return {
    titulo: fixa?.nome ?? colecao!.titulo,
    descricao: fixa?.descricao ?? colecao!.descricao,
    produtos: colecao?.produtos ?? [],
  };
}

export async function generateMetadata({ params }: PageProps<"/colecoes/[handle]">): Promise<Metadata> {
  const d = await dados((await params).handle);
  return { title: d?.titulo ?? "Coleção" };
}

export default async function Colecao({ params }: PageProps<"/colecoes/[handle]">) {
  const { handle } = await params;
  const d = await dados(handle);
  if (!d) notFound();

  return (
    <PaginaCatalogo
      titulo={d.titulo}
      migalha={d.titulo}
      descricao={d.descricao}
      produtos={d.produtos}
      ativa={handle}
      demonstracao={modoDemonstracao}
    />
  );
}
