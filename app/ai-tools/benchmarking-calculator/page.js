import Header from "../../../components/Header";
import Footer from "../../../components/Footer";
import IframeWrapper from "../../../components/IframeWrapper";

const SITE_URL = "https://abadvisorygroup.in";
const PAGE_URL = `${SITE_URL}/ai-tools/benchmarking-calculator`;

export const metadata = {
  title: "Benchmarking Range Calculator — Free TP Tool",
  description:
    "Calculate arm's length benchmarking ranges and interquartile percentiles for transfer pricing studies. Designed for CA firms and MNEs across Singapore, UAE, EU, UK, India, and global markets.",
  keywords: [
    "transfer pricing benchmarking range calculator",
    "arm's length interquartile range calculator",
    "TP benchmarking study tool Singapore UAE EU UK India",
    "transfer pricing percentile calculator",
  ],
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: "AB Advisory Group | Benchmarking Range Calculator — Free TP Tool",
    description:
      "Calculate arm's length benchmarking ranges and interquartile percentiles across Singapore, UAE, EU, UK, India and global markets.",
    url: PAGE_URL,
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Benchmarking Range Calculator — AB Advisory Group" }],
  },
};

const toolSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Benchmarking Range Calculator",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  url: PAGE_URL,
  provider: { "@type": "Organization", name: "AB Advisory Group", url: SITE_URL },
  description:
    "Calculate arm's length benchmarking ranges and interquartile percentiles for transfer pricing studies.",
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
    { "@type": "ListItem", position: 2, name: "Insights & Tools", item: `${SITE_URL}/ai-tools` },
    { "@type": "ListItem", position: 3, name: "Benchmarking Range Calculator", item: PAGE_URL },
  ],
};

export default function BenchmarkingCalculatorPage() {
  return (
    <main className="flex flex-col w-full min-h-screen bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(toolSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <Header />
      <div className="sr-only">
        <h1>Benchmarking Range Calculator — Free Transfer Pricing Interquartile Tool</h1>
        <p>
          Calculate arm&apos;s length benchmarking ranges and interquartile percentiles for transfer pricing studies.
        </p>
      </div>
      <div className="flex-1 w-full">
        <IframeWrapper 
          src="/tools/AB-benchmarking-range-calculator.html" 
          title="Benchmarking Range Calculator"
        />
      </div>
      <Footer />
    </main>
  );
}
