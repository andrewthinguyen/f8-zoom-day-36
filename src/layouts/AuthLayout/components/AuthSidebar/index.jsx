import { Link } from "react-router";
import styles from "./AuthSidebar.module.css";
function AuthSidebar() {
  return (
    <div className={styles.sidebar}>
      <Link to="/login">Đăng Nhập</Link>
      <Link to="/register">Đăng Ký</Link>
      <Link to="/forgot">Quên Mật Khẩu</Link>
    </div>
  );
}

export default AuthSidebar;
