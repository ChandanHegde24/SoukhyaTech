import React, { useEffect, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import MainLayout from '../components/layout/MainLayout';
import { routeDefinitions } from './routeDefinitions';

function PageRouteTracker() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
      return;
    }

    const targetId = hash.replace('#', '');
    let cancelled = false;
    let attempts = 0;
    let timerId;

    // Retry briefly so lazy-loaded route chunks finish mounting before scrolling to #anchor
    const tryScroll = () => {
      if (cancelled) return;
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
      if (attempts < 15) {
        attempts += 1;
        timerId = setTimeout(tryScroll, 80);
      }
    };

    timerId = setTimeout(tryScroll, 80);
    return () => {
      cancelled = true;
      clearTimeout(timerId);
    };
  }, [pathname, hash]);

  return null;
}

const AppRoutes = () => {
  return (
    <Router>
      <PageRouteTracker />
      <MainLayout>
        <Suspense fallback={<div className="page-route-fallback" style={{ minHeight: '100vh' }} aria-hidden="true" />}>
          <Routes>
            {routeDefinitions.map(({ path, Page }) => (
              <Route key={path} path={path} element={<Page />} />
            ))}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </MainLayout>
    </Router>
  );
};

export default AppRoutes;
