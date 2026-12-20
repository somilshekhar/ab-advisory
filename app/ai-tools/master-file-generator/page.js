import Header from "../../../components/Header";
import Footer from "../../../components/Footer";
import IframeWrapper from "../../../components/IframeWrapper";

const SITE_URL = "https://abadvisorygroup.in";
const PAGE_URL = `${SITE_URL}/ai-tools/master-file-generator`;

export const metadata = {
  title: "Master File Preparation Tool — Free TP Tool",
  description:
    "Prepare OECD Action 13 Master Files for multinational enterprise groups. Built for accounting firms and tax teams across Singapore, UAE, EU, UK, India, and global markets.",
  keywords: [
    "OECD master file generator free",
    "master file preparation tool transfer pricing",
    "BEPS Action 13 master file tool Singapore UAE EU UK India",
    "free transfer pricing master file template",
  ],
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: "AB Advisory Group | Master File Preparation Tool — Free TP Tool",
    description:
      "Prepare OECD Action 13 Master Files for multinational enterprise groups across Singapore, UAE, EU, UK, India and global markets.",
    url: PAGE_URL,
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Master File Preparation Tool — AB Advisory Group" }],
  },
};

const toolSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Master File Preparation Tool",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  url: PAGE_URL,
  provider: { "@type": "Organization", name: "AB Advisory Group", url: SITE_URL },
  description:
    "Prepare OECD Action 13 Master Files for multinational enterprise groups across Singapore, UAE, EU, UK, India, and global markets.",
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
    { "@type": "ListItem", position: 2, name: "Insights & Tools", item: `${SITE_URL}/ai-tools` },
    { "@type": "ListItem", position: 3, name: "Master File Preparation Tool", item: PAGE_URL },
  ],
};

export default function MasterFileGeneratorPage() {
  return (
    <main className="flex flex-col w-full min-h-screen bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(toolSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <Header />
      <div className="sr-only">
        <h1>Master File Preparation Tool — Free OECD Action 13 TP Tool</h1>
        <p>
          Prepare OECD Action 13 Master Files for multinational enterprise groups across Singapore, UAE, EU, UK, India, and global markets.
        </p>
      </div>
      <div className="flex-1 w-full">
        <IframeWrapper 
          src="/tools/kmp-tp-report-generator.html" 
          title="Master File Preparation Tool"
        />
      </div>
      <Footer />
    </main>
  );
}
