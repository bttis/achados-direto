"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState, useTransition } from "react";
import { alterarQuantidade, carregarProduto, sugerirProdutos } from "@/app/acoes";
import { formatarPreco, urlImagem } from "@/lib/formato";
import { categorias } from "@/lib/loja";
import type { Produto, ResumoProduto } from "@/lib/tipos";
import { useAbrirProduto } from "./cartao-produto";
import { DetalheProduto } from "./detalhe-produto";
import { I, Icone } from "./icone";
import { Janela } from "./janela";
import { useLoja } from "./loja-provider";

export function Janelas() {
  return (
    <>
      <JanelaBusca />
      <JanelaMenu />
      <JanelaProduto />
      <JanelaSacola />
      <JanelaFavoritos />
    </>
  );
}

function Topo({ titulo, rotuloFechar }: { titulo: string; rotuloFechar: string }) {
  const { fechar } = useLoja();
  return (
    <div className="dialog-top">
      <h2>{titulo}</h2>
      <button className="icon-button" onClick={fechar} aria-label={rotuloFechar}>
        <I nome="close" />
      </button>
    </div>
  );
}

// ---------- Busca ----------

function JanelaBusca() {
  const { janela, fechar, demonstracao } = useLoja();
  const router = useRouter();
  const abrirProduto = useAbrirProduto();
  const [termo, setTermo] = useState("");
  const [resultados, setResultados] = useState<ResumoProduto[] | null>(null);
  const aberta = janela?.tipo === "busca";
  const focar = useCallback((d: HTMLDialogElement) => d.querySelector<HTMLInputElement>("#search-input")?.focus(), []);

  // Sugestões enquanto digita, com uma pequena espera para não chamar a Shopify a cada tecla.
  useEffect(() => {
    const q = termo.trim();
    if (!q) return;
    let valido = true;
    const t = setTimeout(() => {
      sugerirProdutos(q).then((r) => {
        if (valido) setResultados(r);
      });
    }, 200);
    return () => {
      valido = false;
      clearTimeout(t);
    };
  }, [termo]);

  const lista = termo.trim() ? resultados : null;

  return (
    <Janela id="search-dialog" className="search-dialog" aberta={aberta} onFechar={fechar} aoAbrir={focar}>
      <Topo titulo="Encontre seu próximo achado" rotuloFechar="Fechar busca" />
      <form
        id="search-form"
        onSubmit={(e) => {
          e.preventDefault();
          const q = termo.trim();
          if (!q) return;
          fechar();
          router.push(`/busca?q=${encodeURIComponent(q)}`);
        }}
      >
        <label className="search-input">
          <I nome="search" />
          <input
            id="search-input"
            type="search"
            autoComplete="off"
            placeholder="Busque tênis, bolsas, óculos…"
            aria-label="Buscar no catálogo"
            value={termo}
            onChange={(e) => setTermo(e.target.value)}
          />
        </label>
        <button className="button button-dark" type="submit">
          Buscar
        </button>
      </form>
      <p className="search-hint">Explore por categoria</p>
      <div className="quick-categories">
        {["tenis", "bolsas", "oculos", "relogios"].map((h) => (
          <Link key={h} href={`/colecoes/${h}`} onClick={fechar}>
            {categorias.find((c) => c.handle === h)?.nome}
          </Link>
        ))}
      </div>
      <div id="search-results" className="search-results" aria-live="polite">
        {lista &&
          (lista.length ? (
            lista.map((p) => (
              <a key={p.handle} className="search-result" href={`/produtos/${p.handle}`} onClick={(e) => abrirProduto(e, p.handle)}>
                {p.imagem && <img src={urlImagem(p.imagem, 160)} alt="" />}
                <span>
                  <strong>{p.titulo}</strong>
                  <small>{demonstracao ? `${p.rotulo} · Ilustrativo` : p.rotulo}</small>
                </span>
              </a>
            ))
          ) : (
            <p>Nenhuma peça encontrada. Experimente uma categoria como tênis ou bolsas.</p>
          ))}
      </div>
    </Janela>
  );
}

