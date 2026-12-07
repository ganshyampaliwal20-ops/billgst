import Link from 'next/link';
import type { Metadata } from 'next';
import InvoiceGeneratorClient from './InvoiceGeneratorClient';

export const metadata: Metadata = {
  title: 'Free GST Invoice Generator Online Without Login — Download PDF (2026) | BillGST',
  description:
    'Create and download GST Tax Invoice PDF online free without login or watermark. Auto CGST/SGST calculation for Indian shops, freelancers & wholesalers.',
  keywords: [
    'free gst invoice generator',
    'gst bill generator without login',
    'free invoice maker online india',
    'gst bill format pdf download',
    'free tax invoice maker',
    'free gst billing software',
  ],
  alternates: {
    canonical: 'https://billgst.in/free-invoice-generator',
  },
  openGraph: {
    title: 'Free GST Invoice Generator Online Without Login | BillGST',
    description: 'Make & download clean GST tax invoice PDFs in 30 seconds — zero login required.',
    url: 'https://billgst.in/free-invoice-generator',
    siteName: 'BillGST',
    type: 'website',
  },
};

const faqs = [
  {
    q: 'Can I download a GST invoice PDF without creating an account?',
    a: 'Yes! Use this free GST invoice generator to enter your shop name, customer name, items, and GST rate, then click Download Free PDF immediately with zero signup.',
  },
  {
    q: 'How can I save bills, track udhaar khata, and send invoices on WhatsApp?',
    a: 'Create a free account on BillGST (Web or Android Play Store) to store unlimited invoices, send WhatsApp PDFs in 1 tap, update stock by camera, and create bills by voice.',
  },
];

export default function FreeInvoiceGeneratorPage() {
  const schemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: 'BillGST Free Online Invoice Generator',
      url: 'https://billgst.in/free-invoice-generator',
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web, Android',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://billgst.in' },
        { '@type': 'ListItem', position: 2, name: 'Free GST Invoice Generator', item: 'https://billgst.in/free-invoice-generator' },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  ];

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas) }} />

      <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <Link href="/" className="font-black text-xl text-slate-900 flex items-center gap-2">
            <img src="/logo.png" alt="BillGST Logo" className="w-8 h-8 rounded-lg object-contain" />
            BillGST
          </Link>
          <div className="flex items-center gap-2 sm:gap-3">
            <Link href="/gst-calculator" className="hidden sm:inline-block text-sm font-bold text-slate-600 hover:text-indigo-600">
              GST Calculator
            </Link>
            <Link href="/register" className="px-4 py-2 bg-indigo-600 text-white text-xs sm:text-sm font-bold rounded-xl hover:bg-indigo-700 transition">
              Free Account
            </Link>
          </div>
        </div>
      </nav>

      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <span className="inline-block px-3.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-extrabold uppercase tracking-wider mb-3">
            Instant PDF Download · Zero Login
          </span>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 leading-tight mb-3">
            Free GST Invoice Generator Online (2026)
          </h1>
          <p className="text-slate-600 text-sm sm:text-base">
            Create clean GST tax invoices in seconds, auto-calculate CGST & SGST, and download printable PDFs directly.
          </p>
        </div>

        <InvoiceGeneratorClient />

        <section className="mt-10 bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm">
          <h2 className="text-xl sm:text-2xl font-black text-slate-900 mb-4">Frequently Asked Questions</h2>
          <div className="space-y-3">
            {faqs.map((f, i) => (
              <details key={i} className="bg-slate-50 border border-slate-200 rounded-2xl p-4">
                <summary className="font-bold text-slate-900 cursor-pointer text-sm sm:text-base">{f.q}</summary>
                <p className="text-slate-600 mt-2 text-sm leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
        </section>
      </section>
    </main>
  );
}
