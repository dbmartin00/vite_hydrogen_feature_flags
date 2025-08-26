const API_URL = 'https://mock-shop.myshopify.com/api/2024-07/graphql.json';

export async function storefront<T>(query: string, variables?: Record<string, unknown>): Promise<T> {
  const res = await fetch(API_URL, {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-shopify-storefront-access-token': 'fake-token' },
    body: JSON.stringify({ query, variables }),
  });
  return res.json() as Promise<T>;
}

