import { HashRouter as Router, Routes, Route } from "react-router";
import Navigation from "../Navigation";
import DefaultLayout from "../../layouts/DefaultLayout";
import Home from "../../pages/Home";
import About from "../../pages/About";
import Posts from "../../pages/Posts";
import PostDetail from "../../pages/PostDetail";
import Contact from "../../pages/Contact";
import Privacy from "../../pages/Privacy";
import Settings from "../../pages/Settings";
import Users from "../../pages/Users";
import Dashboard from "../../pages/Dashboard";
import NotFound from "../../pages/NotFound";
//Sidebar
import AuthLayout from "../../layouts/AuthLayout";
import Login from "../../pages/Login";
import Register from "../../pages/Register";
//Admin
import AdminLayout from "../../layouts/AdminLayout";

import ScrollToTop from "../ScrollToTop";
function AppRoutes() {
  return (
    <Router>
      <ScrollToTop />
      <Navigation />
      <Routes>
        {/* Default Layout */}
        <Route element={<DefaultLayout />}>
          <Route index element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/posts" element={<Posts />} />
          <Route path="/posts/:id" element={<PostDetail />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy" element={<Privacy />} />
        </Route>
        {/* Sidebar Layout */}
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Route>
        {/* Admin Layout */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="users" element={<Users />} />
          <Route path="settings" element={<Settings />} />
        </Route>
        {/* No Layout */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
}

export default AppRoutes;
