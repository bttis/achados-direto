"use client";

import { useId, useRef, useState, useTransition } from "react";
import { adicionarNaSacola } from "@/app/acoes";
import { urlImagem } from "@/lib/formato";
import { loja } from "@/lib/loja";
import { resumir, type Produto } from "@/lib/tipos";
import { Preco } from "./cartao-produto";
import { Icone } from "./icone";
import { useLoja } from "./loja-provider";

/** Opções com um só valor já vêm escolhidas, como no layout aprovado. */
function selecaoInicial(p: Produto) {
  return Object.fromEntries(p.opcoes.map((o) => [o.nome, o.valores.length === 1 ? o.valores[0] : ""]));
}

export function DetalheProduto({ produto: p, pagina = false }: { produto: Produto; pagina?: boolean }) {
  const { demonstracao, ehFavorito, alternarFavorito, definirCarrinho, abrir, avisar } = useLoja();
  const [selecao, setSelecao] = useState<Record<string, string>>(() => selecaoInicial(p));
  const [pendente, iniciar] = useTransition();
  const base = useId();
  const selects = useRef<(HTMLSelectElement | null)[]>([]);

  const variante =
    p.opcoes.length === 0
      ? p.variantes[0]
      : p.variantes.find((v) => v.opcoes.every((o) => selecao[o.nome] === o.valor));
  const salvo = ehFavorito(p.handle);
  const imagem = variante?.imagem ?? p.imagem;
  const precos = variante ?? p;
  const esgotado = variante ? !variante.disponivel : !p.disponivel;

  /** Valor esgotado considerando as outras opções já escolhidas. */
  function valorEsgotado(nome: string, valor: string) {
    if (p.ilustrativo) return false;
    return !p.variantes.some(
      (v) => v.disponivel && v.opcoes.every((o) => (o.nome === nome ? o.valor === valor : !selecao[o.nome] || selecao[o.nome] === o.valor)),
    );
  }

  function adicionar() {
    if (!variante) {
      const vazio = p.opcoes.findIndex((o) => !selecao[o.nome]);
      avisar(demonstracao ? "Selecione uma opção para testar a sacola." : "Selecione uma opção para continuar.");
      selects.current[vazio === -1 ? 0 : vazio]?.focus();
      return;
    }
    iniciar(async () => {
      const r = await adicionarNaSacola(variante.id);
      if (r.erro) {
        avisar(r.erro);
        return;
      }
      definirCarrinho(r.carrinho);
      abrir({ tipo: "sacola" });
      avisar(demonstracao ? "Adicionado à sacola de demonstração." : "Adicionado à sacola.");
    });
  }

  const Titulo = pagina ? "h1" : "h2";

  return (
    <div className="product-detail">
      <div className="detail-image">
        {imagem && (
          <img
            src={urlImagem(imagem, 1100)}
            alt={p.ilustrativo ? `${p.titulo} — imagem ilustrativa` : imagem.alt}
            className={p.recorteRoupa ? "clothing" : undefined}
          />
        )}
      </div>
      <div className="detail-content">
        <p className="eyebrow">{p.rotulo.toUpperCase()} · ACHADOS DIRETO</p>
        <Titulo>{p.titulo}</Titulo>
        {!p.ilustrativo && (
          <p className="detail-price">
            <Preco produto={precos} />
          </p>
        )}
        {p.descricao && <p>{p.descricao}</p>}
        {p.ilustrativo && (
          <p className="illustration-label">
            Peça ilustrativa para avaliação do layout. Imagem gerada por IA. Preço, material, medidas e disponibilidade serão
            cadastrados para o produto real.
          </p>
        )}
        {p.opcoes.map((o, i) => (
          <label key={o.nome} htmlFor={`${base}-${i}`}>
            {o.nome} {p.ilustrativo && <span>(demonstração)</span>}
            <select
              id={`${base}-${i}`}
              ref={(el) => {
                selects.current[i] = el;
              }}
              value={selecao[o.nome] ?? ""}
              onChange={(e) => setSelecao({ ...selecao, [o.nome]: e.target.value })}
            >
              {o.valores.length > 1 && <option value="">Selecione uma opção</option>}
              {o.valores.map((v) => (
                <option key={v} value={v}>
                  {v}
                  {valorEsgotado(o.nome, v) ? " — esgotado" : ""}
                </option>
              ))}
            </select>
          </label>
        ))}
        <button className="button button-dark" onClick={adicionar} disabled={pendente || esgotado}>
          {esgotado ? "Esgotado" : pendente ? "Adicionando…" : demonstracao ? "Testar a sacola" : "Adicionar à sacola"}
        </button>
        <button className="button button-outline" onClick={() => alternarFavorito(resumir(p))} aria-pressed={salvo}>
          {salvo ? "Remover dos favoritos" : "Salvar nos favoritos"}
        </button>
        <div className="detail-delivery">
          <Icone nome="truck" />
          <span>
            <strong>Entrega internacional: {loja.entrega}</strong>
            Após a confirmação do pagamento. Frete, seguro, impostos e encargos incluídos na proposta da loja.
          </span>
        </div>
      </div>
    </div>
  );
}
