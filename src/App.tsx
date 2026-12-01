import { lazy, Suspense, useEffect } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { AppLayout } from "./components/app/AppLayout";
import Home from "./pages/Home";

const Markets = lazy(() => import("./pages/Markets"));
const MarketDetail = lazy(() => import("./pages/MarketDetail"));
const Proposals = lazy(() => import("./pages/Proposals"));
const Stocks = lazy(() => import("./pages/Stocks"));
const Social = lazy(() => import("./pages/Social"));
const Live = lazy(() => import("./pages/Live"));
const Docs = lazy(() => import("./pages/Docs"));
const NotFound = lazy(() => import("./pages/NotFound"));

function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const t = setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: "smooth" }), 80);
      return () => clearTimeout(t);
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

const Fallback = () => <div className="min-h-[70vh]" />;
const app = (el: JSX.Element) => (
  <AppLayout>
    <Suspense fallback={<Fallback />}>{el}</Suspense>
  </AppLayout>
);

export default function App() {
  return (
    <>
      <ScrollManager />
      <Routes>
        <Route
          path="/"
          element={
            <div className="flex min-h-screen flex-col">
              <Navbar />
              <main className="flex-1">
                <Home />
              </main>
              <Footer />
            </div>
          }
        />
        <Route path="/markets" element={app(<Markets />)} />
        <Route path="/market/:id" element={app(<MarketDetail />)} />
        <Route path="/proposals" element={app(<Proposals />)} />
        <Route path="/create" element={<Navigate to="/proposals?create=1" replace />} />
        <Route path="/stocks" element={app(<Stocks />)} />
        <Route path="/social" element={app(<Social />)} />
        <Route path="/leaderboard" element={<Navigate to="/social" replace />} />
        <Route path="/live" element={app(<Live />)} />
        <Route path="/docs" element={app(<Docs />)} />
        <Route path="*" element={app(<NotFound />)} />
      </Routes>
    </>
  );
}
