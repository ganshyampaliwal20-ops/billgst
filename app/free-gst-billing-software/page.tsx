import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Free GST Billing Software India (2026) — Mobile & PC Invoice Maker | BillGST',
    description: 'Download or use India’s best 100% Free GST Billing Software on Mobile & PC. Create GST invoices, E-Way bills, quotations, manage stock, khata & GSTR-1/3B/4 reports free.',
    keywords: [
        'free gst billing software',
        'gst billing software free',
        'gst billing',
        'gst invoice maker app',
        'free billing software for pc',
        'free gst billing app android',
    ],
    alternates: {
        canonical: 'https://billgst.in/free-gst-billing-software',
    },
    openGraph: {
        title: 'Free GST Billing Software for Mobile & PC (2026) | BillGST',
        description: 'Create Tax Invoices, Bill of Supply, Quotations, GSTR-1/3B reports & send WhatsApp PDFs — 100% Free.',
        url: 'https://billgst.in/free-gst-billing-software',
        siteName: 'BillGST',
        type: 'website',
    },
};

const faqs = [
    {
        q: 'Which is the best free GST billing software for small shops in India?',
        a: 'BillGST provides fast GST & Non-GST invoicing, Thermal 3-inch & A4/A5 PDFs, automatic CGST/SGST/IGST calculations, inventory alerts, and WhatsApp sharing free for Indian shopkeepers.'
    },
    {
        q: 'Can I generate GSTR-1, GSTR-3B, and GSTR-4 from BillGST?',
        a: 'Yes! Your invoices automatically compile into GSTR-1, GSTR-3B, and GSTR-4 summary reports ready to download and share with your CA.'
    },
    {
        q: 'Does BillGST work with thermal printers and barcode scanners?',
        a: 'Yes! BillGST supports A4, A5, and 80mm/58mm thermal receipt print formats, plus both mobile camera barcode scanning and USB barcode scanners.'
    },
];

export default function FreeGstBillingSoftwarePage() {
    const schema = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqs.map((f) => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
    };

    return (
        <main className="min-h-screen bg-slate-50 text-slate-900">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

            <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-slate-200">
                <div className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between">
                    <Link href="/" className="font-black text-xl text-slate-900 flex items-center gap-2">
                        <img src="/logo.png" alt="BillGST Logo" className="w-8 h-8 rounded-lg object-contain" />
                        BillGST
                    </Link>
                    <div className="flex items-center gap-3">
                        <Link href="/voice-billing" className="text-sm font-semibold text-slate-600 hover:text-indigo-600 hidden sm:inline">Voice Billing</Link>
                        <Link href="/blog" className="text-sm font-semibold text-slate-600 hover:text-indigo-600 hidden sm:inline">Blog</Link>
                        <Link href="/register" className="px-4 py-2 bg-indigo-600 text-white text-sm font-bold rounded-xl hover:bg-indigo-700 transition">
                            Use Free Online →
                        </Link>
                    </div>
                </div>
            </nav>

            <section className="bg-gradient-to-br from-indigo-950 via-slate-900 to-blue-950 text-white py-16 md:py-22 px-5">
                <div className="max-w-4xl mx-auto text-center">
                    <span className="inline-block px-3 py-1 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-200 text-xs font-bold uppercase tracking-wider mb-5">
                        100% Free GST Billing Software · No Credit Card
                    </span>
                    <h1 className="text-3xl md:text-5xl font-black leading-tight mb-5">
                        Free GST Billing Software &amp; Invoice Maker for India (2026)
                    </h1>
                    <p className="text-slate-300 text-lg max-w-2xl mx-auto mb-8">
                        Make GST Tax Invoices, Bill of Supply, Quotations, and Delivery Challans in seconds. Includes Thermal/A4 PDF, WhatsApp Share, Stock Alerts &amp; GSTR Reports.
                    </p>
                    <div className="flex flex-wrap justify-center gap-4">
                        <Link href="/register" className="px-8 py-4 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black rounded-xl shadow-lg transition">
                            Start Free GST Billing →
                        </Link>
                        <Link href="/login" className="px-7 py-4 bg-white/10 hover:bg-white/20 text-white font-bold rounded-xl border border-white/20 transition">
                            Login to Dashboard
                        </Link>
                    </div>
                </div>
            </section>

            <section className="max-w-5xl mx-auto px-5 py-14">
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    <div className="bg-white p-6 rounded-2xl border border-slate-200">
                        <h3 className="font-bold text-lg mb-2">🧾 Instant GST &amp; Non-GST Bills</h3>
                        <p className="text-slate-600 text-sm">Auto CGST, SGST, IGST calculation with HSN/SAC codes and custom invoice templates.</p>
                    </div>
                    <div className="bg-white p-6 rounded-2xl border border-slate-200">
                        <h3 className="font-bold text-lg mb-2">🎙️ AI Voice Billing Included</h3>
                        <p className="text-slate-600 text-sm">Create bills just by speaking in Hindi or English — no slow typing at the counter.</p>
                    </div>
                    <div className="bg-white p-6 rounded-2xl border border-slate-200">
                        <h3 className="font-bold text-lg mb-2">📦 Stock, Barcode &amp; Expiry</h3>
                        <p className="text-slate-600 text-sm">Scan barcodes via mobile camera, get low-stock warnings, and track expiry dates.</p>
                    </div>
                    <div className="bg-white p-6 rounded-2xl border border-slate-200">
                        <h3 className="font-bold text-lg mb-2">📲 1-Click WhatsApp PDF</h3>
                        <p className="text-slate-600 text-sm">Send professional bills with UPI payment link &amp; previous pending balance directly on WhatsApp.</p>
                    </div>
                    <div className="bg-white p-6 rounded-2xl border border-slate-200">
                        <h3 className="font-bold text-lg mb-2">📊 GSTR-1, 3B &amp; Profit Reports</h3>
                        <p className="text-slate-600 text-sm">Export CA-ready GST return data, daily sales, and profit/expense reports in Excel/PDF.</p>
                    </div>
                    <div className="bg-white p-6 rounded-2xl border border-slate-200">
                        <h3 className="font-bold text-lg mb-2">👥 Staff Attendance &amp; Khata</h3>
                        <p className="text-slate-600 text-sm">Manage customer udhaar khata, daily expenses, and staff salary slips in the same app.</p>
                    </div>
                </div>
            </section>

            <section className="max-w-4xl mx-auto px-5 pb-16">
                <h2 className="text-2xl font-black mb-5">FAQs</h2>
                <div className="space-y-3">
                    {faqs.map((faq, i) => (
                        <details key={i} open={i === 0} className="bg-white border border-slate-200 rounded-xl p-4">
                            <summary className="font-bold cursor-pointer">{faq.q}</summary>
                            <p className="text-slate-600 text-sm mt-2">{faq.a}</p>
                        </details>
                    ))}
                </div>
            </section>
        </main>
    );
}
