import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const poppins = Poppins({ variable: "--font-poppins", subsets: ["latin"], weight: ["400", "600", "700", "800"] });

export const metadata: Metadata = {
  title: "Outstation Cab Service in Pune | CityCab",
  description: "Book reliable Pune outstation and intercity cabs with CityCab for airport transfers, local rentals and long-distance travel.",
  openGraph: {
    title: "Outstation Cab Service in Pune | CityCab",
    description: "Reliable outstation and intercity cab service from Pune.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const localBusiness = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "Intercity Rides",
    description: "Outstation and intercity cab service in Pune.",
    telephone: "+91 88059 63225",
    email: "support@cabforintercityride.com",
    address: { "@type": "PostalAddress", addressLocality: "Pune", addressRegion: "Maharashtra", addressCountry: "IN", postalCode: "411047", streetAddress: "Dadaji Vasti, Lohgaon" },
  };

  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href="/css/style.css"/>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusiness) }} />
      </head>
      <body className={`${inter.variable} ${poppins.variable}`}>
        {children}
        <Script src="/js/main.js" strategy="afterInteractive"/>
      </body>
    </html>
  );
}
