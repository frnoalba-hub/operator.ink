import { Helmet } from 'react-helmet-async';

const BASE_URL = 'https://operator.ink';
const DEFAULT_TITLE = 'Operator.ink | Digital operations by Francisco Alba';
const DEFAULT_DESCRIPTION = 'Web operations, search, paid acquisition, workflow automation, AI agents, and company-specific software for owner-led businesses.';
const DEFAULT_OG_IMAGE = `${BASE_URL}/og.jpg`;
const DEFAULT_OG_ALT = 'Operator.ink digital operations by Francisco Alba';

/**
 * @param {{
 *   title?: string,
 *   description?: string,
 *   schema?: object | object[],
 *   canonicalUrl?: string,
 *   ogImage?: string,
 *   ogImageAlt?: string,
 *   ogUrl?: string,
 *   noIndex?: boolean
 * }} props
 */
export default function SEO({
  title = DEFAULT_TITLE,
  description = DEFAULT_DESCRIPTION,
  schema,
  canonicalUrl,
  ogImage,
  ogImageAlt = DEFAULT_OG_ALT,
  ogUrl,
  noIndex = false,
}) {
  const schemas = Array.isArray(schema) ? schema : (schema ? [schema] : []);
  const imageUrl = ogImage
    ? (ogImage.startsWith('http') ? ogImage : `${BASE_URL}${ogImage.startsWith('/') ? '' : '/'}${ogImage}`)
    : DEFAULT_OG_IMAGE;
  const url = ogUrl ?? canonicalUrl ?? BASE_URL;

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      {canonicalUrl && <link rel="canonical" href={canonicalUrl} />}
      <meta name="robots" content={noIndex ? 'noindex, nofollow' : 'index, follow'} />
      <meta property="og:site_name" content="Operator.ink" />
      <meta property="og:locale" content="en_US" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={imageUrl} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={ogImageAlt} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={imageUrl} />
      <meta name="twitter:image:alt" content={ogImageAlt} />
      {schemas.map((entry, index) => (
        <script
          key={index}
          type="application/ld+json"
        >
          {JSON.stringify(entry)}
        </script>
      ))}
    </Helmet>
  );
}
