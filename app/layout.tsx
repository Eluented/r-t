import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL('https://rosalindstuition.com'),
  applicationName: "Rosalind's Tuition",
  manifest: '/manifest.webmanifest',
  title: {
    default: "Rosalind Tutor | Private Tutor in Edgware, Barnet & Finchley",
    template: "%s | Rosalind's Tuition"
  },
  description: "Rosalind Tutor provides one-to-one Maths and English tutoring in Edgware, Barnet, Finchley, Mill Hill, Hampstead, Harrow, Watford, Radlett and surrounding North West London and Hertfordshire areas. 30+ years of SEN, dyslexia, dyscalculia, EAL and exam tutoring experience.",
  keywords: ["rosalind tutor", "rosalind tuition", "private tutor edgware", "private tutor barnet", "private tutor finchley", "maths tutor finchley", "english tutor finchley", "maths tutor near me", "english tutor near me", "maths tutor north west london", "english tutor edgware", "SEN tutor barnet", "dyslexia tutor north london", "dyscalculia tutor london", "11+ tutor edgware", "EAL tutor finchley", "home tutor hertfordshire", "private tutor watford", "private tutor radlett", "one-to-one tutoring", "Key Stage 1 tutor", "Key Stage 2 tutor", "phonics tutor"],
  authors: [{ name: "Rosalind" }],
  creator: "Rosalind's Tuition",
  category: 'education',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  icons: {
    icon: [
      {
        url: '/favicon.ico',
        type: 'image/x-icon',
      },
      {
        url: '/favicon.svg',
        type: 'image/svg+xml',
      },
    ],
    shortcut: '/favicon.ico',
    apple: '/favicon.ico',
  },
  alternates: {
    canonical: 'https://rosalindstuition.com',
    languages: {
      'en-GB': 'https://rosalindstuition.com',
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_GB',
    url: 'https://rosalindstuition.com',
    title: "Rosalind Tutor | Private Tutor in Edgware, Barnet & Finchley",
    description: "Experienced private tutor for Maths, English and SEN support across Edgware, Barnet, Finchley, Hertfordshire and surrounding North West London areas.",
    siteName: "Rosalind's Tuition",
    images: [
      {
        url: '/opengraph-image',
        width: 1200,
        height: 630,
        alt: "Rosalind's Tuition - Specialist Maths and English Tutoring",
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: "Rosalind Tutor | Private Tutor in Edgware, Barnet & Finchley",
    description: "Private tutor for Maths, English and SEN support across North West London and Hertfordshire.",
    images: ['/twitter-image'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION,
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#059669',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="shortcut icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/favicon.ico" />
      </head>
      <body className={inter.className}>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
