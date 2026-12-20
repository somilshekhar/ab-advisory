import Header from "../../../components/Header";
import Footer from "../../../components/Footer";
import IframeWrapper from "../../../components/IframeWrapper";

const SITE_URL = "https://abadvisorygroup.in";
const PAGE_URL = `${SITE_URL}/ai-tools/pdf-redaction`;

export const metadata = {
  title: "PDF Redaction Tool — Free Privacy Tool",
  description:
    "Redact sensitive confidential information and pricing details from financial and transfer pricing documents securely. Ideal for tax advisors in Singapore, UAE, EU, UK, India, and global markets.",
  keywords: [
    "PDF redaction tool free",
    "redact transfer pricing documents",
    "confidential document redactor Singapore UAE EU UK India",
    "PDF redaction with compression",
  ],
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: "AB Advisory Group | PDF Redaction Tool — Free Privacy Tool",
    description:
      "Redact sensitive confidential information from financial and TP documents securely across Singapore, UAE, EU, UK, India and global markets.",
    url: PAGE_URL,
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "PDF Redaction Tool — AB Advisory Group" }],
  },
};

const toolSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "PDF Redaction Tool",
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "Web",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  url: PAGE_URL,
  provider: { "@type": "Organization", name: "AB Advisory Group", url: SITE_URL },
  description:
    "Redact sensitive confidential information and pricing details from financial and transfer pricing documents securely.",
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
    { "@type": "ListItem", position: 2, name: "Insights & Tools", item: `${SITE_URL}/ai-tools` },
    { "@type": "ListItem", position: 3, name: "PDF Redaction Tool", item: PAGE_URL },
  ],
};

export default function PDFRedactionToolPage() {
  return (
    <main className="flex flex-col w-full min-h-screen bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(toolSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <Header />
      <div className="sr-only">
        <h1>PDF Redaction Tool — Free Confidential Document Redactor</h1>
        <p>
          Redact sensitive confidential information and pricing details from financial and transfer pricing documents securely.
        </p>
      </div>
      <div className="flex-1 w-full">
        <IframeWrapper 
          src="/tools/pdf-redaction-tool-withcompression.html" 
          title="PDF Redaction Tool"
        />
      </div>
      <Footer />
    </main>
  );
}
