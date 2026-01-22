import { Outlet } from "react-router-dom";
import Nav from "./Nav";
import Footer from "./Footer";
import TopBar from "./TopBar";
import ScrollToTop from "../components/common/ScrollToTop";


const MainLayout = () => {
  return (
    <>
      <ScrollToTop /> {/* ✅ ADD THIS */}

      <header>
        <TopBar />
        <Nav />
      </header>

      <main>
        <Outlet />
      </main>

      <footer>
        <Footer />
      </footer>
    </>
  );
};

export default MainLayout;
