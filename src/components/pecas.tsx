"use client";

import Link from "next/link";
import { useState } from "react";
import { apagarSacola } from "@/app/acoes";
import type { Produto } from "@/lib/tipos";
import { GradeProdutos } from "./cartao-produto";
import { I } from "./icone";
import { useLoja } from "./loja-provider";

/** Aviso flutuante (toast). */
export function Aviso() {
  const { aviso, avisoVisivel } = useLoja();
  return (
    <div id="toast" className={`toast${avisoVisivel ? " visible" : ""}`} role="status" aria-live="polite">
      {aviso}
    </div>
  );
}

const ordenacoes = {
  featured: "Seleção em destaque",
  az: "Nome: A a Z",
  za: "Nome: Z a A",
} as const;

/** Lista do catálogo com ordenação, contagem e estado vazio. */
export function ListaCatalogo({
  produtos,
  filtros,
  busca,
}: {
  produtos: Produto[];
  filtros: React.ReactNode;
  busca: boolean;
}) {
  const { demonstracao } = useLoja();
  const [ordem, setOrdem] = useState<keyof typeof ordenacoes>("featured");

  const lista = [...produtos];
  if (ordem === "az") lista.sort((a, b) => a.titulo.localeCompare(b.titulo, "pt-BR"));
  if (ordem === "za") lista.sort((a, b) => b.titulo.localeCompare(a.titulo, "pt-BR"));

  const n = lista.length;
  const unidade = demonstracao ? (n === 1 ? "peça ilustrativa" : "peças ilustrativas") : n === 1 ? "peça" : "peças";

  return (
    <>
      <div className="catalog-controls">
        <div className="filter-chips" id="filter-chips">
          {filtros}
        </div>
        <label className="sort-label">
          Ordenar
          <select id="sort-select" value={ordem} onChange={(e) => setOrdem(e.target.value as keyof typeof ordenacoes)}>
            {Object.entries(ordenacoes).map(([v, t]) => (
              <option key={v} value={v}>
                {t}
              </option>
            ))}
          </select>
        </label>
      </div>
      <p id="catalog-count" className="catalog-count" aria-live="polite">
        {n} {unidade}
      </p>
      <GradeProdutos produtos={lista} id="catalog-products" />
      <div className="empty-state" id="catalog-empty" hidden={n > 0}>
        <I nome="search" />
        <h2>{busca ? "Não encontramos esse achado." : "Novos achados estão a caminho."}</h2>
        <p>
          {busca
            ? "Tente buscar por uma categoria, como tênis, bolsas ou óculos."
            : "Esta coleção está em preparação. Explore as outras categorias enquanto isso."}
        </p>
        <Link className="button button-dark" href="/colecoes/todas">
          Ver todas as coleções
        </Link>
      </div>
    </>
  );
}

/** Botão da página de privacidade que apaga favoritos e sacola deste navegador. */
export function BotaoApagarDados() {
  const { limparFavoritos, definirCarrinho, avisar } = useLoja();
  return (
    <button
      className="button button-outline"
      onClick={async () => {
        limparFavoritos();
        await apagarSacola();
        definirCarrinho(null);
        avisar("Favoritos e sacola apagados deste navegador.");
      }}
    >
      Apagar favoritos e sacola deste navegador
    </button>
  );
}
