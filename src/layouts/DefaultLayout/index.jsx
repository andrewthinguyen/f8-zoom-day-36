import Header from "../components/Header";
import Footer from "./components/Footer";
import styles from "./DefaultLayout.module.css";
import { Outlet } from "react-router";

function DefaultLayout() {
  return (
    <div className={styles.wrapper}>
      <Header />
      <div className={styles.container}>
        <Outlet />
      </div>
      <Footer />
    </div>
  );
}

export default DefaultLayout;
