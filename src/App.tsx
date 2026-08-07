import { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { CommercialProjects } from './components/CommercialProjects';
import { ProjectsPage } from './components/ProjectsPage';
import { TechFoundations } from './components/TechFoundations';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { CookieBanner } from './components/CookieBanner';
import { PrivacyModal } from './components/PrivacyModal';

export function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'projects'>('home');
  const [privacyModalOpen, setPrivacyModalOpen] = useState(false);

  // Sync state with browser URL & history
  useEffect(() => {
    const handleLocation = () => {
      const path = window.location.pathname;
      const hash = window.location.hash;
      if (path === '/projetos' || hash === '#todos-projetos') {
        setCurrentPage('projects');
      } else {
        setCurrentPage('home');
      }
    };

    handleLocation();
    window.addEventListener('popstate', handleLocation);
    return () => window.removeEventListener('popstate', handleLocation);
  }, []);

  const navigateToProjects = () => {
    setCurrentPage('projects');
    window.history.pushState(null, '', '#todos-projetos');
  };

  const navigateToHome = () => {
    setCurrentPage('home');
    window.history.pushState(null, '', window.location.pathname.replace(/\/projetos$/, '') || '/');
  };

  if (currentPage === 'projects') {
    return (
      <div className="min-h-screen bg-zinc-50 text-zinc-900 font-sans selection:bg-zinc-900 selection:text-white">
        <ProjectsPage onNavigateHome={navigateToHome} />

        {/* Footer & Modals */}
        <CookieBanner onOpenPrivacy={() => setPrivacyModalOpen(true)} />
        <PrivacyModal
          isOpen={privacyModalOpen}
          onClose={() => setPrivacyModalOpen(false)}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 font-sans selection:bg-zinc-900 selection:text-white">
      {/* Skip to Content for Accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-zinc-950 focus:text-white focus:font-bold focus:rounded-xl focus:shadow-2xl"
      >
        Pular para o conteúdo principal
      </a>

      {/* Main Header / Navigation */}
      <Navbar onOpenAllProjects={navigateToProjects} />

      {/* Main Content Areas - Clean, Direct & Concise */}
      <main id="main-content">
        <Hero />
        <About />
        <CommercialProjects onOpenProjectsPage={navigateToProjects} />
        <TechFoundations />
        <Contact />
      </main>

      {/* Footer */}
      <Footer onOpenPrivacy={() => setPrivacyModalOpen(true)} />

      {/* Non-intrusive Cookie Banner */}
      <CookieBanner onOpenPrivacy={() => setPrivacyModalOpen(true)} />

      {/* Privacy Policy LGPD Modal */}
      <PrivacyModal
        isOpen={privacyModalOpen}
        onClose={() => setPrivacyModalOpen(false)}
      />
    </div>
  );
}

export default App;
