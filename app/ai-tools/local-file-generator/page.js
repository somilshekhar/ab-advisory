import Header from "../../../components/Header";
import Footer from "../../../components/Footer";
import IframeWrapper from "../../../components/IframeWrapper";

const SITE_URL = "https://abadvisorygroup.in";
const PAGE_URL = `${SITE_URL}/ai-tools/local-file-generator`;

export const metadata = {
  title: "OECD Local File Generator — Free TP Tool",
  description:
    "Generate OECD-compliant Local Transfer Pricing Files for free. Designed for CA firms, tax advisors, and multinational enterprises across Singapore, UAE, EU, UK, India, and global markets.",
  keywords: [
    "OECD local file generator free",
    "transfer pricing local file template",
    "local file TP generator Singapore UAE EU UK India",
    "free transfer pricing documentation tool",
    "OECD TP compliance generator",
  ],
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: "AB Advisory Group | OECD Local File Generator — Free TP Tool",
    description:
      "Generate OECD-compliant Local Transfer Pricing Files for free across Singapore, UAE, EU, UK, India and global markets.",
    url: PAGE_URL,
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "OECD Local File Generator — AB Advisory Group" }],
  },
};

const toolSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "OECD Local File Generator",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  url: PAGE_URL,
  provider: { "@type": "Organization", name: "AB Advisory Group", url: SITE_URL },
  description:
    "Free browser-based tool to generate OECD-compliant Local Transfer Pricing Files for CA firms, tax advisors, and multinational enterprises.",
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
    { "@type": "ListItem", position: 2, name: "Insights & Tools", item: `${SITE_URL}/ai-tools` },
    { "@type": "ListItem", position: 3, name: "OECD Local File Generator", item: PAGE_URL },
  ],
};

export default function LocalFileGeneratorPage() {
  return (
    <main className="flex flex-col w-full min-h-screen bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(toolSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <Header />
      <div className="sr-only">
        <h1>OECD Local File Generator — Free Transfer Pricing Documentation Tool</h1>
        <p>
          Generate OECD-compliant Local Transfer Pricing Files for free across Singapore, UAE, EU, UK, India, and global markets.
        </p>
      </div>
      <div className="flex-1 w-full">
        <IframeWrapper 
          src="/tools/ab-tp-local-file-generator.html" 
          title="Local File Generator"
        />
      </div>
      <Footer />
    </main>
  );
}
