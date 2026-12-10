import React, { useState, useEffect, useLayoutEffect, lazy, Suspense } from 'react';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import HomePage from './pages/HomePage';
import { allCategoryScreens } from './data/digitalMarketingScreens';

const AuditScanModal = lazy(() => import('./components/modals/AuditScanModal'));
const ContactLeadModal = lazy(() => import('./components/modals/ContactLeadModal'));
const WhatsAppFloat = lazy(() => import('./components/ui/WhatsAppFloat'));
const CategoryPage = lazy(() => import('./pages/CategoryPage'));
const TrainingComingSoonPage = lazy(() => import('./pages/TrainingComingSoonPage'));

function normalizePath(pathname) {
  return pathname.replace(/\/+$/, '') || '/';
}

export default function App() {
  const [currentPath, setCurrentPath] = useState(() => normalizePath(window.location.pathname));
  const [auditModalOpen, setAuditModalOpen] = useState(false);
  const [contactModalOpen, setContactModalOpen] = useState(false);

  useEffect(() => {
    const onPopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useLayoutEffect(() => {
    if (!window.location.hash) {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    }
  }, [currentPath]);

  const navigate = (to) => {
    if (to.startsWith('#')) {
      const targetEl = document.getElementById(to.slice(1));
      targetEl?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }

    const [rawPath, hash] = to.split('#');
    const cleanPath = normalizePath(rawPath || '/');
    const isRouteChange = cleanPath !== currentPath;

    if (isRouteChange) {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      window.history.pushState({}, '', to);
      setCurrentPath(cleanPath);
    } else if (hash) {
      window.history.replaceState({}, '', to);
    }

    if (hash) {
      setTimeout(() => {
        const el = document.getElementById(hash);
        if (el) {
          el.scrollIntoView({
            behavior: isRouteChange ? 'instant' : 'smooth',
            block: 'center',
          });
        }
      }, isRouteChange ? 0 : 40);
    } else {
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: isRouteChange ? 'instant' : 'smooth',
      });
    }
  };

  const activeScreen = allCategoryScreens[currentPath];

  useEffect(() => {
    const defaultTitle = 'DigitoMedia — AI-Driven Digital Marketing Agency';
    const defaultDesc =
      'AI-Driven Performance Marketing Agency specializing in SEO, Social Media Marketing, PPC Ads, Web Design, Generative Engine Optimization (GEO), Answer Engine Optimization (AEO), and measurable business growth.';

    let pageTitle = defaultTitle;
    let pageDesc = defaultDesc;

    if (currentPath === '/training-internship') {
      pageTitle = 'Training & Internship | DigitoMedia';
      pageDesc =
        'Hands-on Digital Marketing, SEO, AI SEO, and Web Development training and internship programs at DigitoMedia.';
    } else if (activeScreen) {
      pageTitle = `${activeScreen.title || activeScreen.label || 'Services'} | DigitoMedia`;
      if (activeScreen.description) {
        pageDesc = activeScreen.description;
      }
    }

    document.title = pageTitle;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', pageDesc);

    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) {
      canonical.setAttribute(
        'href',
        `https://digitomedia.com${currentPath === '/' ? '/' : currentPath}`
      );
    }
  }, [currentPath, activeScreen]);

  return (
    <div className="bg-[#F8F8F6] text-[#121212] font-sans antialiased min-h-screen relative">
      <Navbar
        currentPath={currentPath}
        onNavigate={navigate}
        onOpenContact={() => setContactModalOpen(true)}
      />

      <main key={currentPath} className="w-full relative kx-page-enter">
        <Suspense fallback={<div className="min-h-[60vh]" />}>
          {currentPath === '/training-internship' ? (
            <TrainingComingSoonPage
              onNavigate={navigate}
              onOpenContact={() => setContactModalOpen(true)}
            />
          ) : activeScreen ? (
            <CategoryPage
              key={activeScreen.path}
              screen={activeScreen}
              onNavigate={navigate}
              onOpenContact={() => setContactModalOpen(true)}
            />
          ) : (
            <HomePage
              onNavigate={navigate}
              onOpenAudit={() => setAuditModalOpen(true)}
            />
          )}
        </Suspense>
      </main>

      <Footer onNavigate={navigate} />

      <Suspense fallback={null}>
        {auditModalOpen && (
          <AuditScanModal
            isOpen={auditModalOpen}
            onClose={() => setAuditModalOpen(false)}
          />
        )}
        {contactModalOpen && (
          <ContactLeadModal
            isOpen={contactModalOpen}
            onClose={() => setContactModalOpen(false)}
          />
        )}
        <WhatsAppFloat />
      </Suspense>
    </div>
  );
}
