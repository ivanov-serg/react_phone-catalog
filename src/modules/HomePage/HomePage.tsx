import styles from './HomePage.module.scss';
import { Banner } from './components/Banner';
import { NewModels } from './components/NewModels';
import { ShopByCategory } from './components/ShopByCategory';
import { HotPrices } from './components/HotPrices';

export const HomePage = () => {
  return (
    <main className={styles.homePage}>
      <h1 className={styles.title}>Welcome to Nice Gadgets store!</h1>

      <Banner />

      <NewModels />

      <ShopByCategory />
      <HotPrices />
    </main>
  );
};
