import styles from './ProductCard.module.scss';
import type { ProductItem } from '../../types/Product';

type Props = {
  product: ProductItem;
  variant?: 'default' | 'hotPrices';
};

export const ProductCard = ({ product, variant = 'default' }: Props) => {
  return (
    <article
      className={`${styles.productCard} ${
        variant === 'hotPrices' ? styles.hotPrices : ''
      }`}
    >
      <img
        className={styles.productImage}
        src={product.image}
        alt={product.name}
      />

      <div className={styles.productTitle}>
        <p className={styles.title}>{product.name}</p>
      </div>

      <div className={styles.productPrice}>
        <p className={styles.currentPrice}>
          ${variant === 'hotPrices' ? product.price : product.fullPrice}
        </p>

        {variant === 'hotPrices' && (
          <p className={styles.oldPrice}>${product.fullPrice}</p>
        )}
      </div>

      <div className={styles.divider} />

      <div className={styles.specs}>
        <div className={styles.spec}>
          <p className={styles.specName}>Screen</p>
          <p className={styles.specValue}>{product.screen}</p>
        </div>

        <div className={styles.spec}>
          <p className={styles.specName}>Capacity</p>
          <p className={styles.specValue}>{product.capacity}</p>
        </div>

        <div className={styles.spec}>
          <p className={styles.specName}>RAM</p>
          <p className={styles.specValue}>{product.ram}</p>
        </div>
      </div>

      <div className={styles.buttons}>
        <button className={styles.addToCart}>Add to cart</button>

        <button
          className={styles.addToFavourites}
          aria-label="Add to favourites"
        >
          <img src="/img/icons/heart.svg" alt="" />
        </button>
      </div>
    </article>
  );
};
