# Achados Direto · loja (Next.js + Shopify)

A vitrine é em **Next.js**. A **Shopify** cuida do back-end: produtos, estoque, checkout, pagamento e pedidos.
O visual reproduz o layout aprovado em `Achados-Direto-Base44/`.

```bash
npm install
cp .env.example .env.local   # preencha as variáveis
npm run dev                  # http://localhost:3000
```

Sem as variáveis da Shopify, a loja abre em **modo demonstração**: mostra o catálogo ilustrativo e uma sacola simulada, igual ao layout aprovado.

## Como funciona

| O quê | Onde |
| --- | --- |
| Catálogo, coleções e busca | Storefront API, com cache (`src/lib/catalogo.ts`) |
| Sacola | Carrinho da Shopify; o navegador guarda só o ID num cookie (`src/lib/carrinho.ts`) |
| Pagamento e pedidos | Checkout da Shopify: o botão "Finalizar compra" leva para lá |
| Favoritos | No navegador (localStorage) |
| Atualização do cache | Webhook da Shopify em `/api/shopify/webhook` |
| Textos, contatos e coleções do menu | `src/lib/loja.ts` e `src/app/[pagina]/page.tsx` |
| Visual | `src/app/globals.css` (CSS do layout aprovado + complementos no final) |

## Configurar a Shopify

1. **Token:** instale o canal de vendas **Headless** e crie um storefront. Copie o *token de acesso público* da Storefront API para `SHOPIFY_STOREFRONT_TOKEN`.
2. **Coleções:** crie coleções com estes *handles* (o final do endereço da coleção): `tenis`, `bolsas`, `roupas`, `oculos`, `relogios`, `mochilas`, `malas` e `promocoes`. "Novidades" lista todos os produtos.
3. **Categoria no card:** preencha o *Tipo de produto* de cada item (ex.: "Tênis"). É o texto pequeno acima do nome.
4. **Variantes:** opções como Tamanho e Cor viram seletores no detalhe do produto.
5. **Webhooks (recomendado):** em Configurações > Notificações > Webhooks, crie webhooks para *criação, atualização e exclusão de produtos e de coleções*, apontando para `https://SEU-DOMINIO/api/shopify/webhook`. Copie a chave de assinatura para `SHOPIFY_WEBHOOK_SECRET`. Sem isso, as mudanças aparecem em até 1 hora.
6. **Checkout:** frete, pagamentos, impostos e políticas são configurados no Admin da Shopify.

## Antes de abrir as vendas

- Troque os textos de "prévia" nas páginas institucionais (`src/app/[pagina]/page.tsx`) pelas políticas definitivas.
- As fotos dos banners, das coleções e dos destaques da página inicial são as imagens ilustrativas do layout (`public/assets`). Troque-as pelas fotos reais.
- Defina `LOJA_PERMITIR_INDEXACAO=true` quando quiser aparecer no Google.

## Publicar

Funciona na Vercel ou em qualquer servidor Node 20.19+. Configure as mesmas variáveis do `.env.local` no painel da hospedagem.
