import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useEffect, Suspense, lazy } from 'react';
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/react";

// Lazy load pages for better performance on slow networks
const Home = lazy(() => import('./pages/Home'));
const Institucional = lazy(() => import('./pages/Institucional'));
const Privacidade = lazy(() => import('./pages/Privacidade'));

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    // We use setTimeout to ensure it happens after the new page is mounted,
    // and we temporarily remove smooth scrolling if it's set in CSS
    const html = document.documentElement;
    const originalScrollBehavior = getComputedStyle(html).scrollBehavior;
    html.style.scrollBehavior = 'auto';
    
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    
    // Restore smooth scrolling for normal anchor links
    setTimeout(() => {
      html.style.scrollBehavior = '';
    }, 10);
  }, [pathname]);

  return null;
}

// Fallback loader while downloading chunks
const PageLoader = () => (
  <div className="min-h-screen flex flex-col items-center justify-center bg-[#f7f5f4]">
    <div className="w-12 h-12 border-4 border-slate-200 border-t-[#eeac09] rounded-full animate-spin mb-4"></div>
    <p className="text-[#141515] font-bold text-lg">Carregando...</p>
  </div>
);

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/institucional" element={<Institucional />} />
          <Route path="/privacidade" element={<Privacidade />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
      <Analytics />
      <SpeedInsights />
    </Router>
  );
}

export default App;
