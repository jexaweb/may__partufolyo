import { Suspense, useEffect, useRef } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Lenis from "lenis";
import Header from "../components/Header";
import Footer from "../components/Footer";
import BackToTop from "../components/BackToTop";

function PageLoader() {
  return (
    <div className="min-h-screen grid place-items-center">
      <span className="loading loading-ring loading-lg text-brand" />
    </div>
  );
}

function MainLayout() {
  const { pathname } = useLocation();
  const lenisRef = useRef(null);

  // Silliq scroll (Lenis). Animatsiyani kamaytirishni xohlovchilar uchun o'chiriladi.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ duration: 1.1, autoRaf: true });
    lenisRef.current = lenis;
    return () => {
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Sahifa almashganda tepaga qaytamiz
  useEffect(() => {
    if (lenisRef.current) lenisRef.current.scrollTo(0, { immediate: true });
    else window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] btn btn-sm"
      >
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Suspense fallback={<PageLoader />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}

export default MainLayout;
