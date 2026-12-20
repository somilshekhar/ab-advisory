import Header from "../../../components/Header";
import Footer from "../../../components/Footer";
import IframeWrapper from "../../../components/IframeWrapper";

const SITE_URL = "https://abadvisorygroup.in";
const PAGE_URL = `${SITE_URL}/ai-tools/position-tool`;

export const metadata = {
  title: "TP Position Tool — Free Transfer Pricing Tool",
  description:
    "Evaluate transfer pricing risk positions, tax audit exposure, and intercompany policy alignment for MNCs across Singapore, UAE, EU, UK, India, and global markets.",
  keywords: [
    "transfer pricing position tool",
    "TP risk assessment tool",
    "intercompany tax position evaluation Singapore UAE EU UK India",
    "transfer pricing dispute prevention tool",
  ],
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: "AB Advisory Group | TP Position Tool — Free Transfer Pricing Tool",
    description:
      "Evaluate transfer pricing risk positions and intercompany policy alignment across Singapore, UAE, EU, UK, India and global markets.",
    url: PAGE_URL,
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "TP Position Tool — AB Advisory Group" }],
  },
};

const toolSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "TP Position Tool",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  url: PAGE_URL,
  provider: { "@type": "Organization", name: "AB Advisory Group", url: SITE_URL },
  description:
    "Evaluate transfer pricing risk positions, tax audit exposure, and intercompany policy alignment for multinational enterprises.",
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
    { "@type": "ListItem", position: 2, name: "Insights & Tools", item: `${SITE_URL}/ai-tools` },
    { "@type": "ListItem", position: 3, name: "TP Position Tool", item: PAGE_URL },
  ],
};

export default function TPPositionToolPage() {
  return (
    <main className="flex flex-col w-full min-h-screen bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(toolSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <Header />
      <div className="sr-only">
        <h1>TP Position Tool — Free Transfer Pricing Risk Assessment</h1>
        <p>
          Evaluate transfer pricing risk positions, tax audit exposure, and intercompany policy alignment across Singapore, UAE, EU, UK, India, and global markets.
        </p>
      </div>
      <div className="flex-1 w-full">
        <IframeWrapper 
          src="/tools/ab-tp-positionbook.html" 
          title="TP Position Tool"
        />
      </div>
      <Footer />
    </main>
  );
}
