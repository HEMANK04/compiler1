/*  src/compiler/seo/Seo.jsx
 *  main.jsx me <HelmetProvider> se app ko wrap karna zaroori hai.
 */

import { Helmet } from "react-helmet-async";
import { SITE, CONTACTS, getSeo, canonicalFor } from "./seoConfig";

export default function Seo({ language }) {
  const s = getSeo(language);          // kabhi undefined nahi
  const url = canonicalFor(language);

  const appLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: `Uncodemy ${s.h1}`,
    applicationCategory: "DeveloperApplication",
    operatingSystem: "Web",
    url,
    description: s.description,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    publisher: {
      "@type": "Organization",
      name: "Uncodemy",
      url: SITE,
      logo: { "@type": "ImageObject", url: `${SITE}/logo.png` },
      email: CONTACTS.admin,
      contactPoint: [
        { "@type": "ContactPoint", contactType: "customer support", email: CONTACTS.admin },
        { "@type": "ContactPoint", contactType: "accounts", email: CONTACTS.account },
      ],
    },
  };

  const crumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE },
      { "@type": "ListItem", position: 2, name: "Online Compiler", item: `${SITE}/online-compiler` },
      { "@type": "ListItem", position: 3, name: s.h1, item: url },
    ],
  };

  // faqs khaali ho to FAQ schema mat bhejo — warna Search Console warning aayegi
  const faqLd = s.faqs?.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: s.faqs.map(([q, a]) => ({
          "@type": "Question",
          name: q,
          acceptedAnswer: { "@type": "Answer", text: a },
        })),
      }
    : null;

  return (
    <Helmet>
      <html lang="en" />
      <title>{s.title}</title>
      <meta name="description" content={s.description} />
      <link rel="canonical" href={url} />

      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="Uncodemy" />
      <meta property="og:title" content={s.title} />
      <meta property="og:description" content={s.description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={`${SITE}/images/og/${s.slug}-compiler.png`} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={s.title} />
      <meta name="twitter:description" content={s.description} />
      <meta name="twitter:image" content={`${SITE}/images/og/${s.slug}-compiler.png`} />

      <script type="application/ld+json">{JSON.stringify(appLd)}</script>
      <script type="application/ld+json">{JSON.stringify(crumbLd)}</script>
      {faqLd && <script type="application/ld+json">{JSON.stringify(faqLd)}</script>}
    </Helmet>
  );
}