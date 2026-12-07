import Link from "next/link";
import { I } from "@/components/icone";

export default function NaoEncontrado() {
  return (
    <section className="container catalog-page">
      <div className="empty-state">
        <I nome="search" />
        <h2>Não encontramos esta página.</h2>
        <p>O endereço pode ter mudado. Explore as coleções enquanto isso.</p>
        <Link className="button button-dark" href="/colecoes/todas">
          Ver todas as coleções
        </Link>
      </div>
    </section>
  );
}
