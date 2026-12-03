import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Best Free Vyapar App Alternative (2026) — Voice Billing, GST & Khata | BillGST',
    description: 'Switch to BillGST — the #1 free Vyapar app alternative in India. Get GST billing, AI Voice Billing, WhatsApp PDFs, Inventory, Staff Attendance & GSTR-1/3B free on Mobile & PC.',
    keywords: [
        'vyapar app alternative free',
        'vyapar alternative',
        'mybillbook alternative free',
        'free gst billing software',
        'khatabook vs vyapar vs billgst',
        'free billing app for pc and mobile',
    ],
    alternates: {
        canonical: 'https://billgst.in/vyapar-alternative',
    },
    openGraph: {
        title: 'Best Free Vyapar App Alternative (2026) | BillGST',
        description: 'Save yearly subscription fees! Try BillGST for GST Billing, AI Voice Invoicing, Stock Alerts, Online Dukaan & Staff Attendance.',
        url: 'https://billgst.in/vyapar-alternative',
        siteName: 'BillGST',
        type: 'website',
    },
};

const faqs = [
    {
        q: 'Why is BillGST the best free alternative to Vyapar App?',
        a: 'BillGST combines GST & Non-GST invoicing, AI Voice Billing, Camera Stock Update, Customer Udhaar Khata, Staff Attendance & Salary Slips, Business/Personal Expense Tracking, and GSTR-1/3B/4 reports — working seamlessly on both Mobile & PC.'
    },
    {
        q: 'Can I access my data on both Android Phone and Windows PC?',
        a: 'Yes! Your shop data syncs automatically over cloud between your Android app and desktop browser without paying extra for multi-device licenses.'
    },
    {
        q: 'Does BillGST add previous customer balance on invoice PDFs?',
        a: 'Yes! Every customer PDF invoice shows the invoice total, previous pending balance, and net payable balance automatically.'
    },
];

export default function VyaparAlternativePage() {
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
                            Start Free →
                        </Link>
                    </div>
                </div>
            </nav>

            <section className="bg-slate-900 text-white py-16 md:py-22 px-5">
                <div className="max-w-4xl mx-auto text-center">
                    <span className="inline-block px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 text-xs font-bold uppercase tracking-wider mb-5">
                        #1 Free Vyapar Alternative · Mobile + PC
                    </span>
                    <h1 className="text-3xl md:text-5xl font-black leading-tight mb-5">
                        Best <span className="text-indigo-400">Free Vyapar App Alternative</span> for Indian Shops (2026)
                    </h1>
                    <p className="text-slate-300 text-lg max-w-2xl mx-auto mb-8">
                        Save thousands every year. Get GST Invoices, AI Voice Billing, WhatsApp PDF Share, Online Dukaan, Expense Manager &amp; Staff Attendance in one super-fast app.
                    </p>
                    <Link href="/register" className="inline-block px-8 py-4 bg-indigo-600 hover:bg-indigo-500 text-white font-black rounded-xl shadow-lg transition">
                        Create Free Account in 60s →
                    </Link>
                </div>
            </section>

            <section className="max-w-4xl mx-auto px-5 py-14">
                <h2 className="text-2xl font-black mb-6 text-center">BillGST vs Paid Billing Apps</h2>
                <div className="overflow-x-auto bg-white rounded-2xl border border-slate-200 shadow-sm">
                    <table className="w-full text-left border-collapse text-sm">
                        <thead className="bg-slate-900 text-white">
                            <tr>
                                <th className="p-4">Feature</th>
                                <th className="p-4">BillGST</th>
                                <th className="p-4">Typical Paid Apps</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr className="border-t border-slate-200"><td className="p-4 font-semibold">GST &amp; Non-GST Billing</td><td className="p-4 text-emerald-600 font-bold">Free</td><td className="p-4 text-slate-500">Yearly Plan</td></tr>
                            <tr className="border-t border-slate-200 bg-slate-50"><td className="p-4 font-semibold">AI Voice Command Billing</td><td className="p-4 text-emerald-600 font-bold">Included (Hindi + Eng)</td><td className="p-4 text-slate-500">Limited / Add-on</td></tr>
                            <tr className="border-t border-slate-200"><td className="p-4 font-semibold">Mobile + PC Cloud Sync</td><td className="p-4 text-emerald-600 font-bold">Included Free</td><td className="p-4 text-slate-500">Extra Desktop Plan</td></tr>
                            <tr className="border-t border-slate-200 bg-slate-50"><td className="p-4 font-semibold">Staff Attendance &amp; Salary</td><td className="p-4 text-emerald-600 font-bold">Built-in Free</td><td className="p-4 text-slate-500">Separate App Needed</td></tr>
                            <tr className="border-t border-slate-200"><td className="p-4 font-semibold">Free Online Dukaan Catalog</td><td className="p-4 text-emerald-600 font-bold">1-Click Share</td><td className="p-4 text-slate-500">Paid Tier</td></tr>
                        </tbody>
                    </table>
                </div>
            </section>

            <section className="max-w-4xl mx-auto px-5 pb-16">
                <h2 className="text-2xl font-black mb-5">Frequently Asked Questions</h2>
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
