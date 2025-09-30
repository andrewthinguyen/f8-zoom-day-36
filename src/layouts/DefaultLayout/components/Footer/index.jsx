import styles from "./Footer.module.css";
import { Link } from "react-router";

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <p className={styles.title}>Đây là Footer</p>
        <span className={styles.subtitle}>
          Cảm ơn bạn đã ghé thăm trang web của chúng tôi.
        </span>
        <div className={styles.link}>
          <Link to="/privacy">Privacy</Link>
          <Link to="/contact">Contact</Link>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
