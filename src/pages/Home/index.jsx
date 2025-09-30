import { Link } from "react-router";
import styles from "./Home.module.css";

function Home() {
  return (
    <main className={styles.hero}>
      <div className={styles.inner}>
        <span className={styles.badge}>Chào mừng bạn đến với</span>
        <h1 className={styles.title}>Đây là Trang Chủ</h1>
        <p className={styles.subtitle}>
          Khám phá các tính năng mới nhất, bài viết nổi bật và thông tin hữu ích
          dành cho bạn.
        </p>
        <div className={styles.actions}>
          <Link to="/about" className={`${styles.button} ${styles.primary}`}>
            Tìm hiểu thêm
          </Link>
          <Link to="/contact" className={`${styles.button} ${styles.secondary}`}>
            Liên hệ
          </Link>
        </div>
      </div>
      <div className={styles.glow} aria-hidden="true" />
    </main>
  );
}

export default Home;
