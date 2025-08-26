import { http, HttpResponse } from 'msw';

const PRODUCTS_FIXTURE = [
  { id: 'gid://shopify/Product/1', title: 'Gingko Stars', handle: 'gingko-stars', priceRange: { minVariantPrice: { amount: '24.00', currencyCode: 'USD' } }, images: [{ url: '/images/gingko.png' }] },
  { id: 'gid://shopify/Product/2', title: 'Roses & Leaves', handle: 'roses-leaves', priceRange: { minVariantPrice: { amount: '28.00', currencyCode: 'USD' } }, images: [{ url: '/images/roses.png' }] },
];

export const handlers = [
  http.post('https://mock-shop.myshopify.com/api/2024-07/graphql.json', async ({ request }) => {
    const { query, variables } = await request.json() as { query: string; variables?: any };

    if (query.includes('query Products')) {
      return HttpResponse.json({ data: { products: { nodes: PRODUCTS_FIXTURE } } });
    }
    if (query.includes('query Product($handle: String!)')) {
      const product = PRODUCTS_FIXTURE.find(p => p.handle === variables?.handle);
      return HttpResponse.json({ data: { product } });
    }
    if (query.includes('mutation CartCreate')) {
      return HttpResponse.json({ data: { cartCreate: { cart: { id: 'gid://shopify/Cart/1', lines: [], cost: { subtotalAmount: { amount: '0.00', currencyCode: 'USD' } } } } } });
    }
    return HttpResponse.json({ data: {} });
  }),
];

