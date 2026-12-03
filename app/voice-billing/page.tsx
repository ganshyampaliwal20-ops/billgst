import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Free AI Voice Billing Software (2026) — Vyapar Voice Billing Alternative | BillGST',
    description: 'Create GST invoices in 5 seconds by speaking! BillGST AI Voice Command Billing supports Hindi, Hinglish & English. Best 100% free alternative to Vyapar app voice billing feature.',
    keywords: [
        'vyapar app voice billing feature',
        'voice billing software',
        'vyapar app voice billing',
        'vyapar app voice command billing',
        'voice billing app india',
        'bol kar bill banane wala app',
        'ai invoice generator',
    ],
    alternates: {
        canonical: 'https://billgst.in/voice-billing',
    },
    openGraph: {
        title: 'Free AI Voice Billing Software — Speak & Create GST Invoices in 5s',
        description: 'Bol kar GST bill banayein! Free Voice Command Billing for Kirana, Medical, Retail & Wholesale shops on Mobile & PC.',
        url: 'https://billgst.in/voice-billing',
        siteName: 'BillGST',
        type: 'website',
    },
};

const faqs = [
    {
        q: 'How does BillGST Voice Command Billing work?',
        a: 'Tap the Mic button in BillGST, speak items like "Ramesh ko 2 kg chini aur 1 packet chai ka bill banao", and AI automatically picks products, rates, quantities, and GST from your inventory.'
    },
    {
        q: 'Is BillGST a free alternative to the Vyapar app voice billing feature?',
        a: 'Yes! Unlike paid billing software subscriptions, BillGST gives you AI Voice Billing, WhatsApp PDF sharing, stock tracking, and GST reports free to start with zero credit card needed.'
    },
    {
        q: 'Does Voice Billing work in Hindi and Hinglish?',
        a: 'Yes, BillGST supports Hindi, Hinglish, and English voice commands so any shopkeeper or staff member can create invoices effortlessly.'
    },
    {
        q: 'Can I share voice-generated GST bills on WhatsApp?',
        a: 'Yes, in 1 tap you can send a clean A4, A5, or Thermal PDF bill directly to the customer on WhatsApp along with their previous balance.'
    },
];

export default function VoiceBillingPage() {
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
                        <Link href="/blog" className="text-sm font-semibold text-slate-600 hover:text-indigo-600 hidden sm:inline">Blog</Link>
                        <Link href="/login" className="text-sm font-semibold text-slate-700 hover:text-indigo-600">Login</Link>
                        <Link href="/register" className="px-4 py-2 bg-indigo-600 text-white text-sm font-bold rounded-xl hover:bg-indigo-700 transition">
                            Try Free →
                        </Link>
                    </div>
                </div>
            </nav>

            <section className="bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white py-16 md:py-24 px-5">
                <div className="max-w-4xl mx-auto text-center">
                    <span className="inline-block px-3 py-1 rounded-full bg-indigo-500/20 border border-indigo-400/30 text-indigo-200 text-xs font-bold uppercase tracking-wider mb-5">
                        AI Voice Command Billing · Hindi &amp; English
                    </span>
                    <h1 className="text-3xl md:text-5xl font-black leading-tight mb-5">
                        Bol Kar GST Bill Banayein — <span className="text-emerald-400">Free Voice Billing Software</span>
                    </h1>
                    <p className="text-slate-300 text-lg md:text-xl max-w-2xl mx-auto mb-8">
                        Looking for the Vyapar app voice billing feature without yearly fees? Speak items into your phone or PC and generate GST invoices, WhatsApp PDFs &amp; stock updates in 5 seconds.
                    </p>
                    <div className="flex flex-wrap justify-center gap-4">
                        <Link href="/register" className="px-7 py-3.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black rounded-xl shadow-lg transition">
                            Start Free Voice Billing →
                        </Link>
                        <Link href="/vyapar-alternative" className="px-7 py-3.5 bg-white/10 hover:bg-white/20 text-white font-bold rounded-xl border border-white/20 transition">
                            Compare vs Vyapar
                        </Link>
                    </div>
                </div>
            </section>

            <section className="max-w-5xl mx-auto px-5 py-14">
                <h2 className="text-2xl md:text-3xl font-black text-center mb-10">3 Easy Steps to Create Voice Invoices</h2>
                <div className="grid md:grid-cols-3 gap-6">
                    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                        <div className="text-2xl mb-3">🎙️</div>
                        <h3 className="font-bold text-lg mb-2">1. Tap the Mic Icon</h3>
                        <p className="text-slate-600 text-sm">Open BillGST on Android Mobile or PC browser and tap the AI Voice Assistant button.</p>
                    </div>
                    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                        <div className="text-2xl mb-3">🗣️</div>
                        <h3 className="font-bold text-lg mb-2">2. Speak Items Naturally</h3>
                        <p className="text-slate-600 text-sm">Say: &ldquo;2 kg Aata, 1 bottle Oil for Suresh&rdquo;. Works smoothly in Hindi, Hinglish, and English.</p>
                    </div>
                    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                        <div className="text-2xl mb-3">📲</div>
                        <h3 className="font-bold text-lg mb-2">3. Save &amp; Send WhatsApp PDF</h3>
                        <p className="text-slate-600 text-sm">GST, total, stock deduction, and previous customer balance update automatically. Share PDF in 1 click.</p>
                    </div>
                </div>
            </section>

            <section className="max-w-4xl mx-auto px-5 pb-16">
                <h2 className="text-2xl font-black mb-6">Voice Billing FAQs</h2>
                <div className="space-y-3">
                    {faqs.map((faq, i) => (
                        <details key={i} open={i === 0} className="bg-white border border-slate-200 rounded-xl p-4">
                            <summary className="font-bold cursor-pointer text-slate-900">{faq.q}</summary>
                            <p className="text-slate-600 text-sm mt-2 leading-relaxed">{faq.a}</p>
                        </details>
                    ))}
                </div>
            </section>
        </main>
    );
}
