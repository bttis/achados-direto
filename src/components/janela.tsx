"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** <dialog> nativo controlado pelo React: abre com showModal e fecha no clique fora. */
export function Janela({
  aberta,
  onFechar,
  className,
  id,
  aoAbrir,
  children,
}: {
  aberta: boolean;
  onFechar: () => void;
  className?: string;
  id?: string;
  aoAbrir?: (d: HTMLDialogElement) => void;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const abertaRef = useRef(aberta);

  useEffect(() => {
    abertaRef.current = aberta;
    const d = ref.current;
    if (!d) return;
    if (aberta && !d.open) {
      d.showModal();
      aoAbrir?.(d);
    }
    if (!aberta && d.open) d.close();
  }, [aberta, aoAbrir]);

  return (
    <dialog
      ref={ref}
      id={id}
      className={className}
      // Só avisa quando a pessoa fechou (Esc). Fechamento pelo estado já foi tratado.
      onClose={() => {
        if (abertaRef.current) onFechar();
      }}
      onClick={(e) => {
        const d = ref.current;
        if (!d || e.target !== d) return;
        const r = d.getBoundingClientRect();
        if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) onFechar();
      }}
    >
      {aberta ? children : null}
    </dialog>
  );
}
