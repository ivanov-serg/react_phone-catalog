import styles from './Header.module.scss';
import { NavLink } from 'react-router-dom';

export const Header = () => {
  return (
    <header className={styles.header}>
      <a href="#/" className={styles.logo}>
        <img src="/img/icons/logo.svg" alt="Nice Gadgets" />
      </a>

      <nav className={styles.navigation}>
        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            isActive ? `${styles.link} ${styles.active}` : styles.link
          }
        >
          Home
        </NavLink>

        <NavLink
          to="/phones"
          className={({ isActive }) =>
            isActive ? `${styles.link} ${styles.active}` : styles.link
          }
        >
          Phones
        </NavLink>

        <NavLink
          to="/tablets"
          className={({ isActive }) =>
            isActive ? `${styles.link} ${styles.active}` : styles.link
          }
        >
          Tablets
        </NavLink>

        <NavLink
          to="/accessories"
          className={({ isActive }) =>
            isActive ? `${styles.link} ${styles.active}` : styles.link
          }
        >
          Accessories
        </NavLink>
      </nav>

      <div className={styles.search}>
        <span>Search...</span>
        <img src="/img/icons/search.svg" alt="" />
      </div>
      <div className={styles.actions}>
        <button type="button" aria-label="Favorites">
          <img src="/img/icons/heart.svg" alt="" />
        </button>

        <button type="button" aria-label="Cart">
          <img src="/img/icons/cart.svg" alt="" />
        </button>
      </div>

      <button type="button" className={styles.burger} aria-label="Open menu">
        <img src="/img/icons/menu.svg" alt="" />
      </button>
    </header>
  );
};
