import { useEffect, useRef } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import SEO from '@/components/SEO';
import StickyNav from '@/components/StickyNav';
import SiteFooter from '@/components/SiteFooter';
import IntakeForm from '@/components/intake/IntakeForm';

const workLanes = [
  {
    verb: 'Get found',
    statement: 'Build a credible path from search to the right conversation.',
    scope: ['Operational websites', 'Local and multi-city search', 'GEO, AEO, and SEO', 'Google Ads and analytics'],
  },
  {
    verb: 'Get the lead moving',
    statement: 'Make the next action obvious, owned, and measurable.',
    scope: ['Intake and qualification', 'Lead routing', 'Quote and estimate flow', 'Scheduling and follow-up'],
  },
  {
    verb: 'Get the work under control',
    statement: 'Give the team one useful view of what is happening.',
    scope: ['Customer and order records', 'Inventory and documents', 'Approvals and status views', 'Focused internal software'],
  },
  {
    verb: 'Get out of repetition',
    statement: 'Automate the predictable steps without hiding the exceptions.',
    scope: ['Make, n8n, and Zapier', 'AI agents', 'Document processing', 'Alerts and recurring reports'],
  },
];

const services = [
  {
    name: 'Web and demand',
    result: 'A public presence that earns attention and gives it somewhere useful to go.',
    includes: 'Web operations, conversion paths, technical SEO, GEO/AEO, local pages, Google Business Profile, Google Ads, analytics.',
  },
  {
    name: 'Sales and lead operations',
    result: 'Fewer inquiries sitting unanswered between a form, inbox, phone, and spreadsheet.',
    includes: 'Intake, qualification, routing, quote workflows, reminders, scheduling, follow-up, lightweight CRM structure.',
  },
  {
    name: 'Internal systems',
    result: 'Software shaped around the way the company works instead of another oversized subscription.',
    includes: 'Portals, order and inventory tools, approvals, document workflows, status views, exports, reporting, company-specific utilities.',
  },
  {
    name: 'Automation and AI',
    result: 'Repeatable work handled faster, with permissions and human review where judgment matters.',
    includes: 'Workflow mapping, Make, n8n, Zapier, Base44, AI agents, document processing, internal reporting, custom functions.',
  },
  {
    name: 'Live production',
    result: 'A reliable production system when live or recorded content supports the business.',
    includes: 'OBS, scenes, audio routing, graphics, recording, multistreaming, distribution, rehearsal, first-show support.',
  },
];

const businessSignals = [
  {
    problem: 'The website exists, but nobody owns what happens after the form.',
    response: 'I connect the page, intake, routing, follow-up, and reporting into one accountable flow.',
  },
  {
    problem: 'The company is paying for tools that do not talk to each other.',
    response: 'I simplify the stack, connect what should stay, and build the missing piece when needed.',
  },
  {
    problem: 'The owner is still the integration between every person and system.',
    response: 'I map the handoffs, assign the next action, and remove repeat work without removing control.',
  },
  {
    problem: 'A spreadsheet works until the team, locations, or volume grows.',
    response: 'I turn the useful part into a focused internal tool without recreating an entire enterprise platform.',
  },
];

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': 'https://operator.ink/#organization',
      name: 'Operator.ink',
      url: 'https://operator.ink/',
      logo: 'https://operator.ink/operator-wordmark.png',
      founder: { '@id': 'https://operator.ink/#francisco-alba' },
      sameAs: ['https://www.linkedin.com/in/francisco-albavc/'],
    },
    {
      '@type': 'Person',
      '@id': 'https://operator.ink/#francisco-alba',
      name: 'Francisco Alba',
      jobTitle: 'Digital Operations Specialist',
      url: 'https://operator.ink/',
      worksFor: { '@id': 'https://operator.ink/#organization' },
      sameAs: ['https://www.linkedin.com/in/francisco-albavc/'],
      knowsAbout: [
        'Digital operations',
        'Sales operations',
        'Search engine optimization',
        'Generative engine optimization',
        'Workflow automation',
        'AI agents',
        'Google Ads',
        'Internal business software',
      ],
      knowsLanguage: ['English', 'Spanish'],
    },
    {
      '@type': 'WebSite',
      '@id': 'https://operator.ink/#website',
      name: 'Operator.ink',
      url: 'https://operator.ink/',
      publisher: { '@id': 'https://operator.ink/#organization' },
    },
  ],
};

