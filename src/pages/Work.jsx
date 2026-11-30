import SEO from '@/components/SEO';
import SiteFooter from '@/components/SiteFooter';
import StickyNav from '@/components/StickyNav';
import PortfolioWork from './PortfolioWork';

const url = 'https://operator.ink/work';
const description = 'See software, practical AI applications, and small-business workflows built by Francisco Alba at Operator.ink.';

export default function Work() {
  return (
    <>
      <SEO title="Selected work | Operator.ink" description={description} canonicalUrl={url}
        schema={{ '@context': 'https://schema.org', '@type': 'CollectionPage', url, name: 'Selected work', description }} />
      <div className="operator-shell">
        <a className="skip-link" href="#main-content">Skip to content</a>
        <StickyNav currentPage="work" />
        <main id="main-content"><PortfolioWork /></main>
        <SiteFooter />
      </div>
    </>
  );
}
