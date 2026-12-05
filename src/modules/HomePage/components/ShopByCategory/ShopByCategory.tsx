import { CategoryCard } from '../../../../shared/CategoryCard';
import styles from './ShopByCategory.module.scss';

const categories = [
  {
    title: 'Mobile phones',
    modelsCount: 95,
    image: '/img/Phones.png',
  },
  {
    title: 'Tablets',
    modelsCount: 24,
    image: '/img/Tablets.png',
  },
  {
    title: 'Accessories',
    modelsCount: 100,
    image: '/img/Accessories.png',
  },
];

export const ShopByCategory = () => {
  return (
    <section className={styles.shopByCategory}>
      <h2 className={styles.sectionTitle}>Shop by category</h2>

      <div className={styles.categories}>
        {categories.map(category => (
          <CategoryCard
            key={category.title}
            title={category.title}
            modelsCount={category.modelsCount}
            image={category.image}
          />
        ))}
      </div>
    </section>
  );
};
