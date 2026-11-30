import { Toaster } from "@/components/ui/toaster"
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClientInstance } from '@/lib/query-client'
import { pagesConfig } from './pages.config'
import { BrowserRouter as Router, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import PageNotFound from './lib/PageNotFound';
import Work from '@/pages/Work';
import { AuthProvider, useAuth } from '@/lib/AuthContext';
import UserNotRegisteredError from '@/components/UserNotRegisteredError';
import SEO from '@/components/SEO';

const { Pages, Layout, mainPage } = pagesConfig;
const mainPageKey = mainPage ?? Object.keys(Pages)[0];
const MainPage = mainPageKey ? Pages[mainPageKey] : <></>;
const PRIVATE_PAGES = new Set(['Leads']);

const LayoutWrapper = ({ children, currentPageName }) => Layout ?
  <Layout currentPageName={currentPageName}>{children}</Layout>
  : <>{children}</>;

const HashScroll = () => {
  const { hash, pathname } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }
    const targetId = decodeURIComponent(hash.slice(1));
    const frame = requestAnimationFrame(() => {
      document.getElementById(targetId)?.scrollIntoView({ block: 'start' });
    });
    return () => cancelAnimationFrame(frame);
  }, [hash, pathname]);

  return null;
};

const PrivatePage = ({ children }) => {
  const {
    user,
    isAuthenticated,
    isLoadingAuth,
    isLoadingPublicSettings,
    authError,
    navigateToLogin,
    logout,
  } = useAuth();

  if (isLoadingPublicSettings || isLoadingAuth) {
    return (
      <>
        <SEO title="Private workspace | Operator.ink" noIndex />
        <main className="private-gate" aria-live="polite" aria-busy="true">
          <span className="private-gate__loader" aria-hidden="true" />
          <p>Checking access…</p>
        </main>
      </>
    );
  }

  if (authError?.type === 'user_not_registered') {
    return (
      <>
        <SEO title="Access restricted | Operator.ink" noIndex />
        <UserNotRegisteredError />
      </>
    );
  }

  if (!isAuthenticated) {
    return (
      <>
        <SEO title="Private workspace | Operator.ink" noIndex />
        <main className="private-gate">
          <p className="private-gate__label">Private workspace</p>
          <h1>Sign in to continue.</h1>
          <p>Lead records are only available to an authorized Operator.ink account.</p>
          <button type="button" className="signal-action" onClick={navigateToLogin}>
            Sign in
          </button>
        </main>
      </>
    );
  }

  if (user?.role !== 'admin') {
    return (
      <>
        <SEO title="Access restricted | Operator.ink" noIndex />
        <main className="private-gate">
          <p className="private-gate__label">Administrator workspace</p>
          <h1>Your account does not have access.</h1>
          <p>Lead records are limited to Operator.ink administrators.</p>
          <button type="button" className="signal-action" onClick={() => logout()}>
            Sign out
          </button>
        </main>
      </>
    );
  }

  return children;
};

const AuthenticatedApp = () => {
  return (
    <Routes>
      <Route path="/" element={
        <LayoutWrapper currentPageName={mainPageKey}>
          <MainPage />
        </LayoutWrapper>
      } />
      <Route path={`/${mainPageKey}`} element={<Navigate to="/" replace />} />
      {Object.entries(Pages).filter(([path]) => path !== mainPageKey).map(([path, Page]) => (
        <Route
          key={path}
          path={`/${path}`}
          element={
            PRIVATE_PAGES.has(path) ? (
              <PrivatePage>
                <LayoutWrapper currentPageName={path}>
                  <Page />
                </LayoutWrapper>
              </PrivatePage>
            ) : (
              <LayoutWrapper currentPageName={path}>
                <Page />
              </LayoutWrapper>
            )
          }
        />
      ))}
      <Route path="/work" element={<Work />} />
      <Route path="*" element={<PageNotFound />} />
    </Routes>
  );
};


function App() {

  return (
    <AuthProvider>
      <QueryClientProvider client={queryClientInstance}>
        <Router>
          <HashScroll />
          <AuthenticatedApp />
        </Router>
        <Toaster />
      </QueryClientProvider>
    </AuthProvider>
  )
}

export default App
