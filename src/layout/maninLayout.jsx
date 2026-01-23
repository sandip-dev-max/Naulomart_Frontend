import { Outlet } from "react-router-dom";
import { useEffect, useRef } from "react";
import gsap from "gsap";

import Nav from "./Nav";
import Footer from "./Footer";
import TopBar from "./TopBar";
import ScrollToTop from "../components/common/ScrollToTop";

const MainLayout = () => {
  const topBarRef = useRef(null);
  const isVisible = useRef(true);

  useEffect(() => {
    const el = topBarRef.current;
    if (!el) return;

    const show = () => {
      if (isVisible.current) return;
      isVisible.current = true;

      gsap.to(el, {
        height: "auto",
        opacity: 1,
        duration: 0.3,
        ease: "power2.out",
        pointerEvents: "auto",
      });
    };

    const hide = () => {
      if (!isVisible.current) return;
      isVisible.current = false;

      gsap.to(el, {
        height: 0,
        opacity: 0,
        duration: 0.25,
        ease: "power2.inOut",
        pointerEvents: "none",
      });
    };

    const onScroll = () => {
      if (window.scrollY === 0) {
        show();
      } else {
        hide();
      }
    };
    onScroll();

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <ScrollToTop />

      <header className="sticky top-0 z-50 bg-white">
        <div ref={topBarRef} style={{ overflow: "hidden" }}>
          <TopBar />
        </div>

        <Nav />
      </header>

      <main className="min-h-screen">
        <Outlet />
      </main>

      <footer>
        <Footer />
      </footer>
    </>
  );
};

export default MainLayout;
