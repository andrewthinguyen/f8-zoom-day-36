import styles from "./AuthLayout.module.css";
import Header from "../components/Header";
import AuthSidebar from "./components/AuthSidebar";
import { Outlet } from "react-router";

function AuthLayout() {
  return (
    <div className={styles.wrapper}>
      <Header />
      <div className={styles.layout}>
        <AuthSidebar />
        <div className={styles.container}>
          <Outlet />
        </div>
      </div>
    </div>
  );
}

export default AuthLayout;
