"use client";

import { useEffect, useRef, useState } from "react";
import { I, Icone } from "./icone";
import { useLoja } from "./loja-provider";

/** Vinheta editorial sem áudio. Só toca quando a pessoa pede. */
export function Editorial() {
  const { avisar } = useLoja();
  const video = useRef<HTMLVideoElement>(null);
  const [pausado, setPausado] = useState(true);

  useEffect(() => {
    const pausar = () => {
      if (document.hidden) video.current?.pause();
    };
    document.addEventListener("visibilitychange", pausar);
    return () => document.removeEventListener("visibilitychange", pausar);
  }, []);

  async function alternar() {
    const v = video.current;
    if (!v) return;
    if (v.paused) {
      try {
        await v.play();
      } catch {
        avisar("Não foi possível reproduzir o vídeo. Tente novamente.");
      }
    } else v.pause();
  }

  return (
    <section className="editorial container" aria-labelledby="editorial-title">
      <div className="editorial-frame">
        <video
          ref={video}
          id="editorial-video"
          muted
          playsInline
          loop
          preload="none"
          poster="/assets/hero.webp"
          aria-label="Vinheta editorial ilustrativa da Achados Direto"
          onPlay={() => setPausado(false)}
          onPause={() => setPausado(true)}
        >
          <source src="/assets/editorial.mp4" type="video/mp4" />
        </video>
        <div className="editorial-overlay" />
        <div className="editorial-text">
          <p className="eyebrow">O UNIVERSO ACHADOS DIRETO</p>
          <h2 id="editorial-title">Vista a sua essência.</h2>
          <button className="video-control" id="video-toggle" onClick={alternar}>
            <span className="play-circle">{pausado ? <I nome="play" /> : <Icone nome="pause" />}</span>
            <span id="video-label">{pausado ? "Assistir ao editorial" : "Pausar editorial"}</span>
          </button>
        </div>
        <span className="editorial-caption">EDITORIAL ILUSTRATIVO</span>
      </div>
    </section>
  );
}
