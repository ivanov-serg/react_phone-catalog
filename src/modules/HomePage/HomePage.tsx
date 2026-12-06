import styles from './HomePage.module.scss';
import { Banner } from './components/Banner';
import { NewModels } from './components/NewModels';
import { ShopByCategory } from './components/ShopByCategory';
import { HotPrices } from './components/HotPrices';
import { Footer } from './components/Footer';

export const HomePage = () => {
  return (
    <div className={styles.page}>
      <main className={styles.homePage}>
        <h1 className={styles.title}>Welcome to Nice Gadgets store!</h1>

        <Banner />

        <div className={styles.sections}>
          <NewModels />
          <ShopByCategory />
          <HotPrices />
        </div>
      </main>

      <Footer />
    </div>
  );
};
