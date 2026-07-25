import { ArrowLeft } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import SEO from '@/components/SEO';
import StickyNav from '@/components/StickyNav';
import SiteFooter from '@/components/SiteFooter';

export default function PageNotFound() {
  const { pathname } = useLocation();

  return (
    <>
      <SEO
        title="Page not found | Operator.ink"
        description="The requested Operator.ink page could not be found."
        noIndex
      />
      <div className="operator-shell">
        <a className="skip-link" href="#main-content">Skip to content</a>
        <StickyNav />
        <main id="main-content" className="not-found">
          <div className="operator-container not-found__layout">
            <p className="not-found__code" aria-hidden="true">404</p>
            <div>
              <p className="not-found__path">{pathname}</p>
              <h1>This page is not in the operation.</h1>
              <p>The address may have changed, or the page may no longer be public.</p>
              <Link to="/">
                <ArrowLeft aria-hidden="true" />
                Return to Operator.ink
              </Link>
            </div>
          </div>
        </main>
        <SiteFooter />
      </div>
    </>
  );
}
