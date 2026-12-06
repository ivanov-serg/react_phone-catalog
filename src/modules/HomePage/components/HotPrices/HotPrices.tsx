import { useCallback, useEffect, useRef, useState } from 'react';
import { ProductCard } from '../../../../shared/ProductCard';
import type { ProductItem } from '../../../../types/Product';
import styles from './HotPrices.module.scss';
import { getNewProducts } from '../../../../utils/getNewProducts';

export const HotPrices = () => {
  const [products, setProducts] = useState<ProductItem[]>([]);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  const sliderRef = useRef<HTMLDivElement>(null);

  const newProducts = getNewProducts(products);

  const hotProducts = products.filter(
    product =>
      product.price < product.fullPrice &&
      !newProducts.some(newProduct => newProduct.id === product.id),
  );

  const updateSliderButtons = useCallback(() => {
    const slider = sliderRef.current;

    if (!slider) {
      return;
    }

    setCanScrollPrev(slider.scrollLeft > 0);

    setCanScrollNext(
      slider.scrollLeft + slider.clientWidth < slider.scrollWidth - 1,
    );
  }, []);

  const handleNextProducts = () => {
    const slider = sliderRef.current;

    if (!slider) {
      return;
    }

    const slide = slider.querySelector<HTMLElement>('[class*="productSlide"]');

    if (!slide) {
      return;
    }

    slider.scrollBy({
      left: slide.offsetWidth + 16,
      behavior: 'smooth',
    });
  };

  const handlePrevProducts = () => {
    const slider = sliderRef.current;

    if (!slider) {
      return;
    }

    const slide = slider.querySelector<HTMLElement>('[class*="productSlide"]');

    if (!slide) {
      return;
    }

    slider.scrollBy({
      left: -(slide.offsetWidth + 16),
      behavior: 'smooth',
    });
  };

  useEffect(() => {
    fetch('/api/products.json')
      .then(response => response.json())
      .then(data => setProducts(data));
  }, []);

  useEffect(() => {
    const slider = sliderRef.current;

    if (!slider) {
      return;
    }

    slider.scrollLeft = 0;
    updateSliderButtons();
  }, [hotProducts.length, updateSliderButtons]);

  // return залишається нижче
  return (
    <section className={styles.hotPrices}>
      <div className={styles.sectionHeader}>
        <h2 className={styles.sectionTitle}>Hot prices</h2>

        <div className={styles.sliderButtons}>
          <button
            className={styles.sliderArrow}
            onClick={handlePrevProducts}
            disabled={!canScrollPrev}
            aria-label="Previous products"
          >
            <img src="/img/icons/chevron-left.svg" alt="" />
          </button>

          <button
            className={styles.sliderArrow}
            onClick={handleNextProducts}
            disabled={!canScrollNext}
            aria-label="Next products"
          >
            <img src="/img/icons/chevron-right.svg" alt="" />
          </button>
        </div>
      </div>

      <div
        className={styles.productsSlider}
        ref={sliderRef}
        onScroll={updateSliderButtons}
      >
        {' '}
        <div className={styles.productsTrack}>
          {hotProducts.map(product => (
            <div className={styles.productSlide} key={product.id}>
              <ProductCard product={product} variant="hotPrices" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
