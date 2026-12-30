import type { Metadata } from "next";
import "@fontsource/cormorant-garamond/400.css";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/600.css";
import "@fontsource/cormorant-garamond/400-italic.css";
import "@fontsource/cormorant-garamond/500-italic.css";
import "@fontsource/cormorant-garamond/600-italic.css";
import "@fontsource/plus-jakarta-sans/400.css";
import "@fontsource/plus-jakarta-sans/500.css";
import "@fontsource/plus-jakarta-sans/600.css";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/500.css";
import { CHAMBER_FAQS } from "@/data/chamberData";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://advocatekanikabhardwaj.com"),
  alternates: {
    canonical: "/",
  },
  title: {
    default: "Advocate Kanika Bhardwaj | Digital Chamber — New Delhi",
    template: "%s | Advocate Kanika Bhardwaj",
  },
  description:
    "Digital Chamber of Advocate Kanika Bhardwaj, practising before the High Court of Delhi and District Courts. Matrimonial & Family Law, Criminal Defence & Bail, Civil & Property Disputes, and Legal Awareness (@advocate.kanika).",
  keywords: [
    "Advocate Kanika Bhardwaj",
    "Delhi High Court Advocate",
    "Family Law Lawyer Delhi",
    "Criminal Defence Advocate Delhi",
    "Legal Awareness India",
    "advocate.kanika",
    "Saket Court Advocate",
  ],
  authors: [{ name: "Advocate Kanika Bhardwaj" }],
  openGraph: {
    title: "Advocate Kanika Bhardwaj | Digital Chamber — New Delhi",
    description:
      "Litigation counsel at the High Court of Delhi & District Courts, and public legal literacy creator (@advocate.kanika).",
    type: "website",
    locale: "en_IN",
    siteName: "Advocate Kanika Bhardwaj",
  },
  twitter: {
    card: "summary_large_image",
    title: "Advocate Kanika Bhardwaj | Digital Chamber",
    description:
      "Litigation counsel at High Court of Delhi & District Courts. Request a confidential case brief.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": "https://advocatekanikabhardwaj.com/#person",
        url: "https://advocatekanikabhardwaj.com",
        name: "Advocate Kanika Bhardwaj",
        jobTitle: "Advocate",
        description:
          "Delhi-based litigation advocate practising before the High Court of Delhi and District Courts, and legal awareness creator (@advocate.kanika).",
        address: {
          "@type": "PostalAddress",
          streetAddress:
            "Chamber No. 386, Saket Court Complex & 258 L.G.F, Greater Kailash-1",
          addressLocality: "New Delhi",
          addressRegion: "Delhi",
          postalCode: "110017",
          addressCountry: "IN",
        },
        sameAs: [
          "https://www.instagram.com/advocate.kanika/",
          "https://youtube.com/@kanikabhardwajlawfirm6230",
          "https://www.linkedin.com/in/kanika-bhardwaj-9582000415",
        ],
      },
      {
        "@type": "LegalService",
        "@id": "https://advocatekanikabhardwaj.com/#chamber",
        url: "https://advocatekanikabhardwaj.com",
        name: "Chambers of Advocate Kanika Bhardwaj",
        telephone: "+91-98917-00072",
        description:
          "Litigation and legal advisory chamber in New Delhi covering Matrimonial & Family Law, Criminal Defence & Bail, Civil & Property Disputes, and Advisory & Creator Law.",
        areaServed: [
          { "@type": "City", name: "New Delhi" },
          { "@type": "AdministrativeArea", name: "Delhi NCR" },
        ],
        founder: {
          "@id": "https://advocatekanikabhardwaj.com/#person",
        },
        serviceType: [
          "Matrimonial & Family Law",
          "Criminal Defence & Bail",
          "Civil, Property & Injunctions",
          "Advisory, Contracts & Digital/Creator Law",
        ],
      },
      {
        "@type": "FAQPage",
        "@id": "https://advocatekanikabhardwaj.com/#faq",
        mainEntity: CHAMBER_FAQS.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
    ],
  };

  return (
    <html lang="en">
      <body className="min-h-screen bg-obsidian text-[#F5F2EB] antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
