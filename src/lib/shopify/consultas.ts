// Consultas GraphQL da Storefront API.
// @inContext faz a Shopify devolver preços e textos para o Brasil, em português.

const imagem = `url altText width height`;
const dinheiro = `amount currencyCode`;

export const fragmentoProduto = /* GraphQL */ `
  fragment Produto on Product {
    handle
    title
    description
    productType
    availableForSale
    featuredImage { ${imagem} }
    priceRange { minVariantPrice { ${dinheiro} } }
    compareAtPriceRange { minVariantPrice { ${dinheiro} } }
    options { name optionValues { name } }
    variants(first: 100) {
      nodes {
        id
        title
        availableForSale
        price { ${dinheiro} }
        compareAtPrice { ${dinheiro} }
        selectedOptions { name value }
        image { ${imagem} }
      }
    }
  }
`;

export const consultaProdutos = /* GraphQL */ `
  query Produtos($first: Int!, $sortKey: ProductSortKeys, $reverse: Boolean)
  @inContext(country: BR, language: PT_BR) {
    products(first: $first, sortKey: $sortKey, reverse: $reverse) {
      nodes { ...Produto }
    }
  }
  ${fragmentoProduto}
`;

export const consultaColecao = /* GraphQL */ `
  query Colecao($handle: String!, $first: Int!)
  @inContext(country: BR, language: PT_BR) {
    collection(handle: $handle) {
      title
      description
      products(first: $first, sortKey: COLLECTION_DEFAULT) {
        nodes { ...Produto }
      }
    }
  }
  ${fragmentoProduto}
`;

export const consultaProduto = /* GraphQL */ `
  query Produto($handle: String!)
  @inContext(country: BR, language: PT_BR) {
    product(handle: $handle) { ...Produto }
  }
  ${fragmentoProduto}
`;

export const consultaBusca = /* GraphQL */ `
  query Busca($termo: String!, $first: Int!)
  @inContext(country: BR, language: PT_BR) {
    search(query: $termo, first: $first, types: [PRODUCT], unavailableProducts: LAST) {
      nodes { ... on Product { ...Produto } }
    }
  }
  ${fragmentoProduto}
`;

export const consultaBuscaRapida = /* GraphQL */ `
  query BuscaRapida($termo: String!)
  @inContext(country: BR, language: PT_BR) {
    predictiveSearch(query: $termo, limit: 6, types: [PRODUCT]) {
      products { handle title productType featuredImage { ${imagem} } }
    }
  }
`;

const fragmentoCarrinho = /* GraphQL */ `
  fragment Carrinho on Cart {
    id
    checkoutUrl
    totalQuantity
    cost { subtotalAmount { ${dinheiro} } }
    lines(first: 100) {
      nodes {
        id
        quantity
        cost { totalAmount { ${dinheiro} } }
        merchandise {
          ... on ProductVariant {
            id
            title
            image { ${imagem} }
            product { handle title productType featuredImage { ${imagem} } }
          }
        }
      }
    }
  }
`;

const erros = `userErrors { field message }`;

export const consultaCarrinho = /* GraphQL */ `
  query Carrinho($id: ID!) @inContext(country: BR, language: PT_BR) {
    cart(id: $id) { ...Carrinho }
  }
  ${fragmentoCarrinho}
`;

export const mutacaoCriarCarrinho = /* GraphQL */ `
  mutation CriarCarrinho($linhas: [CartLineInput!]) @inContext(country: BR, language: PT_BR) {
    cartCreate(input: { lines: $linhas, buyerIdentity: { countryCode: BR } }) {
      cart { ...Carrinho }
      ${erros}
    }
  }
  ${fragmentoCarrinho}
`;

export const mutacaoAdicionar = /* GraphQL */ `
  mutation Adicionar($id: ID!, $linhas: [CartLineInput!]!) @inContext(country: BR, language: PT_BR) {
    cartLinesAdd(cartId: $id, lines: $linhas) {
      cart { ...Carrinho }
      ${erros}
    }
  }
  ${fragmentoCarrinho}
`;

export const mutacaoAtualizar = /* GraphQL */ `
  mutation Atualizar($id: ID!, $linhas: [CartLineUpdateInput!]!) @inContext(country: BR, language: PT_BR) {
    cartLinesUpdate(cartId: $id, lines: $linhas) {
      cart { ...Carrinho }
      ${erros}
    }
  }
  ${fragmentoCarrinho}
`;

export const mutacaoRemover = /* GraphQL */ `
  mutation Remover($id: ID!, $linhas: [ID!]!) @inContext(country: BR, language: PT_BR) {
    cartLinesRemove(cartId: $id, lineIds: $linhas) {
      cart { ...Carrinho }
      ${erros}
    }
  }
  ${fragmentoCarrinho}
`;
