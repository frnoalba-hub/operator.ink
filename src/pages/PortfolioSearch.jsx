const landscape = [
  ['Available history', 'Aug 13, 2025–Nov 28, 2026', '442', '64,575'],
  ['Earlier export', 'Aug 13, 2025–Oct 9, 2026', '367', '57,338'],
  ['Last 90 days', 'Aug 31–Nov 28, 2026', '115', '11,347'],
  ['Last 28 days', 'Nov 1–28, 2026', '59', '4,556'],
  ['Last 7 days', 'Nov 22–28, 2026', '1', '1,158'],
];

function Comparison({ title, period, clicks, impressions }) {
  return (
    <figure className="ow-chart">
      <figcaption><strong>{title}</strong><small>{period}</small></figcaption>
      {[['Organic clicks', clicks], ['Search impressions', impressions]].map(([metric, values]) => (
        <div className="ow-chart__metric" key={metric}>
          <p>{metric}</p>
          {values.map((value, index) => (
            <div className="ow-chart__row" key={index}>
              <span>{2025 + index}</span>
              <span className="ow-chart__track" aria-hidden="true">
                <span className={index === 0 ? 'ow-chart__previous' : ''} style={{ width: `${100 * value / Math.max(...values)}%` }} />
              </span>
              <strong>{value.toLocaleString('en-US')}</strong>
            </div>
          ))}
        </div>
      ))}
    </figure>
  );
}

export default function PortfolioSearch() {
  return (
    <section className="ow-group ow-search" aria-labelledby="search-and-ai">
      <h2 id="search-and-ai">SEO, AEO and GEO</h2>
      <p>I build discovery into site architecture. For local services, that means geographic service pages, semantic headings, technical metadata, sitemaps and clear contact paths. For product catalogs, consistent product names, identifiers and descriptions help establish which product a page is about.</p>
      <dl className="ow-search__methods">
        <div><dt>Local and technical SEO</dt><dd>Outright and G8 use service or service-area pages. On operator.ink, I maintain canonical URLs, search metadata and a sitemap so public routes, including this portfolio, can be discovered.</dd></div>
        <div><dt>Answer and generative search</dt><dd>I structure service, product and FAQ content around questions customers ask. JSON-LD schema describes supported entities, and I review robots directives and crawlable routes for access by search and AI crawlers.</dd></div>
        <div><dt>Measurement</dt><dd>I compare Search Console queries, landing pages, clicks, impressions and indexing. Where Google exposes a generative Search report, I track that visibility separately. Crawling, indexing and appearance are separate stages.</dd></div>
      </dl>
      <h3>Outright Landscape search performance</h3>
      <div className="ow-search__charts">
        <Comparison title="Fall comparison" period="Sep 13–Oct 10, 2025 and Sep 12–Oct 9, 2026" clicks={[16, 28]} impressions={[1379, 3332]} />
        <Comparison title="November comparison" period="Nov 2–29, 2025 and Nov 1–28, 2026" clicks={[11, 59]} impressions={[1479, 4556]} />
      </div>
      <table className="ow-stats">
        <caption>Google Search Console organic Search exports. Each comparison matches weekdays.</caption>
        <thead><tr>{['Window', 'Dates', 'Clicks', 'Impressions'].map(label => <th scope="col" key={label}>{label}</th>)}</tr></thead>
        <tbody>{landscape.map(([window, dates, clicks, impressions]) => (
          <tr key={window}><th scope="row">{window}</th><td>{dates}</td><td>{clicks}</td><td>{impressions}</td></tr>
        ))}</tbody>
      </table>
      <p>Base44 recorded 1,369 site visits and 1,280 unique visitors in its rolling 30-day snapshot on November 30. Visits fell 40% against its previous rolling window. Base44 counts traffic across channels, and the windows differ from Search Console. The latest seven Search Console days recorded a 0.09% click-through rate. Available evidence does not establish any change in sales or attributable conversions.</p>
      <h3>Coretix visibility in Google’s generative Search</h3>
      <p>Google’s dedicated report recorded 70 impressions from August 29 to September 25, 2026, and 334 from May 18 to November 28, 2026. These windows overlap. Google includes generative impressions in its broader Search reporting. The metric measures visibility. Citation, click and sales attribution remain unverified.</p>
    </section>
  );
}