function OperatorField() {
  const fieldRef = useRef(null);
  const frameRef = useRef(null);
  const motionAllowedRef = useRef(false);

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: no-preference) and (pointer: fine)');
    const update = () => {
      motionAllowedRef.current = query.matches;
    };
    update();
    query.addEventListener?.('change', update);
    return () => {
      query.removeEventListener?.('change', update);
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
    };
  }, []);

  const move = (event) => {
    if (!motionAllowedRef.current || event.pointerType === 'touch') return;
    const bounds = fieldRef.current?.getBoundingClientRect();
    if (!bounds) return;
    const x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 2;
    const y = ((event.clientY - bounds.top) / bounds.height - 0.5) * 2;
    if (frameRef.current) cancelAnimationFrame(frameRef.current);
    frameRef.current = requestAnimationFrame(() => {
      fieldRef.current?.style.setProperty('--field-x', x.toFixed(3));
      fieldRef.current?.style.setProperty('--field-y', y.toFixed(3));
      frameRef.current = null;
    });
  };

  const reset = () => {
    fieldRef.current?.style.setProperty('--field-x', '0');
    fieldRef.current?.style.setProperty('--field-y', '0');
  };

  return (
    <div
      ref={fieldRef}
      className="operator-field"
      onPointerMove={move}
      onPointerLeave={reset}
      aria-hidden="true"
    >
      <span className="operator-field__context">demand / handoff / delivery</span>
      <span className="operator-field__word operator-field__word--find">FIND</span>
      <span className="operator-field__word operator-field__word--answer">ANSWER</span>
      <span className="operator-field__word operator-field__word--move">MOVE</span>
      <span className="operator-field__word operator-field__word--know">KNOW</span>
      <span className="operator-field__marker" />
    </div>
  );
}

