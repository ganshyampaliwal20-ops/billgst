import Link from 'next/link';
import type { Metadata } from 'next';
import GstCalculatorClient from './GstCalculatorClient';

export const metadata: Metadata = {
  title: 'Free GST Calculator Online India (2026) — Inclusive & Exclusive | BillGST',
  description:
    'Calculate GST online free for 5%, 12%, 18%, and 28% slabs. Instant CGST, SGST, and IGST breakup for GST Exclusive & Inclusive amounts. Formula, chart & free invoice maker.',
  keywords: [
    'gst calculator',
    'gst calculator india',
    'online gst calculator free',
    'gst inclusive exclusive calculator',
    'gst kaise nikalte hain',
    'cgst sgst igst calculator',
    'free gst billing software',
  ],
  alternates: {
    canonical: 'https://billgst.in/gst-calculator',
  },
  openGraph: {
    title: 'Free Online GST Calculator India (2026) | BillGST',
    description: 'Instant Inclusive & Exclusive GST calculator with CGST, SGST, IGST breakup.',
    url: 'https://billgst.in/gst-calculator',
    siteName: 'BillGST',
    type: 'website',
  },
};

const faqs = [
  {
    q: 'How to calculate GST Exclusive amount in India?',
    a: 'For GST Exclusive calculation, GST Amount = (Original Price × GST Rate%) / 100, and Net Total = Original Price + GST Amount. For example, 18% GST on ₹1,000 equals ₹180 GST and ₹1,180 total.',
  },
  {
    q: 'How to remove GST from a GST Inclusive price?',
    a: 'For GST Inclusive price, Base Amount = Total Amount / (1 + GST Rate / 100), and GST Amount = Total Amount - Base Amount. For ₹1,180 inclusive of 18% GST, base price is ₹1,000 and GST is ₹180.',
  },
  {
    q: 'When do CGST+SGST vs IGST apply?',
    a: 'When buyer and seller are in the same state (intra-state), GST splits equally into CGST and SGST. When selling to another state (inter-state), full IGST applies.',
  },
];

export default function GstCalculatorPage() {
  const schemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: 'BillGST Online GST Calculator',
      url: 'https://billgst.in/gst-calculator',
      applicationCategory: 'FinanceApplication',
      operatingSystem: 'Web, Android',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://billgst.in' },
        { '@type': 'ListItem', position: 2, name: 'Free GST Calculator', item: 'https://billgst.in/gst-calculator' },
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
            <Link href="/free-invoice-generator" className="hidden sm:inline-block text-sm font-bold text-slate-600 hover:text-indigo-600">
              Free Bill Maker
            </Link>
            <Link href="/register" className="px-4 py-2 bg-indigo-600 text-white text-xs sm:text-sm font-bold rounded-xl hover:bg-indigo-700 transition">
              Free Sign Up
            </Link>
          </div>
        </div>
      </nav>

      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <span className="inline-block px-3.5 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-extrabold uppercase tracking-wider mb-3">
            100% Free Tool · No Login Needed
          </span>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 leading-tight mb-3">
            Free Online GST Calculator India (2026)
          </h1>
          <p className="text-slate-600 text-sm sm:text-base">
            Calculate Exclusive (+GST) or Inclusive (reverse GST) tax amounts instantly with accurate CGST, SGST, and IGST breakup.
          </p>
        </div>

        <GstCalculatorClient />

        {/* Formula & GST Slabs */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
            <h2 className="text-lg font-extrabold text-slate-900 mb-3">GST Calculation Formulas</h2>
            <ul className="space-y-3 text-sm text-slate-700">
              <li>
                <strong>Add GST (Exclusive):</strong> GST Amount = (Amount × GST%) ÷ 100
              </li>
              <li>
                <strong>Remove GST (Inclusive):</strong> Base Amount = Total ÷ (1 + GST% ÷ 100)
              </li>
              <li>
                <strong>Intra-State Sale:</strong> CGST = GST ÷ 2, SGST = GST ÷ 2
              </li>
            </ul>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
            <h2 className="text-lg font-extrabold text-slate-900 mb-3">More Free Business Tools</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm font-bold">
              <Link href="/free-invoice-generator" className="p-3 rounded-xl bg-slate-50 border border-slate-200 hover:border-indigo-400 text-indigo-700">
                🧾 Free Invoice Generator
              </Link>
              <Link href="/voice-billing" className="p-3 rounded-xl bg-slate-50 border border-slate-200 hover:border-indigo-400 text-indigo-700">
                🎙️ Voice Billing AI
              </Link>
              <Link href="/vyapar-alternative" className="p-3 rounded-xl bg-slate-50 border border-slate-200 hover:border-indigo-400 text-indigo-700">
                ⚡ Free Vyapar Alternative
              </Link>
              <Link href="/blog" className="p-3 rounded-xl bg-slate-50 border border-slate-200 hover:border-indigo-400 text-indigo-700">
                📚 GST & Business Guides
              </Link>
            </div>
          </div>
        </div>

        {/* Embed Widget for Backlinks (CA Sites & Bloggers) */}
        <section className="mt-10 bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm">
          <h2 className="text-lg sm:text-xl font-black text-slate-900 mb-2">
            Embed This Free GST Calculator on Your Website or Blog
          </h2>
          <p className="text-slate-600 text-xs sm:text-sm mb-3">
            Running a CA, tax, or business website? Copy and paste this HTML code to embed our free live GST calculator widget for your visitors:
          </p>
          <pre className="bg-slate-900 text-emerald-300 text-xs p-4 rounded-2xl overflow-x-auto select-all">{`<iframe src="https://billgst.in/embed/gst-calculator" width="100%" height="580" style="border:0;border-radius:16px;" loading="lazy" title="Free GST Calculator"></iframe>\n<p style="font-size:12px;">Powered by <a href="https://billgst.in/gst-calculator" target="_blank" rel="noopener">BillGST Free GST Billing Software</a></p>`}</pre>
        </section>

        {/* FAQs */}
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
