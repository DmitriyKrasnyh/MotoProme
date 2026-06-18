import { useEffect, useState, lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { AppProvider, useApp } from './context/AppContext.jsx';
import ErrorBoundary from './components/ErrorBoundary.jsx';
import ScrollToTop from './components/ScrollToTop.jsx';
import Navbar from './components/Navbar/Navbar.jsx';
import Hero from './components/Hero/Hero.jsx';
import Stats from './components/Stats/Stats.jsx';
import Catalog from './components/Catalog/Catalog.jsx';
import Calculator from './components/Calculator/Calculator.jsx';
import CTA from './components/CTA/CTA.jsx';
import Brands from './components/Brands/Brands.jsx';
import Footer from './components/Footer/Footer.jsx';
import FloatChat from './components/FloatChat/FloatChat.jsx';
import CompareBar from './components/CompareBar/CompareBar.jsx';
import HowItWorks from './components/HowItWorks/HowItWorks.jsx';
import Testimonials from './components/Testimonials/Testimonials.jsx';
import CookieBanner from './components/CookieBanner/CookieBanner.jsx';

const TradeIn = lazy(() => import('./components/TradeIn/TradeIn.jsx'));
const Insurance = lazy(() => import('./components/Insurance/Insurance.jsx'));
const RecentlyViewed = lazy(() => import('./components/RecentlyViewed/RecentlyViewed.jsx'));

const DetailModal = lazy(() => import('./components/modals/DetailModal.jsx'));
const CompareModal = lazy(() => import('./components/modals/CompareModal.jsx'));
const ApplicationModal = lazy(() => import('./components/modals/ApplicationModal.jsx'));
const TestDriveModal = lazy(() => import('./components/modals/TestDriveModal.jsx'));
const BikePage = lazy(() => import('./pages/BikePage.jsx'));
const PrivacyPage = lazy(() => import('./pages/PrivacyPage.jsx'));
const TermsPage = lazy(() => import('./pages/TermsPage.jsx'));
const AdminLoginPage = lazy(() => import('./pages/AdminLoginPage.jsx'));
const AdminPage = lazy(() => import('./pages/AdminPage.jsx'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage.jsx'));
const BrandPage = lazy(() => import('./pages/BrandPage.jsx'));
const BlogPage = lazy(() => import('./pages/BlogPage.jsx'));
const BlogPostPage = lazy(() => import('./pages/BlogPostPage.jsx'));

function HomePage() {
  const { closeDetail, closeCompareModal, closeApp, loading, error } = useApp();
  const [testDriveOpen, setTestDriveOpen] = useState(false);

  useEffect(() => {
    function onKeyDown(e) {
      if (e.key !== 'Escape') return;
      closeDetail();
      closeCompareModal();
      closeApp();
    }
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [closeDetail, closeCompareModal, closeApp]);

  if (loading) {
    return <div style={{ padding: 48, textAlign: 'center' }}>Загрузка…</div>;
  }

  if (error) {
    return <div style={{ padding: 48, textAlign: 'center', color: 'var(--red)' }}>Ошибка загрузки: {error}</div>;
  }

  return (
    <>
      <Helmet>
        <link rel="canonical" href="https://motoprime.ru/" />
        <script type="application/ld+json">{JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'LocalBusiness',
          name: 'MOTO PRIME',
          description: 'Находим мотоциклы на аукционах и у частных продавцов. Экономия 15–30% vs дилерские цены.',
          address: {
            '@type': 'PostalAddress',
            streetAddress: 'ул. Мотоциклетная, 1',
            addressLocality: 'Москва',
            addressCountry: 'RU'
          },
          telephone: '+7 (495) 123-45-67',
          email: 'info@motoprime.ru',
          openingHours: 'Mo-Su 09:00-21:00',
          priceRange: '₽₽',
          image: '/favicon.svg'
        })}</script>
      </Helmet>
      <Navbar />
      <Hero />
      <Stats />
      <HowItWorks onTestDrive={() => setTestDriveOpen(true)} />
      <Testimonials />
      <Catalog />
      <Calculator />
      <Suspense fallback={null}><TradeIn /></Suspense>
      <Suspense fallback={null}><Insurance /></Suspense>
      <CTA />
      <Suspense fallback={null}><RecentlyViewed /></Suspense>
      <Brands />
      <Footer />
      <FloatChat />
      <CompareBar />
      <Suspense fallback={null}>
        <DetailModal />
        <CompareModal />
        <ApplicationModal />
        <TestDriveModal open={testDriveOpen} onClose={() => setTestDriveOpen(false)} />
      </Suspense>
      <CookieBanner />
    </>
  );
}

function BikePageWrapper() {
  const { closeApp } = useApp();

  useEffect(() => {
    function onKeyDown(e) {
      if (e.key === 'Escape') closeApp();
    }
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [closeApp]);

  return (
    <>
      <BikePage />
      <FloatChat />
      <CompareBar />
      <Suspense fallback={null}>
        <ApplicationModal />
      </Suspense>
      <CookieBanner />
    </>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <AppProvider>
        <BrowserRouter>
          <ScrollToTop />
          <Suspense fallback={<div style={{ minHeight: '100vh', background: 'var(--bg)' }} />}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/bikes/:id" element={<BikePageWrapper />} />
              <Route path="/privacy" element={<><PrivacyPage /><CookieBanner /></>} />
              <Route path="/terms" element={<><TermsPage /><CookieBanner /></>} />
              <Route path="/admin/login" element={<AdminLoginPage />} />
              <Route path="/brands/:brand" element={<BrandPage />} />
              <Route path="/blog" element={<BlogPage />} />
              <Route path="/blog/:slug" element={<BlogPostPage />} />
              <Route path="/admin" element={<AdminPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Suspense>
        </BrowserRouter>
      </AppProvider>
    </ErrorBoundary>
  );
}
