export const PRODUCTS = /* GraphQL */ `
  query Products {
    products(first: 10) {
      nodes { id title handle priceRange { minVariantPrice { amount currencyCode } } images { url } }
    }
  }
`;

export const PRODUCT = /* GraphQL */ `
  query Product($handle: String!) {
    product(handle: $handle) {
      id title handle priceRange { minVariantPrice { amount currencyCode } } images { url }
    }
  }
`;

export const CART_CREATE = /* GraphQL */ `
  mutation CartCreate { cartCreate(input: {}) { cart { id } } }
`;

