import { NavLink } from "react-router";
import styles from "./Navigation.module.css";

const navBar = [
  {
    to: "/",
    title: "Home",
  },
  {
    to: "/about",
    title: "About",
  },
  {
    to: "/posts",
    title: "Posts",
  },
  {
    to: "/admin",
    title: "Admin",
  },
  {
    to: "/login",
    title: "Login",
  },
  {
    to: "/register",
    title: "Register",
  },
];

function Navigation() {
  return (
    <nav className={styles.nav}>
      <ul className={styles.navList}>
        {navBar.map((item) => (
          <li key={item.to} className={styles.navItem}>
            <NavLink
              className={({ isActive }) =>
                isActive ? `${styles.navLink} ${styles.active}` : styles.navLink
              }
              to={item.to}
              end={item.to === "/"}
            >
              {item.title}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default Navigation;
