import { useEffect, useState } from 'react';
import styles from './HomePage.module.scss';
import { ProductCard } from '../../shared/ProductCard';
import type { ProductItem } from '../../types/Product';

const banners = [
  '/img/banner.png',
  '/img/banner-tablets.png',
  '/img/banner-accessories.png',
];

export const HomePage = () => {
  const [activeSlide, setActiveSlide] = useState(0);

  const handleNext = () => {
    setActiveSlide(currentSlide => currentSlide + 1);
  };

  const handlePrev = () => {
    setActiveSlide(currentSlide => currentSlide - 1);
  };

  const [products, setProducts] = useState<ProductItem[]>([]);
  const [productStartIndex, setProductStartIndex] = useState(0);

  const handleNextProducts = () => {
    setProductStartIndex(current => current + 1);
  };

  const handlePrevProducts = () => {
    setProductStartIndex(current => current - 1);
  };

  useEffect(() => {
    fetch('/api/products.json')
      .then(response => response.json())
      .then(data => setProducts(data));
  }, []);

  return (
    <main className={styles.homePage}>
      <h1 className={styles.title}>Welcome to Nice Gadgets store!</h1>

      <section className={styles.banner}>
        <button
          className={styles.arrow}
          onClick={handlePrev}
          disabled={activeSlide === 0}
          aria-label="Previous slide"
        >
          <img src="/img/icons/chevron-left.svg" alt="" />
        </button>

        <img src={banners[activeSlide]} alt={`Banner ${activeSlide + 1}`} />

        <button
          className={styles.arrow}
          onClick={handleNext}
          disabled={activeSlide === banners.length - 1}
          aria-label="Next slide"
        >
          <img src="/img/icons/chevron-right.svg" alt="" />
        </button>

        <div className={styles.dots}>
          {banners.map((_, index) => (
            <button
              key={index}
              className={activeSlide === index ? styles.dotActive : styles.dot}
              onClick={() => setActiveSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
            >
              <span className={styles.dotMark} />
            </button>
          ))}
        </div>
      </section>
      <section className={styles.newModels}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Brand new models</h2>

          <div className={styles.sliderButtons}>
            <button
              className={styles.sliderArrow}
              onClick={handlePrevProducts}
              disabled={productStartIndex === 0}
              aria-label="Previous products"
            >
              <img src="/img/icons/chevron-left.svg" alt="" />
            </button>

            <button
              className={styles.sliderArrow}
              onClick={handleNextProducts}
              disabled={productStartIndex >= products.length - 4}
              aria-label="Next products"
            >
              <img src="/img/icons/chevron-right.svg" alt="" />
            </button>
          </div>
        </div>

        <div className={styles.productsGrid}>
          {products
            .slice(productStartIndex, productStartIndex + 4)
            .map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
        </div>
      </section>
    </main>
  );
};
