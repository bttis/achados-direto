"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { categorias } from "@/lib/loja";
import { I } from "./icone";
import { useLoja } from "./loja-provider";

export function Cabecalho() {
  const { abrir, janela, favoritos, carrinho } = useLoja();
  const router = useRouter();
  const qtdSacola = carrinho?.quantidadeTotal ?? 0;

  return (
    <header className="site-header">
      <div className="header-main container">
        <div className="header-left">
          <button
            className="icon-button mobile-menu"
            onClick={() => abrir({ tipo: "menu" })}
            aria-label="Abrir menu"
            aria-expanded={janela?.tipo === "menu"}
            aria-controls="menu-dialog"
          >
            <I nome="menu" />
          </button>
          <button className="search-trigger" onClick={() => abrir({ tipo: "busca" })} aria-label="Buscar no catálogo">
            <I nome="search" />
            <span>O que você procura?</span>
          </button>
        </div>
        <Link className="brand" href="/" aria-label="Achados Direto, página inicial">
          <span>
            ACHADOS <b>DIRETO</b>
          </span>
          <small>DA ORIGEM ATÉ VOCÊ</small>
        </Link>
        <div className="header-right">
          <button className="icon-button desktop-service" onClick={() => router.push("/atendimento")} aria-label="Atendimento">
            <I nome="headphones" />
          </button>
          <button className="icon-button" onClick={() => abrir({ tipo: "favoritos" })} aria-label="Ver favoritos">
            <I nome="heart" />
            <span className="count" hidden={!favoritos.length}>
              {favoritos.length}
            </span>
          </button>
          <button className="icon-button" onClick={() => abrir({ tipo: "sacola" })} aria-label="Abrir sacola">
            <I nome="bag" />
            <span className="count" hidden={!qtdSacola}>
              {qtdSacola}
            </span>
          </button>
        </div>
      </div>
      <nav className="desktop-nav container" aria-label="Coleções">
        {categorias.map((c) => (
          <Link key={c.handle} href={`/colecoes/${c.handle}`} className={c.handle === "promocoes" ? "gold-link" : undefined}>
            {c.menu ?? c.nome}
          </Link>
        ))}
      </nav>
    </header>
  );
}
