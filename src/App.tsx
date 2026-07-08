import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Routes, Route, useLocation } from "react-router-dom";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { BackToTop } from "@/components/layout/BackToTop";
import { Loader } from "@/components/layout/Loader";
import Home from "@/pages/Home";
import NotFound from "@/pages/NotFound";

/** Full site chrome (navbar/footer/utilities) wrapping the main page. */
function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ScrollProgress />
      <Navbar />
      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
      >
        {children}
      </motion.main>
      <Footer />
      <BackToTop />
    </>
  );
}

export default function App() {
  const location = useLocation();
  const [loading, setLoading] = useState(true);

  // Brief branded loading animation on first paint.
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 900);
    return () => clearTimeout(t);
  }, []);

  return (
    <>
      <AnimatePresence>{loading && <Loader />}</AnimatePresence>

      <Routes location={location} key={location.pathname}>
        <Route
          path="/"
          element={
            <SiteLayout>
              <Home />
            </SiteLayout>
          }
        />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}
