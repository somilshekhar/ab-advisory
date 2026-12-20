import Header from "../../../components/Header";
import Footer from "../../../components/Footer";
import IframeWrapper from "../../../components/IframeWrapper";

const SITE_URL = "https://abadvisorygroup.in";
const PAGE_URL = `${SITE_URL}/ai-tools/pdf-compressor`;

export const metadata = {
  title: "PDF Compressor Tool — Free Tool",
  description:
    "Compress PDF file sizes quickly for email attachments and tax portal filings. Designed for professionals across Singapore, UAE, EU, UK, India, and global markets.",
  keywords: [
    "PDF compressor tool free",
    "compress transfer pricing reports",
    "PDF file compressor Singapore UAE EU UK India",
    "free online PDF compression",
  ],
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: "AB Advisory Group | PDF Compressor Tool — Free Tool",
    description:
      "Compress PDF file sizes quickly for tax filings and email attachments across Singapore, UAE, EU, UK, India and global markets.",
    url: PAGE_URL,
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "PDF Compressor Tool — AB Advisory Group" }],
  },
};

const toolSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "PDF Compressor Tool",
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "Web",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  url: PAGE_URL,
  provider: { "@type": "Organization", name: "AB Advisory Group", url: SITE_URL },
  description:
    "Compress PDF file sizes quickly for email attachments and tax portal filings.",
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
    { "@type": "ListItem", position: 2, name: "Insights & Tools", item: `${SITE_URL}/ai-tools` },
    { "@type": "ListItem", position: 3, name: "PDF Compressor Tool", item: PAGE_URL },
  ],
};

export default function PDFCompressorPage() {
  return (
    <main className="flex flex-col w-full min-h-screen bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(toolSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <Header />
      <div className="sr-only">
        <h1>PDF Compressor Tool — Free Online PDF Compression</h1>
        <p>
          Compress PDF file sizes quickly for email attachments and tax portal filings.
        </p>
      </div>
      <div className="flex-1 w-full">
        <IframeWrapper 
          src="/tools/AB-pdf-compressor.html" 
          title="PDF Compressor"
        />
      </div>
      <Footer />
    </main>
  );
}
