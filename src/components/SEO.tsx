import { Helmet } from "react-helmet-async";
import { SITE } from "@/data/portfolio";

interface SEOProps {
  title?: string;
  description?: string;
  path?: string;
}

const DEFAULT_TITLE = `${SITE.name} — Software Engineer & Magento Developer`;
const DEFAULT_DESCRIPTION =
  "Chaymae Bella Mkadem — Software Engineer specialized in enterprise Magento, PHP and full-stack development. Building scalable e-commerce solutions. Open to remote international opportunities.";

const KEYWORDS = [
  "Chaymae Bella Mkadem",
  "Software Engineer",
  "Magento Developer",
  "PHP Developer",
  "Full Stack Developer",
  "Magento 2",
  "Laravel",
  "React",
  "Remote Developer Morocco",
  "E-commerce Engineer",
].join(", ");

const OG_IMAGE = `${SITE.url}/og-image.png`;

/**
 * Centralized head management: primary meta, Open Graph, Twitter cards and
 * JSON-LD structured data (Person schema) for rich search results.
 */
export function SEO({
  title = DEFAULT_TITLE,
  description = DEFAULT_DESCRIPTION,
  path = "/",
}: SEOProps) {
  const url = `${SITE.url}${path}`;

  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: SITE.name,
    jobTitle: "Software Engineer",
    description,
    url: SITE.url,
    email: `mailto:${SITE.email}`,
    telephone: SITE.phone,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Fès",
      addressCountry: "Morocco",
    },
    worksFor: {
      "@type": "Organization",
      name: "Morocommerce (Cartware Group)",
    },
    knowsAbout: [
      "Magento",
      "PHP",
      "Laravel",
      "React",
      "TypeScript",
      "E-commerce Engineering",
      "Performance Optimization",
    ],
    sameAs: [SITE.socials.github, SITE.socials.linkedin],
  };

  return (
    <Helmet>
      <html lang="en" />
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={KEYWORDS} />
      <meta name="author" content={SITE.name} />
      <meta name="robots" content="index, follow" />
      <link rel="canonical" href={url} />

      {/* Open Graph */}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={SITE.name} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={OG_IMAGE} />
      <meta property="og:locale" content="en_US" />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={OG_IMAGE} />

      <script type="application/ld+json">
        {JSON.stringify(personSchema)}
      </script>
    </Helmet>
  );
}
