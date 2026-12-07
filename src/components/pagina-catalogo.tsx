import Link from "next/link";
import { categorias } from "@/lib/loja";
import type { Produto } from "@/lib/tipos";
import { ListaCatalogo } from "./pecas";

/** Página de coleção ou de busca, com a mesma estrutura do layout aprovado. */
export function PaginaCatalogo({
  titulo,
  migalha,
  descricao,
  produtos,
  ativa,
  busca = false,
  demonstracao,
}: {
  titulo: string;
  migalha: string;
  descricao: string;
  produtos: Produto[];
  ativa?: string;
  busca?: boolean;
  demonstracao: boolean;
}) {
  const filtros = categorias.map((c) => {
    const atual = c.handle === ativa && !busca;
    return (
      <Link key={c.handle} href={`/colecoes/${c.handle}`} className={atual ? "active" : undefined} aria-current={atual ? "page" : undefined}>
        {c.filtro ?? c.nome}
      </Link>
    );
  });

  return (
    <section id="catalog-view" className="container catalog-page" aria-labelledby="catalog-title">
      <nav className="breadcrumb" aria-label="Localização">
        <Link href="/">Início</Link>
        <span>/</span>
        <span id="breadcrumb-name">{migalha}</span>
      </nav>
      <p className="eyebrow">O UNIVERSO ACHADOS DIRETO</p>
      <h1 id="catalog-title">{titulo}</h1>
      <p id="catalog-description">{descricao}</p>
      {demonstracao && (
        <p className="preview-note">
          Imagens ilustrativas. As peças, os preços e a disponibilidade serão definidos no catálogo final.
        </p>
      )}
      <ListaCatalogo produtos={produtos} filtros={filtros} busca={busca} />
    </section>
  );
}
