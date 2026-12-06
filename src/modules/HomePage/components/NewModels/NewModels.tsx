import { useCallback, useEffect, useRef, useState } from 'react';
import { ProductCard } from '../../../../shared/ProductCard';
import type { ProductItem } from '../../../../types/Product';
import styles from './NewModels.module.scss';
import { getNewProducts } from '../../../../utils/getNewProducts';

export const NewModels = () => {
  const [products, setProducts] = useState<ProductItem[]>([]);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  const sliderRef = useRef<HTMLDivElement>(null);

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

  const newProducts = getNewProducts(products);

  useEffect(() => {
    const slider = sliderRef.current;

    if (!slider) {
      return;
    }

    slider.scrollLeft = 0;
    updateSliderButtons();
  }, [products, updateSliderButtons]);

  return (
    <section className={styles.newModels}>
      <div className={styles.sectionHeader}>
        <h2 className={styles.sectionTitle}>Brand new models</h2>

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
        <div className={styles.productsTrack}>
          {newProducts.map(product => (
            <div className={styles.productSlide} key={product.id}>
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
