"use client";

import type { MouseEvent } from "react";
import { formatarPreco, urlImagem } from "@/lib/formato";
import { resumir, type Produto } from "@/lib/tipos";
import { Icone } from "./icone";
import { useLoja } from "./loja-provider";

/** Clique normal abre o detalhe na janela, como no layout. Ctrl/Cmd+clique abre a página do produto. */
export function useAbrirProduto() {
  const { abrir } = useLoja();
  return (e: MouseEvent, handle: string, produto?: Produto) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    abrir({ tipo: "produto", handle, produto });
  };
}

export function Preco({ produto }: { produto: Pick<Produto, "preco" | "precoComparativo"> }) {
  return (
    <>
      {produto.precoComparativo && <s className="price-compare">{formatarPreco(produto.precoComparativo)}</s>}
      {formatarPreco(produto.preco)}
    </>
  );
}

export function CartaoProduto({ produto: p }: { produto: Produto }) {
  const { ehFavorito, alternarFavorito } = useLoja();
  const abrirProduto = useAbrirProduto();
  const salvo = ehFavorito(p.handle);
  const href = `/produtos/${p.handle}`;
  const abrir = (e: MouseEvent) => abrirProduto(e, p.handle, p);

  return (
    <article className="product-card">
      <div className="product-photo">
        <a className="product-open" href={href} onClick={abrir} aria-label={`Ver ${p.titulo}`}>
          {p.imagem && (
            <img
              src={urlImagem(p.imagem, 700)}
              alt={p.ilustrativo ? `${p.titulo} — peça ilustrativa` : p.imagem.alt}
              loading="lazy"
              width={p.imagem.largura ?? 1254}
              height={p.imagem.altura ?? 1254}
              className={p.recorteRoupa ? "clothing" : undefined}
            />
          )}
        </a>
        <button
          className={`product-favorite${salvo ? " is-saved" : ""}`}
          onClick={() => alternarFavorito(resumir(p))}
          aria-label={`${salvo ? "Remover dos" : "Adicionar aos"} favoritos: ${p.titulo}`}
          aria-pressed={salvo}
        >
          <Icone nome="heart" />
        </button>
      </div>
      <p className="product-category">{p.rotulo}</p>
      <a className="product-title" href={href} onClick={abrir}>
        {p.titulo}
      </a>
      <p className="product-meta">
        {p.ilustrativo ? "Apresentação ilustrativa" : !p.disponivel ? "Esgotado" : <Preco produto={p} />}
      </p>
      <a className="product-detail-link" href={href} onClick={abrir}>
        Conhecer a peça
      </a>
    </article>
  );
}

export function GradeProdutos({ produtos, id }: { produtos: Produto[]; id?: string }) {
  return (
    <div className="product-grid" id={id}>
      {produtos.map((p) => (
        <CartaoProduto key={p.handle} produto={p} />
      ))}
    </div>
  );
}
