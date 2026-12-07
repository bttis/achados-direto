"use client";

import { createContext, use, useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { obterSacola } from "@/app/acoes";
import type { Carrinho, Produto, ResumoProduto } from "@/lib/tipos";

// Estado do navegador: qual janela está aberta, aviso (toast), favoritos e sacola.

export type Janela =
  | { tipo: "menu" }
  | { tipo: "busca" }
  | { tipo: "sacola" }
  | { tipo: "favoritos" }
  | { tipo: "produto"; produto?: Produto; handle: string };

type Contexto = {
  demonstracao: boolean;
  janela: Janela | null;
  abrir: (j: Janela) => void;
  fechar: () => void;
  aviso: string;
  avisoVisivel: boolean;
  avisar: (mensagem: string) => void;
  favoritos: ResumoProduto[];
  ehFavorito: (handle: string) => boolean;
  alternarFavorito: (p: ResumoProduto) => void;
  limparFavoritos: () => void;
  carrinho: Carrinho | null;
  definirCarrinho: (c: Carrinho | null) => void;
};

const Ctx = createContext<Contexto | null>(null);

export function useLoja() {
  const c = use(Ctx);
  if (!c) throw new Error("useLoja fora do LojaProvider");
  return c;
}

const CHAVE_FAVORITOS = "ad-favorites";

function lerFavoritos(): ResumoProduto[] {
  try {
    const x = JSON.parse(localStorage.getItem(CHAVE_FAVORITOS) || "[]");
    // Formato antigo da prévia guardava só os IDs; ignora o que não for objeto.
    return Array.isArray(x) ? x.filter((p) => p && typeof p.handle === "string" && typeof p.titulo === "string") : [];
  } catch {
    return [];
  }
}

export function LojaProvider({ demonstracao, children }: { demonstracao: boolean; children: ReactNode }) {
  const [janela, setJanela] = useState<Janela | null>(null);
  const [aviso, setAviso] = useState("");
  const [avisoVisivel, setAvisoVisivel] = useState(false);
  const [favoritos, setFavoritos] = useState<ResumoProduto[]>([]);
  const [carrinho, setCarrinho] = useState<Carrinho | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  // Favoritos ficam no navegador; a sacola é buscada na Shopify ao abrir a loja.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- localStorage só existe no navegador
    setFavoritos(lerFavoritos());
    obterSacola().then((r) => setCarrinho(r.carrinho));
  }, []);

  const salvarFavoritos = useCallback((lista: ResumoProduto[]) => {
    setFavoritos(lista);
    try {
      localStorage.setItem(CHAVE_FAVORITOS, JSON.stringify(lista));
    } catch {}
  }, []);

  const avisar = useCallback((mensagem: string) => {
    setAviso(mensagem);
    setAvisoVisivel(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setAvisoVisivel(false), 3000);
  }, []);

  const alternarFavorito = useCallback(
    (p: ResumoProduto) => {
      const existe = favoritos.some((f) => f.handle === p.handle);
      salvarFavoritos(existe ? favoritos.filter((f) => f.handle !== p.handle) : [...favoritos, p]);
      avisar(existe ? "Peça removida dos favoritos." : "Peça salva nos seus favoritos.");
    },
    [favoritos, salvarFavoritos, avisar],
  );

  const fechar = useCallback(() => setJanela(null), []);

  // Voltar no navegador fecha a janela aberta, como a troca de página no layout original.
  useEffect(() => {
    window.addEventListener("popstate", fechar);
    return () => window.removeEventListener("popstate", fechar);
  }, [fechar]);

  useEffect(() => {
    document.body.classList.toggle("modal-open", janela !== null);
  }, [janela]);

  const valor = useMemo<Contexto>(
    () => ({
      demonstracao,
      janela,
      abrir: setJanela,
      fechar,
      aviso,
      avisoVisivel,
      avisar,
      favoritos,
      ehFavorito: (h) => favoritos.some((f) => f.handle === h),
      alternarFavorito,
      limparFavoritos: () => salvarFavoritos([]),
      carrinho,
      definirCarrinho: setCarrinho,
    }),
    [demonstracao, janela, fechar, aviso, avisoVisivel, avisar, favoritos, alternarFavorito, salvarFavoritos, carrinho],
  );

  return <Ctx value={valor}>{children}</Ctx>;
}
