import type { Metadata } from "next"

/**
 * Site metadata configuration
 * Customize this file with your own information for SEO and social media sharing
 */
export const siteMetadata = {
  /**
   * Site title (shown in browser tabs and search results)
   */
  title: "PT Gaspoll Management Center",

  /**
   * Site description (shown in search results and social media)
   */
  description:
    "Situs resmi PT Gaspoll Management Center — pusat manajemen unit bisnis kuliner di Yogyakarta. Informasi layanan, lowongan kerja, dan kontak perusahaan.",

  /**
   * Keywords for SEO
   */
  keywords: [
  "Manajemen",
  "Kuliner",
  "Gudang",
  "Rekrutmen",
  "PT Gaspoll",
  "Yogyakarta",
  ],

  /**
   * Author information
   */
  author: {
    name: "PT Gaspoll Management Center",
    url: "",
  },

  /**
   * Base URL of your website (used for canonical URLs and Open Graph)
   */
  // Use a sensible default for dev if a production URL isn't available yet.
  siteUrl: "http://localhost:3000",

  /**
   * Social media handles
   */
  social: {
    twitter: "",
  },

  /**
   * Open Graph image (for social media sharing)
   * Path to your og-image.png in the public folder
   */
  ogImage: "/og-image.png",
}

/**
 * Generate the complete metadata object for Next.js
 * This is used in layout.tsx
 */
export const metadata: Metadata = {
  title: siteMetadata.title,
  description: siteMetadata.description,
  keywords: siteMetadata.keywords,
  authors: [{ name: siteMetadata.author.name, url: siteMetadata.author.url }],
  creator: siteMetadata.author.name,
  publisher: siteMetadata.author.name,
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
  icons: {
    icon: "/icons/favicon.ico",
    shortcut: "/icons/favicon.ico",
    apple: "/icons/favicon.ico",
  },
  metadataBase: new URL(siteMetadata.siteUrl),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    title: siteMetadata.title,
    description: siteMetadata.description,
    url: siteMetadata.siteUrl,
    siteName: siteMetadata.title,
    images: [
      {
        url: siteMetadata.ogImage,
        width: 1200,
        height: 630,
        alt: siteMetadata.title,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteMetadata.title,
    description: siteMetadata.description,
    creator: siteMetadata.social.twitter,
    images: [siteMetadata.ogImage],
  },
  category: "technology",
}
