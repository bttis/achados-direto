"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { Icone } from "./icone";
import { useLoja } from "./loja-provider";

const TOTAL = 3;
const INTERVALO = 6500;

/** Os três banners da página inicial, com troca automática, pausa e gesto de arrastar. */
export function Destaques() {
  const { janela } = useLoja();
  const [indice, setIndice] = useState(0);
  const [tocando, setTocando] = useState(true);
  const [suspenso, setSuspenso] = useState(false);
  const toqueX = useRef(0);
  const janelaAberta = useRef(false);
  useEffect(() => {
    janelaAberta.current = janela !== null;
  }, [janela]);

  // Quem prefere menos movimento começa com os banners parados.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- matchMedia só existe no navegador
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) setTocando(false);
  }, []);

  // reinicio muda a cada troca manual, para recomeçar a contagem como no original.
  const [reinicio, setReinicio] = useState(0);
  useEffect(() => {
    if (!tocando || suspenso) return;
    const t = setInterval(() => {
      if (!document.hidden && !janelaAberta.current) setIndice((i) => (i + 1) % TOTAL);
    }, INTERVALO);
    return () => clearInterval(t);
  }, [tocando, suspenso, reinicio]);

  const mostrar = useCallback((i: number) => {
    setIndice(i);
    setReinicio((n) => n + 1);
  }, []);

  const slide = (i: number) => ({
    hidden: i !== indice,
    inert: i !== indice,
    className: i === indice ? "is-active" : "",
  });

  return (
    <section
      className="hero"
      aria-label="Destaques da Achados Direto"
      aria-roledescription="carrossel"
      onMouseEnter={() => setSuspenso(true)}
      onMouseLeave={() => setSuspenso(false)}
      onFocus={() => setSuspenso(true)}
      onBlur={() => setSuspenso(false)}
      onTouchStart={(e) => {
        toqueX.current = e.changedTouches[0].clientX;
      }}
      onTouchEnd={(e) => {
        const dx = e.changedTouches[0].clientX - toqueX.current;
        if (Math.abs(dx) > 55) mostrar((indice + (dx < 0 ? 1 : 2)) % TOTAL);
      }}
    >
      <article {...slide(0)} className={`slide ${slide(0).className}`} id="slide-0" aria-label="1 de 3: Seu estilo, sua essência">
        <img
          className="hero-image"
          src="/assets/hero.webp"
          alt="Editorial ilustrativo: alfaiataria clara e bolsa em tons de chocolate"
          width={1942}
          height={809}
          fetchPriority="high"
        />
        <div className="hero-shade" />
        <div className="hero-content container">
          <p className="eyebrow">SEU ESTILO. SUA ESSÊNCIA.</p>
          <h1>
            O extraordinário
            <br />
            no seu dia a dia.
          </h1>
          <p>Descubra peças que fazem parte de você.</p>
          <Link className="button button-white" href="/colecoes/todas">
            Explore as coleções
          </Link>
        </div>
      </article>
      <article {...slide(1)} className={`slide product-slide ${slide(1).className}`} id="slide-1" aria-label="2 de 3: Detalhes que ficam">
        <div className="product-slide-image">
          <img src="/assets/bolsa.webp" alt="Bolsa ilustrativa de linhas clássicas em tom chocolate" width={1254} height={1254} />
        </div>
        <div className="hero-content container">
          <p className="eyebrow">UM NOVO OLHAR PARA O CLÁSSICO</p>
          <h2>
            Detalhes
            <br /> que ficam.
          </h2>
          <p>Encontre sua próxima peça favorita.</p>
          <Link className="button button-dark" href="/colecoes/bolsas">
            Descubra as bolsas
          </Link>
        </div>
      </article>
      <article {...slide(2)} className={`slide product-slide sneaker-slide ${slide(2).className}`} id="slide-2" aria-label="3 de 3: Estilo em cada passo">
        <div className="product-slide-image">
          <img src="/assets/tenis.webp" alt="Tênis ilustrativo em tons claros e linhas minimalistas" width={1254} height={1254} />
        </div>
        <div className="hero-content container">
          <p className="eyebrow">ESSENCIAIS PARA A SUA ROTINA</p>
          <h2>
            Estilo em
            <br /> cada passo.
          </h2>
          <p>Novas possibilidades para acompanhar você.</p>
          <Link className="button button-dark" href="/colecoes/tenis">
            Explore os tênis
          </Link>
        </div>
      </article>
      <div className="hero-controls container">
        <div className="slide-dots" role="group" aria-label="Escolher destaque">
          {Array.from({ length: TOTAL }, (_, i) => (
            <button
              key={i}
              className={i === indice ? "active" : undefined}
              onClick={() => mostrar(i)}
              aria-label={`Destaque ${i + 1}`}
              aria-pressed={i === indice}
            />
          ))}
        </div>
        <button
          className="slider-pause"
          id="slider-pause"
          onClick={() => setTocando((t) => !t)}
          aria-label={tocando ? "Pausar banners automáticos" : "Reproduzir banners automáticos"}
        >
          <Icone nome={tocando ? "pause" : "play"} />
        </button>
      </div>
    </section>
  );
}
