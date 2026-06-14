import type { Metadata } from "next";
import { Oswald, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingButtons from "@/components/FloatingButtons";

const oswald = Oswald({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-oswald",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://yourroofer.co.uk"),
  title: {
    default: "Your Roofer Birmingham | NFRC Approved Roofing Contractors",
    template: "%s | Your Roofer Birmingham",
  },
  description:
    "Birmingham's most trusted roofing contractors. NFRC approved, fully insured, 10-year written guarantee. Emergency roofing, roof tiling, flat roofs, fascias & guttering across Birmingham and the West Midlands.",
  keywords: [
    "roofer Birmingham",
    "roofing contractor Birmingham",
    "emergency roofer Birmingham",
    "NFRC approved roofer",
    "roof repair Birmingham",
    "flat roof specialist Birmingham",
    "roof tiling West Midlands",
    "guttering Birmingham",
    "chimney repair Birmingham",
    "Your Roofer",
  ],
  authors: [{ name: "Your Roofer Ltd" }],
  creator: "Your Roofer Ltd",
  publisher: "Your Roofer Ltd",
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: "https://yourroofer.co.uk",
    siteName: "Your Roofer",
    title: "Your Roofer Birmingham | NFRC Approved Roofing Contractors",
    description:
      "Expert roofing in Birmingham. 847 roofs completed, 23 years trading, 10-year written guarantee. Call 0121 XXX XXXX for a free inspection.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&h=630&fit=crop",
        width: 1200,
        height: 630,
        alt: "Your Roofer – Birmingham roofing contractors at work",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Your Roofer Birmingham | NFRC Approved Roofing Contractors",
    description:
      "Expert roofing in Birmingham. 847 roofs completed, 23 years trading, 10-year written guarantee.",
    images: [
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&h=630&fit=crop",
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://yourroofer.co.uk",
  },
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "RoofingContractor",
  name: "Your Roofer",
  image:
    "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&h=630&fit=crop",
  description:
    "NFRC approved roofing contractors based in Birmingham, West Midlands. Specialists in roof tiling, flat roofs, emergency repairs, guttering, fascias and chimney work.",
  url: "https://yourroofer.co.uk",
  telephone: "+441210000000",
  email: "info@yourroofer.co.uk",
  address: {
    "@type": "PostalAddress",
    streetAddress: "123 Roofing Lane",
    addressLocality: "Birmingham",
    addressRegion: "West Midlands",
    postalCode: "B1 1AA",
    addressCountry: "GB",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 52.4862,
    longitude: -1.8904,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "07:00",
      closes: "18:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Saturday",
      opens: "08:00",
      closes: "16:00",
    },
  ],
  priceRange: "££",
  areaServed: [
    "Birmingham",
    "Solihull",
    "Sutton Coldfield",
    "Wolverhampton",
    "Coventry",
    "Walsall",
    "Dudley",
    "West Bromwich",
    "Tamworth",
    "Lichfield",
  ],
  hasCredential: [
    {
      "@type": "EducationalOccupationalCredential",
      name: "NFRC Approved Member",
      credentialCategory: "Professional Certification",
    },
    {
      "@type": "EducationalOccupationalCredential",
      name: "TrustMark Registered",
      credentialCategory: "Government Endorsed Quality Scheme",
    },
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    reviewCount: "247",
    bestRating: "5",
  },
  sameAs: [
    "https://www.facebook.com/yourroofer",
    "https://www.instagram.com/yourroofer",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-GB" className={`${oswald.variable} ${inter.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessSchema),
          }}
        />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <meta name="theme-color" content="#1C1C1C" />
      </head>
      <body className="font-inter bg-[#1C1C1C] text-[#F7F5F0] antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
        <FloatingButtons />
      </body>
    </html>
  );
}
