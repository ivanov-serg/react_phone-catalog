import styles from './CategoryCard.module.scss';

type Props = {
  title: string;
  modelsCount: number;
  image: string;
};

export const CategoryCard = ({ title, modelsCount, image }: Props) => {
  return (
    <article className={styles.categoryCard}>
      <div className={styles.imageContainer}>
        <img className={styles.categoryImage} src={image} alt={title} />
      </div>

      <div className={styles.categoryInfo}>
        <h3 className={styles.categoryTitle}>{title}</h3>

        <p className={styles.modelsCount}>{modelsCount} models</p>
      </div>
    </article>
  );
};