// ---------- Menu móvel ----------

function JanelaMenu() {
  const { janela, fechar, abrir } = useLoja();
  return (
    <Janela id="menu-dialog" className="drawer menu-drawer" aberta={janela?.tipo === "menu"} onFechar={fechar}>
      <Topo titulo="Explore a loja" rotuloFechar="Fechar menu" />
      <nav aria-label="Menu móvel">
        <button className="menu-search" onClick={() => abrir({ tipo: "busca" })}>
          Buscar na loja
        </button>
        <Link href="/" onClick={fechar}>
          Início
        </Link>
        {categorias.map((c) => (
          <Link key={c.handle} href={`/colecoes/${c.handle}`} onClick={fechar}>
            {c.menu ?? c.nome}
          </Link>
        ))}
        <Link href="/atendimento" onClick={fechar}>
          Atendimento
        </Link>
      </nav>
      <p className="menu-signature">DA ORIGEM ATÉ VOCÊ</p>
    </Janela>
  );
}

// ---------- Detalhe do produto ----------

function JanelaProduto() {
  const { janela, fechar } = useLoja();
  const aberta = janela?.tipo === "produto";
  const handle = janela?.tipo === "produto" ? janela.handle : null;
  const inicial = janela?.tipo === "produto" ? janela.produto : undefined;
  const [carregado, setCarregado] = useState<{ handle: string; produto: Produto | null } | null>(null);

  // Vindo dos favoritos ou da busca, só temos o handle: busca o produto completo.
  useEffect(() => {
    if (!handle || inicial) return;
    let valido = true;
    carregarProduto(handle).then((produto) => {
      if (valido) setCarregado({ handle, produto });
    });
    return () => {
      valido = false;
    };
  }, [handle, inicial]);

  const produto = inicial ?? (carregado?.handle === handle ? carregado.produto : undefined);

  return (
    <Janela className="product-dialog" aberta={aberta} onFechar={fechar}>
      <button className="icon-button dialog-close" onClick={fechar} aria-label="Fechar detalhes">
        <I nome="close" />
      </button>
      {produto ? (
        <DetalheProduto key={produto.handle} produto={produto} />
      ) : (
        <div className="empty-state">
          <p>{produto === null ? "Esta peça não está mais disponível." : "Carregando…"}</p>
        </div>
      )}
    </Janela>
  );
}

// ---------- Sacola ----------

