import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { DetalheProduto } from "@/components/detalhe-produto";
import { obterProduto } from "@/lib/catalogo";
import { urlImagem } from "@/lib/formato";

// Página própria de cada produto: abre por link direto, compartilhamento e Google.
// Dentro da loja, o clique no card abre o mesmo detalhe numa janela, como no layout.

export async function generateMetadata({ params }: PageProps<"/produtos/[handle]">): Promise<Metadata> {
  const p = await obterProduto((await params).handle);
  if (!p) return { title: "Produto" };
  return {
    title: p.titulo,
    description: p.descricao.slice(0, 160),
    openGraph: p.imagem ? { images: [{ url: urlImagem(p.imagem, 1200), alt: p.imagem.alt }] } : undefined,
  };
}

export default function PaginaProduto({ params }: PageProps<"/produtos/[handle]">) {
  return (
    <section className="container product-page">
      <Suspense fallback={<div className="product-detail" style={{ minHeight: 570 }} />}>
        <Conteudo params={params} />
      </Suspense>
    </section>
  );
}

async function Conteudo({ params }: Pick<PageProps<"/produtos/[handle]">, "params">) {
  const p = await obterProduto((await params).handle);
  if (!p) notFound();

  return (
    <>
      <nav className="breadcrumb" aria-label="Localização">
        <Link href="/">Início</Link>
        <span>/</span>
        <Link href="/colecoes/todas">Coleções</Link>
        <span>/</span>
        <span>{p.titulo}</span>
      </nav>
      <DetalheProduto produto={p} pagina />
    </>
  );
}
