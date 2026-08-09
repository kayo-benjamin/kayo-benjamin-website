import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { CommercialProjects } from './components/CommercialProjects';
import { ProjectsPage } from './components/ProjectsPage';
import { TechFoundations } from './components/TechFoundations';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { CookieBanner } from './components/CookieBanner';
import { CookiePreferencesModal } from './components/CookiePreferencesModal';
import { PrivacyModal } from './components/PrivacyModal';
import { usePortfolio } from './hooks/usePortfolio';

const LoadingScreen = () => (
  <main className="min-h-screen grid place-items-center bg-zinc-50 px-4" aria-busy="true">
    <div className="text-center space-y-3">
      <span className="mx-auto block h-8 w-8 rounded-full border-4 border-zinc-200 border-t-zinc-950 animate-spin" aria-hidden="true" />
      <p className="text-sm font-medium text-zinc-600">Carregando portfólio…</p>
    </div>
  </main>
);

const ErrorScreen = ({ onRetry }: { onRetry: () => void }) => (
  <main className="min-h-screen grid place-items-center bg-zinc-50 px-4">
    <div className="max-w-md rounded-2xl border border-zinc-200 bg-white p-6 text-center shadow-sm space-y-3">
      <h1 className="text-xl font-bold text-zinc-950">Não foi possível carregar o portfólio</h1>
      <p className="text-sm text-zinc-600">Tente novamente em alguns instantes.</p>
      <button type="button" onClick={onRetry} className="rounded-xl bg-zinc-950 px-4 py-2 text-sm font-bold text-white hover:bg-zinc-800">
        Tentar novamente
      </button>
    </div>
  </main>
);

export function App() {
  const { data, loading, error, retry } = usePortfolio();
  const [currentPage, setCurrentPage] = useState<'home' | 'projects'>('home');
  const [privacyModalOpen, setPrivacyModalOpen] = useState(false);
  const [cookiePreferencesOpen, setCookiePreferencesOpen] = useState(false);

  useEffect(() => {
    const handleLocation = () => {
      setCurrentPage(window.location.hash === '#todos-projetos' ? 'projects' : 'home');
    };

    handleLocation();
    window.addEventListener('popstate', handleLocation);
    window.addEventListener('hashchange', handleLocation);
    return () => {
      window.removeEventListener('popstate', handleLocation);
      window.removeEventListener('hashchange', handleLocation);
    };
  }, []);

  const navigateToProjects = () => {
    window.location.hash = 'todos-projetos';
  };

  const navigateToHome = () => {
    window.history.pushState(null, '', window.location.pathname);
    setCurrentPage('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (loading) return <LoadingScreen />;
  if (error || !data) return <ErrorScreen onRetry={retry} />;

  if (currentPage === 'projects') {
    return (
      <div className="min-h-screen bg-zinc-50 text-zinc-900 font-sans selection:bg-zinc-900 selection:text-white">
        <ProjectsPage
          projects={data.commercialProjects}
          categories={data.categories}
          profile={data.profile}
          onNavigateHome={navigateToHome}
        />
        <CookieBanner onOpenPrivacy={() => setPrivacyModalOpen(true)} onOpenPreferences={() => setCookiePreferencesOpen(true)} />
        <PrivacyModal profile={data.profile} isOpen={privacyModalOpen} onClose={() => setPrivacyModalOpen(false)} onOpenCookiePreferences={() => { setPrivacyModalOpen(false); setCookiePreferencesOpen(true); }} />
        <CookiePreferencesModal isOpen={cookiePreferencesOpen} onClose={() => setCookiePreferencesOpen(false)} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 font-sans selection:bg-zinc-900 selection:text-white">
      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-zinc-950 focus:text-white focus:font-bold focus:rounded-xl focus:shadow-2xl">
        Pular para o conteúdo principal
      </a>

      <Navbar profile={data.profile} />
      <main id="main-content">
        <Hero profile={data.profile} />
        <About profile={data.profile} />
        <CommercialProjects projects={data.featuredProjects} totalProjects={data.commercialProjects.length} onOpenProjectsPage={navigateToProjects} />
        <TechFoundations featuredRepositories={data.featuredRepositories} fundamentalRepositories={data.fundamentalRepositories} languages={data.languages} />
        <Contact profile={data.profile} onOpenPrivacy={() => setPrivacyModalOpen(true)} />
      </main>
      <Footer profile={data.profile} onOpenPrivacy={() => setPrivacyModalOpen(true)} onOpenCookiePreferences={() => setCookiePreferencesOpen(true)} />
      <CookieBanner onOpenPrivacy={() => setPrivacyModalOpen(true)} onOpenPreferences={() => setCookiePreferencesOpen(true)} />
      <PrivacyModal profile={data.profile} isOpen={privacyModalOpen} onClose={() => setPrivacyModalOpen(false)} onOpenCookiePreferences={() => { setPrivacyModalOpen(false); setCookiePreferencesOpen(true); }} />
      <CookiePreferencesModal isOpen={cookiePreferencesOpen} onClose={() => setCookiePreferencesOpen(false)} />
    </div>
  );
}

export default App;