function JanelaSacola() {
  const { janela, fechar, carrinho, definirCarrinho, avisar, demonstracao } = useLoja();
  const [pendente, iniciar] = useTransition();
  const linhas = carrinho?.linhas ?? [];

  function mudar(linhaId: string, quantidade: number) {
    iniciar(async () => {
      const r = await alterarQuantidade(linhaId, quantidade);
      if (r.erro) avisar(r.erro);
      else definirCarrinho(r.carrinho);
    });
  }

  return (
    <Janela id="bag-dialog" className="drawer" aberta={janela?.tipo === "sacola"} onFechar={fechar}>
      <Topo titulo="Sua sacola" rotuloFechar="Fechar sacola" />
      <div className="drawer-note">
        {demonstracao
          ? "Simulação do layout. Nenhuma compra ou cobrança será realizada."
          : "Frete, seguro, impostos e encargos incluídos no valor dos produtos."}
      </div>
      <div id="bag-items" aria-busy={pendente}>
        {linhas.length ? (
          linhas.map((l) => (
            <article key={l.id} className="drawer-item">
              {l.imagem ? <img src={urlImagem(l.imagem, 200)} alt={l.produtoTitulo} className={l.recorteRoupa ? "clothing" : undefined} /> : <span />}
              <div>
                <strong>{l.produtoTitulo}</strong>
                <p>
                  {[l.varianteTitulo, demonstracao ? "Ilustrativo" : formatarPreco(l.total)].filter(Boolean).join(" · ")}
                </p>
                <div className="quantity">
                  <button onClick={() => mudar(l.id, l.quantidade - 1)} disabled={pendente} aria-label={`Diminuir quantidade de ${l.produtoTitulo}`}>
                    −
                  </button>
                  <span>{l.quantidade}</span>
                  <button onClick={() => mudar(l.id, l.quantidade + 1)} disabled={pendente} aria-label={`Aumentar quantidade de ${l.produtoTitulo}`}>
                    +
                  </button>
                </div>
              </div>
              <button className="icon-button remove" onClick={() => mudar(l.id, 0)} disabled={pendente} aria-label={`Remover ${l.produtoTitulo}`}>
                <Icone nome="close" />
              </button>
            </article>
          ))
        ) : (
          <div className="empty-state">
            <Icone nome="bag" />
            <h2>Espaço para novos achados.</h2>
            <p>
              {demonstracao
                ? "Explore a seleção e teste a sacola nas páginas das peças."
                : "Explore a seleção e adicione suas peças favoritas."}
            </p>
          </div>
        )}
      </div>
      <div className="bag-bottom">
        {demonstracao || !carrinho?.checkoutUrl || !linhas.length ? (
          <p>
            {demonstracao
              ? "Os preços serão exibidos após o cadastro do catálogo definitivo."
              : "Frete, seguro, impostos e encargos já incluídos no preço."}
          </p>
        ) : (
          <>
            <div className="bag-subtotal">
              <span>Subtotal</span>
              <strong>{formatarPreco(carrinho.subtotal)}</strong>
            </div>
            <p>Frete, seguro, impostos e encargos já incluídos no preço.</p>
            <a className="button button-dark bag-checkout" href={carrinho.checkoutUrl}>
              Finalizar compra
            </a>
          </>
        )}
        <Link
          className={`button ${!demonstracao && linhas.length ? "button-outline" : "button-dark"}`}
          href="/colecoes/todas"
          onClick={fechar}
        >
          Continuar explorando
        </Link>
      </div>
    </Janela>
  );
}

// ---------- Favoritos ----------

function JanelaFavoritos() {
  const { janela, fechar, favoritos, alternarFavorito, demonstracao } = useLoja();
  const abrirProduto = useAbrirProduto();

  return (
    <Janela id="favorites-dialog" className="drawer" aberta={janela?.tipo === "favoritos"} onFechar={fechar}>
      <Topo titulo="Seus favoritos" rotuloFechar="Fechar favoritos" />
      <div id="favorites-items">
        {favoritos.length ? (
          favoritos.map((p) => (
            <article key={p.handle} className="drawer-item">
              <a className="product-open" href={`/produtos/${p.handle}`} onClick={(e) => abrirProduto(e, p.handle)} aria-label={`Ver ${p.titulo}`}>
                {p.imagem && <img src={urlImagem(p.imagem, 200)} alt={p.titulo} className={p.recorteRoupa ? "clothing" : undefined} />}
              </a>
              <div>
                <a className="product-title" href={`/produtos/${p.handle}`} onClick={(e) => abrirProduto(e, p.handle)}>
                  {p.titulo}
                </a>
                <p>{demonstracao || p.ilustrativo ? `${p.rotulo} · Ilustrativo` : p.rotulo}</p>
              </div>
              <button className="icon-button remove" onClick={() => alternarFavorito(p)} aria-label={`Remover ${p.titulo} dos favoritos`}>
                <Icone nome="close" />
              </button>
            </article>
          ))
        ) : (
          <div className="empty-state">
            <Icone nome="heart" />
            <h2>Guarde suas inspirações.</h2>
            <p>Toque no coração de uma peça para encontrá-la aqui.</p>
            <Link className="button button-dark" href="/colecoes/todas" onClick={fechar}>
              Explore a seleção
            </Link>
          </div>
        )}
      </div>
    </Janela>
  );
}
