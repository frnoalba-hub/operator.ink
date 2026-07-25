import SEO from '@/components/SEO';
import StickyNav from '@/components/StickyNav';
import SiteFooter from '@/components/SiteFooter';

export default function Accessibility() {
  return (
    <>
      <SEO
        title="Accessibility | Operator.ink"
        description="Operator.ink's accessibility commitment, current measures, and contact information for reporting an accessibility barrier."
        canonicalUrl="https://operator.ink/Accessibility"
        ogUrl="https://operator.ink/Accessibility"
      />
      <div className="operator-shell accessibility-page">
        <a className="skip-link" href="#main-content">Skip to content</a>
        <StickyNav currentPage="accessibility" />

        <main id="main-content" className="accessibility-page__main">
          <div className="operator-container">
            <header className="accessibility-page__header">
              <p>Last updated July 24, 2026</p>
              <h1>Accessibility at Operator.ink</h1>
            </header>

            <div className="accessibility-page__content operator-copy">
              <section aria-labelledby="commitment-heading">
                <h2 id="commitment-heading">Our commitment</h2>
                <p>
                  Operator.ink is committed to providing an accessible experience and is
                  working toward conformance with the Web Content Accessibility Guidelines
                  (WCAG) 2.2 Level AA.
                </p>
                <p>
                  Accessibility is an ongoing part of design, development, content, and
                  testing. This statement describes the current direction and is not a
                  guarantee that every page or third-party service is free of barriers.
                </p>
              </section>

              <section aria-labelledby="measures-heading">
                <h2 id="measures-heading">Measures in the site</h2>
                <ul>
                  <li>Semantic page landmarks and logical heading structure</li>
                  <li>Keyboard-operable navigation, controls, and forms</li>
                  <li>Visible focus indicators and readable color contrast</li>
                  <li>Form labels, instructions, validation messages, and status updates</li>
                  <li>Reduced-motion support for people who request it in their device settings</li>
                  <li>Responsive layouts and touch targets designed for a range of screens and input methods</li>
                </ul>
              </section>

              <section className="accessibility-page__contact" aria-labelledby="feedback-heading">
                <h2 id="feedback-heading">Report an accessibility barrier</h2>
                <p>
                  If you encounter an accessibility barrier, email{' '}
                  <a href="mailto:orders@operator.ink">orders@operator.ink</a> with the page
                  address and a description of the issue. If useful, include the browser,
                  device, or assistive technology you were using.
                </p>
                <p>
                  We will review the report and work to provide the information or service
                  through an accessible method when reasonably possible.
                </p>
              </section>
            </div>
          </div>
        </main>

        <SiteFooter />
      </div>
    </>
  );
}
