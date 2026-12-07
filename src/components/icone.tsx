// Ícones do layout aprovado, com os mesmos traços SVG.
const caminhos = {
  search: '<circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 5 5"/>',
  menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
  heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z"/>',
  bag: '<path d="M5 7h14l1 14H4L5 7Z"/><path d="M8 8V6a4 4 0 0 1 8 0v2"/>',
  headphones: '<path d="M3 13v-1a9 9 0 0 1 18 0v1M21 16v2a3 3 0 0 1-3 3h-4"/><rect x="2" y="11" width="4" height="7" rx="2"/><rect x="18" y="11" width="4" height="7" rx="2"/>',
  truck: '<path d="M1 4h13v13H1V4ZM14 9h4l4 4v4h-8"/><circle cx="5" cy="18" r="2"/><circle cx="18" cy="18" r="2"/><path d="M14 13h8"/>',
  shield: '<path d="m12 2 8 3v6c0 5-5 9-8 11-3-2-8-6-8-11V5l8-3Z"/><path d="m8 11 3 3 5-5"/>',
  box: '<path d="m12 2 9 5v10l-9 5-9-5V7l9-5ZM3 7l9 5 9-5M12 12v10M7.5 4.5l9 5v4"/>',
  play: '<path d="m8 4 12 8-12 8V4Z"/>',
  pause: '<path d="M8 4v16M16 4v16"/>',
  plus: '<path d="M12 4v16M4 12h16"/>',
  close: '<path d="m5 5 14 14M5 19 19 5"/>',
  chat: '<path d="M21 11.5A9 9 0 0 1 12 21a10 10 0 0 1-4-.9L3 21l.9-5A10 10 0 0 1 3 12a9 9 0 0 1 9-9 9 9 0 0 1 9 8.5Z"/><path d="M7 9h10M7 13h7"/>',
} as const;

export type NomeIcone = keyof typeof caminhos;

export function Icone({ nome }: { nome: NomeIcone }) {
  return (
    <svg
      className="icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: caminhos[nome] }}
    />
  );
}

/** Equivale ao <i data-icon> do layout original. */
export function I({ nome }: { nome: NomeIcone }) {
  return (
    <i data-icon={nome}>
      <Icone nome={nome} />
    </i>
  );
}
