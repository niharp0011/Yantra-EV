import React, { Suspense, lazy, useEffect, useState } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import WishlistDrawer from './components/WishlistDrawer';
import ToastContainer from './components/ToastContainer';
import DemoDisclaimerModal from './components/DemoDisclaimerModal';
import PageSkeleton from './components/PageSkeleton';
import HomePage from './pages/HomePage';

// Code-split inner routes with layout-matched skeleton fallback
const ScootersPage = lazy(() => import('./pages/ScootersPage'));
const ScooterDetailPage = lazy(() => import('./pages/ScooterDetailPage'));
const ComparePage = lazy(() => import('./pages/ComparePage'));
const TechnologyPage = lazy(() => import('./pages/TechnologyPage'));
const AccessoriesPage = lazy(() => import('./pages/AccessoriesPage'));
const TestRidePage = lazy(() => import('./pages/TestRidePage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const CheckoutPage = lazy(() => import('./pages/CheckoutPage'));
const OrdersPage = lazy(() => import('./pages/OrdersPage'));

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
}

const DEMO_MODAL_KEY = 'yantrashree_demo_modal_seen';

export default function App() {
  const [demoModalOpen, setDemoModalOpen] = useState(false);

  useEffect(() => {
    try {
      if (!sessionStorage.getItem(DEMO_MODAL_KEY)) {
        setDemoModalOpen(true);
      }
    } catch {
      setDemoModalOpen(true);
    }
  }, []);

  const closeDemoModal = () => {
    setDemoModalOpen(false);
    try {
      sessionStorage.setItem(DEMO_MODAL_KEY, '1');
    } catch {
      // ignore storage errors
    }
  };

  return (
    <div className="flex min-h-screen w-full flex-col overflow-x-clip bg-[#FCFBF9] text-[#1C1A17]">
      <ScrollToTop />
      <Navbar />
      <main className="flex-1">
        <Suspense fallback={<PageSkeleton />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/scooters" element={<ScootersPage />} />
            <Route path="/scooter/:slug" element={<ScooterDetailPage />} />
            <Route path="/accessories" element={<AccessoriesPage />} />
            <Route path="/technology" element={<TechnologyPage />} />
            <Route path="/compare" element={<ComparePage />} />
            <Route path="/test-ride" element={<TestRidePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/checkout" element={<CheckoutPage />} />
            <Route path="/orders" element={<OrdersPage />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </Suspense>
      </main>
      <Footer onOpenDemoInfo={() => setDemoModalOpen(true)} />
      <CartDrawer />
      <WishlistDrawer />
      <ToastContainer />
      <DemoDisclaimerModal open={demoModalOpen} onClose={closeDemoModal} />
    </div>
  );
}
