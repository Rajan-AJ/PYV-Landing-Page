import type { Metadata } from "next";
import { Poppins, Inter } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import StickyWhatsApp from "@/components/StickyWhatsApp";
import MobileCTABar from "@/components/MobileCTABar";
import { heroImage, packages, site } from "@/lib/data";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

const title = "Singapore & Malaysia Tour Packages from Chennai | PickYourVacay";
const description =
  "Customized Singapore and Malaysia holiday packages with visa help, easy EMI and 24/7 WhatsApp support. Vegetarian and Jain-friendly tours available. Get your quote today.";

export const metadata: Metadata = {
  metadataBase: new URL(site.canonicalUrl),
  title,
  description,
  alternates: {
    canonical: site.canonicalUrl,
  },
  openGraph: {
    title,
    description,
    url: site.canonicalUrl,
    siteName: site.name,
    images: [{ url: heroImage.src }],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [heroImage.src],
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: "Singapore & Malaysia Tour Packages",
    description,
    image: heroImage.src,
    brand: {
      "@type": "TravelAgency",
      name: site.name,
      telephone: site.phone,
      email: site.email,
      address: site.address,
    },
    offers: packages.map((pkg) => ({
      "@type": "Offer",
      name: pkg.name,
      priceCurrency: "INR",
      price: pkg.price.replace(/[^0-9]/g, ""),
      availability: "https://schema.org/InStock",
      url: site.canonicalUrl,
    })),
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.7",
      reviewCount: "15000",
      bestRating: "5",
    },
  };

  return (
    <html lang="en" className={`${poppins.variable} ${inter.variable}`}>
      <body className="flex min-h-full flex-col antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <StickyWhatsApp />
        <MobileCTABar />
      </body>
    </html>
  );
}
