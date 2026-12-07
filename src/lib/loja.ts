// Dados fixos da loja: textos, contatos e coleções do layout aprovado.
// Edite aqui para mudar o que aparece no cabeçalho, no rodapé e nas coleções.

export const loja = {
  marca: "Achados Direto",
  site: "https://www.achadosdireto.com.br",
  slogan: "Da origem até você",
  operacao: "BTTIS",
  cnpj: "33.657.781/0001-40",
  telefone: "(33) 99847-9333",
  telefoneInternacional: "+5533998479333",
  whatsapp: "https://wa.me/5533998479333",
  email: "achadosdiretobrasil@gmail.com",
  entrega: "15 a 30 dias úteis",
  cidade: "Governador Valadares – MG",
} as const;

export type Categoria = {
  /** Handle da coleção na Shopify. "todas" lista todos os produtos. */
  handle: string;
  nome: string;
  /** Rótulo no menu do cabeçalho, quando diferente do nome. */
  menu?: string;
  /** Rótulo no filtro do catálogo, quando diferente do nome. */
  filtro?: string;
  descricao: string;
};

export const categorias: Categoria[] = [
  { handle: "todas", nome: "Todas as coleções", menu: "Novidades", filtro: "Todas", descricao: "Moda, calçados e acessórios. Descubra o que combina com você." },
  { handle: "tenis", nome: "Tênis", descricao: "Novas possibilidades para acompanhar cada passo." },
  { handle: "bolsas", nome: "Bolsas", descricao: "Linhas, texturas e detalhes que fazem parte do seu estilo." },
  { handle: "roupas", nome: "Roupas", descricao: "Uma expressão da sua essência em cada combinação." },
  { handle: "oculos", nome: "Óculos", descricao: "Escolha um novo ponto de vista." },
  { handle: "relogios", nome: "Relógios", descricao: "Seu tempo merece uma expressão própria." },
  { handle: "mochilas", nome: "Mochilas", descricao: "Essenciais para o seu próximo caminho." },
  { handle: "malas", nome: "Malas", descricao: "A sua próxima história começa aqui." },
  { handle: "promocoes", nome: "Promoções", descricao: "Este espaço reunirá as oportunidades da Achados Direto. A seleção será publicada com os preços e as condições de cada oferta." },
];

export function categoria(handle: string) {
  return categorias.find((c) => c.handle === handle);
}
