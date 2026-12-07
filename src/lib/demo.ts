import type { Produto } from "./tipos";

// Catálogo ilustrativo do layout aprovado (config/catalogo-ilustrativo.json).
// Usado só enquanto a Shopify não está configurada. Sem preços nem estoque reais.

const base = [
  { id: "tenis-essential", name: "Tênis Essential", label: "Tênis", image: "tenis.webp", description: "Linhas leves e tons neutros para inspirar combinações do dia a dia.", options: ["36", "37", "38", "39", "40", "41", "42", "43"], optionLabel: "Numeração" },
  { id: "bolsa-epure", name: "Bolsa Épure", label: "Bolsas", image: "bolsa.webp", description: "Uma inspiração de formas clássicas e tons profundos para compor o seu estilo.", options: ["Chocolate"], optionLabel: "Cor" },
  { id: "oculos-riviera", name: "Óculos Riviera", label: "Óculos", image: "oculos.webp", description: "Uma proposta de linhas marcantes, inspirada na leveza dos dias de sol.", options: ["Tartaruga"], optionLabel: "Cor" },
  { id: "relogio-tempo", name: "Relógio Tempo", label: "Relógios", image: "relogio.webp", description: "O encontro de formas essenciais e contrastes para os detalhes da sua rotina.", options: ["Prata / preto"], optionLabel: "Cor" },
  { id: "mochila-urban", name: "Mochila Urban", label: "Mochilas", image: "mochila.webp", description: "Uma inspiração urbana para acompanhar o trabalho, os passeios e os novos caminhos.", options: ["Preto"], optionLabel: "Cor" },
  { id: "mala-voyage", name: "Mala Voyage", label: "Malas", image: "mala.webp", description: "Design discreto para inspirar as suas próximas histórias e destinos.", options: ["Champanhe"], optionLabel: "Cor" },
  { id: "alfaiataria-essencial", name: "Alfaiataria Essencial", label: "Roupas", image: "hero.webp", description: "Tons claros, formas clássicas e uma nova maneira de vestir a sua essência.", options: ["P", "M", "G", "GG"], optionLabel: "Tamanho" },
];

/** Coleção de cada produto ilustrativo, pelo handle. */
export const colecaoDemo: Record<string, string> = {
  "tenis-essential": "tenis",
  "bolsa-epure": "bolsas",
  "oculos-riviera": "oculos",
  "relogio-tempo": "relogios",
  "mochila-urban": "mochilas",
  "mala-voyage": "malas",
  "alfaiataria-essencial": "roupas",
};

export const produtosDemo: Produto[] = base.map((p) => ({
  handle: p.id,
  titulo: p.name,
  descricao: p.description,
  rotulo: p.label,
  imagem: { url: `/assets/${p.image}`, alt: `${p.name} — peça ilustrativa`, largura: 1254, altura: 1254 },
  preco: null,
  precoComparativo: null,
  disponivel: true,
  opcoes: [{ nome: p.optionLabel, valores: p.options }],
  variantes: p.options.map((o) => ({
    id: `${p.id}:${o}`,
    titulo: o,
    disponivel: true,
    preco: null,
    precoComparativo: null,
    opcoes: [{ nome: p.optionLabel, valor: o }],
    imagem: null,
  })),
  recorteRoupa: p.id === "alfaiataria-essencial",
  ilustrativo: true,
}));
