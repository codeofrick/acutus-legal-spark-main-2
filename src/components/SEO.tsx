import { Helmet } from "react-helmet-async";

interface SEOProps {
  title?: string;
  description?: string;
  path?: string;
  type?: string;
  image?: string;
}

const SITE_NAME = "Acutus Law";
const BASE_URL = "https://acutus-legal-spark.lovable.app";
const DEFAULT_IMAGE = "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/141f68b3-7bf3-4c62-8dcc-edc874b40808/id-preview-54e25f5b--e30ea3b5-8145-4cdb-a085-773f8cba2558.lovable.app-1774550032840.png";

const SEO = ({
  title,
  description = "Acutus Law is a forward-thinking legal firm serving startups, tech companies, investors, and innovation-driven businesses in Nigeria and globally.",
  path = "",
  type = "website",
  image = DEFAULT_IMAGE,
}: SEOProps) => {
  const fullTitle = title ? `${title} — ${SITE_NAME}` : `${SITE_NAME} — Legal Expertise for Innovation-Driven Businesses`;
  const canonicalUrl = `${BASE_URL}${path}`;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonicalUrl} />

      {/* Open Graph */}
      <meta property="og:type" content={type} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:image" content={image} />
      <meta property="og:site_name" content={SITE_NAME} />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
    </Helmet>
  );
};

export default SEO;
