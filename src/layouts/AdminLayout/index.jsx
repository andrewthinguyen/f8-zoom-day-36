import { Outlet } from "react-router";
import styles from "./AdminLayout.module.css";
import Header from "./components/Header";
import AdminFooter from "./components/AdminFooter";

function AdminLayout() {
  return (
    <div className={styles.wrapper}>
      <Header />
      <div className={styles.container}>
        <Outlet />
      </div>
      <AdminFooter />
    </div>
  );
}

export default AdminLayout;
