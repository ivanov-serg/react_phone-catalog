import { useState } from 'react';
import styles from './Banner.module.scss';

const banners = [
  '/img/banner.png',
  '/img/banner-phones.png',
  '/img/banner-tablets.png',
  '/img/banner-accessories.png',
];

export const Banner = () => {
  const [activeSlide, setActiveSlide] = useState(0);

  const handleNext = () => {
    setActiveSlide(currentSlide => currentSlide + 1);
  };

  const handlePrev = () => {
    setActiveSlide(currentSlide => currentSlide - 1);
  };

  return (
    <section className={styles.banner}>
      <button
        className={styles.arrow}
        onClick={handlePrev}
        disabled={activeSlide === 0}
        aria-label="Previous slide"
      >
        <img src="/img/icons/chevron-left.svg" alt="" />
      </button>

      <div className={styles.bannerViewport}>
        <div
          className={styles.bannerTrack}
          style={{
            transform: `translateX(-${activeSlide * 100}%)`,
          }}
        >
          {banners.map((banner, index) => (
            <div className={styles.bannerSlide} key={banner}>
              <img src={banner} alt={`Banner ${index + 1}`} />
            </div>
          ))}
        </div>
      </div>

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
  );
};
