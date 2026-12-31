/* eslint-disable */
import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from 'react-hot-toast';
import SessionWrapper from "@/app/components/SessionWrapper";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: "#0f172a",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://billgst.in"),
  title: "BillGST: Free GST Billing Software & AI Voice Billing App (2026)",
  description: "100% Free GST Billing Software & Vyapar Alternative. Create GST bills by Voice (Bol Kar Bill Banayein), send WhatsApp PDFs, manage stock, khata & GSTR-1/3B free!",
  keywords: "free gst billing software, gst billing software free, gst billing, vyapar app voice billing feature, voice billing software, vyapar app alternative free, vyapar app voice command billing, gobillgst, invoice maker app, free accounting software india, online dukaan, staff attendance app",
  verification: {
    google: "vPtda0GcH0gspOZA2hOGpfGpCVkT1e21W1AqfpHxCpw",
  },
  alternates: {
    canonical: "./",
  },
  applicationName: "BillGST",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "BillGST",
  },
  formatDetection: {
    telephone: false,
  },
  icons: {
    icon: [
      { url: '/favicon.ico?v=3', sizes: '48x48', type: 'image/x-icon' },
      { url: '/icon-48.png?v=3', sizes: '48x48', type: 'image/png' },
      { url: '/icon-96.png?v=3', sizes: '96x96', type: 'image/png' },
      { url: '/icon.png?v=3', sizes: '192x192', type: 'image/png' },
      { url: '/logo.png?v=3', sizes: '512x512', type: 'image/png' },


    ],
    shortcut: '/favicon.ico?v=3',
    apple: [
      { url: '/apple-icon.png?v=3', sizes: '180x180', type: 'image/png' },
    ],
    other: [
      { rel: 'apple-touch-icon', url: '/apple-icon.png?v=3' },
    ],
  },
  manifest: '/manifest.json',
  openGraph: {
    title: "BillGST: Free GST Billing Software & AI Voice Billing App (2026)",
    description: "100% Free GST Billing Software & Vyapar Alternative. Create GST bills by Voice, send WhatsApp PDFs, track stock, expenses & GSTR returns free!",
    type: "website",
    siteName: 'BillGST',
    url: 'https://billgst.in',
    images: [
      {
        url: '/logo.png',
        width: 512,
        height: 512,
        alt: 'BillGST Best Free Billing App Logo',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'BillGST - 100% Free GST Invoice & Expense App',
    description: 'Grow your business with free billing, inventory, dukaan and attendance management.',
    images: ['/logo.png'],
  },
};

import InstallAppBanner from "@/app/components/InstallAppBanner";
import CapacitorHandler from "@/app/components/CapacitorHandler";
import DeferredTablerCSS from "@/app/components/DeferredTablerCSS";
import NavigationProgress from "@/app/components/NavigationProgress";
import { Analytics } from "@vercel/analytics/next";
import Script from "next/script";

const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <head>
        <meta name="color-scheme" content="light only" />
        <meta name="trustpilot-one-time-domain-verification-id" content="ca7292c9-278c-4db5-84ff-5d94cf8a7e99" />
        <link rel="icon" href="/favicon.ico?v=4" sizes="48x48" type="image/x-icon" />
        <link rel="icon" href="/icon-48.png?v=4" sizes="48x48" type="image/png" />
        <link rel="icon" href="/icon-96.png?v=4" sizes="96x96" type="image/png" />
        <link rel="icon" href="/icon.png?v=4" sizes="192x192" type="image/png" />
        <link rel="shortcut icon" href="/favicon.ico?v=4" />
        <link rel="apple-touch-icon" href="/apple-icon.png?v=4" sizes="180x180" />
        <link rel="preconnect" href="https://billgst.in" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://billgst.in" />
        <link rel="dns-prefetch" href="https://cdn.jsdelivr.net" />
        <noscript>
          <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@tabler/icons-webfont@3.10.0/tabler-icons.min.css"/>
        </noscript>
      </head>
      <body className={`${inter.className} antialiased`} suppressHydrationWarning={true}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([
              {
                "@context": "https://schema.org",
                "@type": "Organization",
                "name": "BillGST",
                "url": "https://billgst.in",
                "logo": "https://billgst.in/logo.png",
                "description": "All-in-one business and personal finance app. Create invoices, manage inventory, track expenses, and manage staff attendance for free.",
                "address": {
                  "@type": "PostalAddress",
                  "addressCountry": "IN"
                },
                "contactPoint": {
                  "@type": "ContactPoint",
                  "email": "billgstapp@gmail.com",
                  "contactType": "customer support"
                }
              },
              {
                "@context": "https://schema.org",
                "@type": "SoftwareApplication",
                "name": "BillGST Business & Expense App",
                "applicationCategory": "BusinessApplication",
                "operatingSystem": "Web, Android, Windows",
                "offers": {
                  "@type": "Offer",
                  "price": "0",
                  "priceCurrency": "INR"
                },
                "description": "Free App for Invoicing, Expense Tracking, Inventory Management, Online Shop and Staff Attendance. Perfect for personal use and small businesses."
              },
              {
                "@context": "https://schema.org",
                "@type": "FAQPage",
                "mainEntity": [
                  {
                    "@type": "Question",
                    "name": "Is BillGST really free?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "Yes. The app is completely free to use. There are no subscription plans or hidden charges."
                    }
                  },
                  {
                    "@type": "Question",
                    "name": "Which GST returns can I generate?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "BillGST generates GSTR-1, GSTR-3B, and GSTR-4 reports from your billing data. Download and upload directly to the GST portal, or share with your CA."
                    }
                  },
                  {
                    "@type": "Question",
                    "name": "How does the camera stock update work?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "Click a photo of any product or its barcode. The AI identifies the item and updates the quantity in your inventory — no manual entry needed."
                    }
                  },
                  {
                    "@type": "Question",
                    "name": "Can I send invoices on WhatsApp?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "Yes. Every invoice can be sent as a PDF directly to any customer's WhatsApp number in one tap — no downloads or email required."
                    }
                  },
                  {
                    "@type": "Question",
                    "name": "What types of invoices can I create?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "Tax invoice, proforma invoice, credit note, debit note, delivery challan — all major invoice formats are supported."
                    }
                  },
                  {
                    "@type": "Question",
                    "name": "How secure is my data?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "All data is encrypted with AES-256 encryption — the same standard used by banks. Only you can access your shop's data."
                    }
                  }
                ]
              }
            ])
          }}
        />
        <SessionWrapper>
          <NavigationProgress />
          {children}
        </SessionWrapper>
        <DeferredTablerCSS />
        <InstallAppBanner />
        <CapacitorHandler />
        <Analytics />
        {GA_MEASUREMENT_ID && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${GA_MEASUREMENT_ID}', { page_path: window.location.pathname });
              `}
            </Script>
          </>
        )}
        <Toaster
          position="top-center"
          containerStyle={{ top: 'calc(env(safe-area-inset-top, 0px) + 60px)' }}
          toastOptions={{
            duration: 4000,
            style: {
              borderRadius: '14px',
              background: '#1e1e2e',
              color: '#e2e8f0',
              fontSize: '13px',
              fontWeight: '500',
              padding: '12px 16px',
              boxShadow: '0 8px 32px rgba(0,0,0,0.25)',
              maxWidth: '320px',
            },
            success: {
              style: {
                background: '#0f2a1e',
                color: '#4ade80',
                border: '1px solid #166534',
              },
              iconTheme: { primary: '#4ade80', secondary: '#0f2a1e' },
            },
            error: {
              style: {
                background: '#2a0f0f',
                color: '#f87171',
                border: '1px solid #991b1b',
              },
              iconTheme: { primary: '#f87171', secondary: '#2a0f0f' },
              duration: 5000,
            },
          }}
        />
        
      </body>
    </html>
  );
}
