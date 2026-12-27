const SITE = "https://www.grantwasserman.com";
const author = { "@type": "Person", name: "Grant Wasserman", url: SITE };

// Structured data for search engines. `path` is the page's address on the site.
export default function JsonLd({ path, ...data }) {
  const json = { "@context": "https://schema.org", url: SITE + path, author, ...data };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(json) }} />;
}
