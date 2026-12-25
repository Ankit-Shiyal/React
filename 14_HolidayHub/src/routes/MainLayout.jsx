import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import NavbarComponents from "../components/ui/Navbar";
import Footer from "../components/ui/Footer";

const MainLayout = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="hh-app-shell">
      <NavbarComponents />
      <main className="hh-main-content">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default MainLayout;
