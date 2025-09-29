import styles from './Navbar.module.css';

export default function Navbar() {
  return (
    <nav className={styles.navbar}>
      <h1 className={styles.logo}>React Meal</h1>
      <button className={styles.cartButton}>
        <span>🛒</span> Your Cart <span className={styles.cartCount}>0</span>
      </button>
    </nav>
  );
}
