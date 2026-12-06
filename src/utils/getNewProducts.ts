import type { ProductItem } from '../types/Product';

const categories = ['phones', 'tablets', 'accessories'] as const;

export const getNewProducts = (products: ProductItem[]) => {
  return categories.flatMap(category => {
    const categoryProducts = products.filter(
      product => product.category === category,
    );

    const latestYear = Math.max(
      ...categoryProducts.map(product => product.year),
    );

    return categoryProducts.filter(product => product.year === latestYear);
  });
};
