const SITE_URL = "https://abadvisorygroup.in";
const PAGE_URL = `${SITE_URL}/contact`;

export const metadata = {
  title: "Contact Us — Global Transfer Pricing & Pre-IPO Advisory",
  description:
    "Contact AB Advisory Group for global transfer pricing documentation, APA support, or pre-IPO readiness across Singapore, UAE, EU, UK, and India.",
  keywords: [
    "contact transfer pricing advisor Singapore UAE EU UK India",
    "AB Advisory Group contact",
    "transfer pricing consultant Singapore UAE EU UK India",
    "global transfer pricing advisory contact",
    "pre-IPO advisory consultant contact Singapore UAE EU UK India",
    "CA transfer pricing advisor Singapore UAE EU UK India",
    "Abhiishhek Bhavsar contact",
  ],
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: "AB Advisory Group | Contact Us — Global Transfer Pricing & Pre-IPO Advisory",
    description:
      "Get in touch with AB Advisory Group. Enquiries welcome for global transfer pricing and pre-IPO advisory across Singapore, UAE, EU, UK, India and global corridors.",
    url: PAGE_URL,
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Contact AB Advisory Group",
      },
    ],
  },
};

const contactSchema = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  name: "Contact AB Advisory Group",
  url: PAGE_URL,
  description:
    "Contact page for AB Advisory Group — global transfer pricing documentation, compliance advisory and pre-IPO readiness for Singapore, UAE, EU, UK, India and global markets.",
  mainEntity: {
    "@type": "LocalBusiness",
    name: "AB Advisory Group",
    legalName: "ABAdvisory Group LLP",
    telephone: "+919773037381",
    email: "abhiishhek@abadvisorygroup.in",
    url: SITE_URL,
    areaServed: ["Singapore", "UAE", "European Union", "United Kingdom", "India", "Global"],
    address: {
      "@type": "PostalAddress",
      streetAddress: "407, Fourth Floor, Nobles Trade Center, Opp. B D Rao Hall, Bhuyangdev, Memnagar",
      addressLocality: "Ahmedabad",
      addressRegion: "Gujarat",
      postalCode: "380052",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 23.0678,
      longitude: 72.556,
    },
    openingHours: "Mo-Fr 09:00-18:00",
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: "+919773037381",
        contactType: "customer service",
        availableLanguage: ["English", "Hindi", "Gujarati"],
        contactOption: "TollFree",
        areaServed: ["Singapore", "UAE", "European Union", "United Kingdom", "India", "Global"],
      },
      {
        "@type": "ContactPoint",
        email: "abhiishhek@abadvisorygroup.in",
        contactType: "sales",
        areaServed: ["Singapore", "UAE", "European Union", "United Kingdom", "India", "Global"],
      },
    ],
  },
};

const contactFAQSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What happens after I submit the form?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A partner reviews your note and contacts you within one business day to scope the conversation with no obligation.",
      },
    },
    {
      "@type": "Question",
      name: "Do you take smaller or one-off engagements?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, we handle select one-off advisory and structuring mandates depending on the complexity of the matter and partner availability.",
      },
    },
    {
      "@type": "Question",
      name: "Can we talk before I share detailed documents?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Absolutely. We are happy to have an initial high-level discussion and can sign a Non-Disclosure Agreement (NDA) before any sensitive information is shared.",
      },
    },
    {
      "@type": "Question",
      name: "What time zones do you cover?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We primarily operate across India, UAE, and European time zones, but our global desk is highly flexible to accommodate calls across most major international time zones.",
      },
    },
  ],
};

const contactBreadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
    { "@type": "ListItem", position: 2, name: "Contact", item: PAGE_URL },
  ],
};

export default function ContactLayout({ children }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactFAQSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactBreadcrumbSchema) }}
      />
      {children}
    </>
  );
}
