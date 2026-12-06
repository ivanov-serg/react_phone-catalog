import styles from './Footer.module.scss';

export const Footer = () => {
  return (
    <footer className={styles.footer}>
      <a href="#/" className={styles.logo}>
        <img src="/img/icons/logo.svg" alt="Nice Gadgets" />
      </a>

      <nav className={styles.navigation}>
        <a href="https://github.com/" target="_blank" rel="noreferrer">
          Github
        </a>

        <a href="mailto:">Contacts</a>

        <a href="#rights">Rights</a>
      </nav>

      <a href="#top" className={styles.backToTop}>
        <span>Back to top</span>
        <span className={styles.sliderArrow}>
          <img src="/img/icons/chevron-up.svg" alt="" />
        </span>
      </a>
    </footer>
  );
};
