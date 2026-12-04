import React, { useState, useEffect, useLayoutEffect } from 'react';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import AuditScanModal from './components/modals/AuditScanModal';
import ContactLeadModal from './components/modals/ContactLeadModal';
import WhatsAppFloat from './components/ui/WhatsAppFloat';
import HomePage from './pages/HomePage';
import CategoryPage from './pages/CategoryPage';
import TrainingComingSoonPage from './pages/TrainingComingSoonPage';
import { allCategoryScreens } from './data/digitalMarketingScreens';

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

  return (
    <div className="bg-[#F8F8F6] text-[#121212] font-sans antialiased min-h-screen relative">
      <Navbar
        currentPath={currentPath}
        onNavigate={navigate}
        onOpenContact={() => setContactModalOpen(true)}
      />

      <main key={currentPath} className="w-full relative kx-page-enter">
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
      </main>

      <Footer onNavigate={navigate} />

      <AuditScanModal
        isOpen={auditModalOpen}
        onClose={() => setAuditModalOpen(false)}
      />
      <ContactLeadModal
        isOpen={contactModalOpen}
        onClose={() => setContactModalOpen(false)}
      />
      <WhatsAppFloat />
    </div>
  );
}