export default function Home() {
  return (
    <>
      <SEO
        title="Operator.ink | Digital operations by Francisco Alba"
        description="Web operations, demand capture, lead workflows, automation, AI agents, and focused internal software for owner-led businesses."
        canonicalUrl="https://operator.ink/"
        schema={schema}
        ogImage="/og.jpg"
      />
      <div className="operator-shell operator-profile">
        <a className="skip-link" href="#main-content">Skip to content</a>
        <StickyNav currentPage="home" />

        <main id="main-content">
          <section className="profile-hero" aria-labelledby="home-heading">
            <div className="operator-container profile-hero__layout">
              <div className="profile-hero__copy">
                <p className="profile-kicker">Francisco Alba / Digital operations</p>
                <h1 id="home-heading">I connect the part customers see to the way the work actually gets done.</h1>
                <p className="profile-hero__body">
                  Operator.ink is an independent practice for owner-led businesses that need one person to take responsibility across websites, search, lead flow, automation, and internal tools.
                </p>
                <div className="profile-hero__actions">
                  <a className="profile-action" href="#contact">
                    Discuss a project <ArrowRight aria-hidden="true" />
                  </a>
                  <a className="profile-text-link" href="/Portal">Existing client sign in</a>
                </div>
              </div>
              <OperatorField />
            </div>

            <div className="operator-container profile-hero__ledger" aria-label="Operator.ink areas of responsibility">
              <span>Web operations</span>
              <span>Search intelligence</span>
              <span>Lead systems</span>
              <span>Internal software</span>
              <span>Automation and AI</span>
            </div>
          </section>

          <section id="work" className="profile-work" aria-labelledby="work-heading">
            <div className="operator-container">
              <header className="profile-section-intro">
                <p className="profile-kicker">What I own</p>
                <h2 id="work-heading">The work lives between attention and execution.</h2>
                <p>
                  A new website is useful. A working path from discovery to response, quote, delivery, and follow-up is more useful.
                </p>
              </header>

              <p><Link to="/work" className="signal-action">View selected work</Link></p>

              <div className="profile-work__rows">
                {workLanes.map((lane) => (
                  <article className="profile-work__row" key={lane.verb}>
                    <h3>{lane.verb}</h3>
                    <p>{lane.statement}</p>
                    <ul>
                      {lane.scope.map((item) => <li key={item}>{item}</li>)}
                    </ul>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section className="profile-statement" aria-labelledby="statement-heading">
            <div className="operator-container profile-statement__layout">
              <p className="profile-kicker">One operator across the handoffs</p>
              <h2 id="statement-heading">Your business does not need six disconnected vendors to solve one connected problem.</h2>
              <div className="profile-statement__sequence" aria-label="A connected operating sequence">
                <span>Attract the right attention</span>
                <span>Respond while it matters</span>
                <span>Move the work forward</span>
                <span>See what needs attention</span>
              </div>
            </div>
          </section>

          <section id="capabilities" className="profile-services" aria-labelledby="services-heading">
            <div className="operator-container">
              <header className="profile-section-intro profile-section-intro--dark">
                <p className="profile-kicker">Service lines</p>
                <h2 id="services-heading">Bring the business problem. I will help define the system.</h2>
                <p>
                  Engagements can start with one broken handoff or cover the full path. The scope stays tied to a business outcome.
                </p>
              </header>

              <div className="profile-services__index">
                {services.map((service) => (
                  <article className="profile-service" key={service.name}>
                    <h3>{service.name}</h3>
                    <p className="profile-service__result">{service.result}</p>
                    <p className="profile-service__includes">{service.includes}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section className="profile-fit" aria-labelledby="fit-heading">
            <div className="operator-container profile-fit__layout">
              <header>
                <p className="profile-kicker">Where I fit</p>
                <h2 id="fit-heading">Useful when the problem crosses departments, tools, or vendors.</h2>
              </header>
              <div className="profile-fit__signals">
                {businessSignals.map((signal) => (
                  <article key={signal.problem}>
                    <h3>{signal.problem}</h3>
                    <p>{signal.response}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section id="about" className="profile-about" aria-labelledby="about-heading">
            <div className="operator-container profile-about__layout">
              <header>
                <p className="profile-kicker">Francisco Alba</p>
                <h2 id="about-heading">I came to software from operations, not the other way around.</h2>
              </header>

              <div className="profile-about__body">
                <p className="profile-about__lead">
                  Before Operator.ink, I spent nearly five years inside multi-market sales operations, handling the details that decide whether customers get a clean experience or a frustrating one.
                </p>
                <div className="profile-about__range">
                  <div>
                    <h3>Operations handled</h3>
                    <p>Orders, inventory, logistics, backorders, returns, RMAs, fulfillment records, distributor support, vendor coordination, and customer handoffs.</p>
                  </div>
                  <div>
                    <h3>Digital practice</h3>
                    <p>Web operations, Google Ads and Analytics, GEO/AEO/SEO, workflow automation, AI agents, document processing, internal reporting, and focused custom applications.</p>
                  </div>
                  <div>
                    <h3>Working range</h3>
                    <p>U.S. and Latin American customers, English and Spanish communication, owner-led businesses, and specialist coordination when a project needs deeper production support.</p>
                  </div>
                </div>
                <a className="profile-linkedin" href="https://www.linkedin.com/in/francisco-albavc/" target="_blank" rel="noreferrer">
                  Full experience and skills on LinkedIn <ArrowUpRight aria-hidden="true" />
                </a>
              </div>
            </div>
          </section>

          <section id="contact" className="signal-contact profile-contact" aria-labelledby="intake-heading">
            <div className="operator-container signal-contact__layout">
              <header>
                <p>New project</p>
                <h2 id="intake-heading">Tell me what is slow, manual, missed, or hard to see.</h2>
                <p>You do not need to diagnose the software. Start with what is happening in the business.</p>
              </header>
              <IntakeForm />
            </div>
          </section>
        </main>

        <SiteFooter />
      </div>
    </>
  );
}
