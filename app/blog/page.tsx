import Link from 'next/link';
import { FaArrowLeft, FaCalendar, FaArrowRight, FaFire, FaClock } from 'react-icons/fa';
import { blogPosts } from '@/lib/blog-data';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'BillGST Blog - Free GST Billing Software, Voice Billing & Business Guides',
    description: 'Free GST billing software guides, AI Voice Billing tutorials, Vyapar alternatives, GSTR-1/3B filing tips & small business growth hacks for Indian shopkeepers.',
    keywords: [
        'free gst billing software',
        'gst billing software free',
        'vyapar app voice billing feature',
        'voice billing software',
        'vyapar app alternative free',
        'GST 2.0 updates',
        'e-invoice tutorial',
        'GSTR filing guide',
    ],
    openGraph: {
        title: 'BillGST Blog - Free GST Billing & AI Voice Billing Guides',
        description: 'Latest GST updates, AI voice billing guides, and business growth tips for Indian entrepreneurs.',
        url: 'https://billgst.in/blog',
        siteName: 'BillGST',
        locale: 'en_IN',
        type: 'website',
    },
    twitter: {
        card: 'summary_large_image',
        title: 'BillGST Blog - Free GST Billing & Voice Billing Tips',
        description: 'Latest GST updates and billing tips for Indian businesses',
        creator: '@billgst',
    },
    alternates: {
        canonical: 'https://billgst.in/blog',
    },
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
        },
    },
};

function getCategoryStyle(category: string) {
    const c = (category || '').toLowerCase();
    if (c.includes('voice')) {
        return {
            gradient: 'from-emerald-600 via-teal-600 to-cyan-700',
            pill: 'bg-emerald-50 text-emerald-700 border-emerald-200',
            badge: '🎙️ Voice AI',
        };
    }
    if (c.includes('gst')) {
        return {
            gradient: 'from-indigo-600 via-blue-600 to-indigo-800',
            pill: 'bg-indigo-50 text-indigo-700 border-indigo-200',
            badge: '🧾 GST Guide',
        };
    }
    if (c.includes('feature') || c.includes('app')) {
        return {
            gradient: 'from-violet-600 via-indigo-600 to-purple-800',
            pill: 'bg-violet-50 text-violet-700 border-violet-200',
            badge: '⚡ Smart Feature',
        };
    }
    return {
        gradient: 'from-slate-800 via-indigo-900 to-slate-900',
        pill: 'bg-blue-50 text-blue-700 border-blue-200',
        badge: '📈 Business Tip',
    };
}

function getReadMins(content: string) {
    const words = (content || '').trim().split(/\s+/).length;
    return Math.max(2, Math.round(words / 180));
}

export default function BlogPage() {
    // Prioritize newest/highest-CTR guides first cleanly without mutating original array
    const orderedPosts = [...blogPosts].reverse();
    const featuredPost = orderedPosts.find((p) => p.slug === 'vyapar-app-voice-billing-feature-alternative') || orderedPosts[0];
    const gridPosts = orderedPosts.filter((p) => p.slug !== featuredPost?.slug);

    return (
        <main className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
            {/* Android Safe Area Status Bar Protector */}
            <div className="w-full bg-[#0f172a] shrink-0 md:hidden" style={{ height: 'env(safe-area-inset-top, 0px)' }} />

            {/* Sticky Top Navbar */}
            <nav className="w-full border-b border-slate-200 bg-white/95 backdrop-blur-md sticky top-0 z-50">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
                    <Link
                        href="/"
                        className="inline-flex items-center gap-2 text-sm font-bold text-slate-700 hover:text-indigo-600 transition px-3 py-2 rounded-xl hover:bg-slate-100"
                    >
                        <FaArrowLeft className="text-indigo-600" />
                        <span>Home</span>
                    </Link>

                    <div className="flex items-center gap-2">
                        <img src="/logo.png" alt="BillGST" className="w-7 h-7 rounded-lg object-contain" />
                        <span className="font-black text-base sm:text-lg text-slate-900 tracking-tight">BillGST Blog</span>
                    </div>

                    <Link
                        href="/register"
                        className="inline-flex items-center px-3.5 py-2 bg-indigo-600 text-white text-xs sm:text-sm font-bold rounded-xl hover:bg-indigo-700 transition shadow-sm whitespace-nowrap"
                    >
                        Try Free
                    </Link>
                </div>
            </nav>

            {/* Centered Container */}
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 w-full flex-1">
                {/* Page Header */}
                <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-12">
                    <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-extrabold uppercase tracking-wider mb-4">
                        <FaFire className="text-orange-500" /> GST, Voice Billing &amp; Dukaan Guides
                    </span>
                    <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 mb-3 tracking-tight leading-tight">
                        Grow Your Business Smarter
                    </h1>
                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                        Easy Hindi &amp; English guides on Free GST Billing, AI Voice Invoicing, Stock Alerts, and Business Savings.
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-2 mt-5">
                        <Link href="/gst-calculator" className="px-3.5 py-2 rounded-xl bg-white border border-slate-200 hover:border-indigo-400 text-xs font-extrabold text-indigo-700 shadow-sm transition">
                            🧮 Free GST Calculator
                        </Link>
                        <Link href="/free-invoice-generator" className="px-3.5 py-2 rounded-xl bg-white border border-slate-200 hover:border-indigo-400 text-xs font-extrabold text-indigo-700 shadow-sm transition">
                            🧾 Free Bill Maker
                        </Link>
                        <Link href="/voice-billing" className="px-3.5 py-2 rounded-xl bg-white border border-slate-200 hover:border-indigo-400 text-xs font-extrabold text-emerald-700 shadow-sm transition">
                            🎙️ Voice Billing AI
                        </Link>
                        <Link href="/vyapar-alternative" className="px-3.5 py-2 rounded-xl bg-white border border-slate-200 hover:border-indigo-400 text-xs font-extrabold text-slate-700 shadow-sm transition">
                            ⚡ Vyapar Alternative
                        </Link>
                    </div>
                </div>

                {/* Featured Spotlight Card */}
                {featuredPost && (
                    <Link
                        href={`/blog/${featuredPost.slug}`}
                        className="group block mb-8 sm:mb-10 rounded-3xl overflow-hidden bg-gradient-to-br from-slate-900 via-indigo-950 to-blue-950 text-white shadow-xl border border-indigo-500/20 hover:shadow-2xl transition-all duration-300"
                    >
                        <div className="p-6 sm:p-8 md:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
                            <div className="max-w-2xl">
                                <div className="flex flex-wrap items-center gap-2.5 mb-3">
                                    <span className="px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-xs font-extrabold">
                                        🔥 Most Popular Guide
                                    </span>
                                    <span className="text-xs text-slate-300 font-medium inline-flex items-center gap-1">
                                        <FaClock /> {getReadMins(featuredPost.content)} min read
                                    </span>
                                </div>
                                <h2 className="text-xl sm:text-2xl md:text-3xl font-black mb-3 leading-snug group-hover:text-emerald-300 transition-colors">
                                    {featuredPost.title}
                                </h2>
                                <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-5 line-clamp-2">
                                    {featuredPost.description}
                                </p>
                                <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-slate-900 font-extrabold text-sm group-hover:bg-emerald-400 transition-colors">
                                    Read Featured Guide <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
                                </span>
                            </div>
                        </div>
                    </Link>
                )}

                {/* Blog Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-7">
                    {gridPosts.map((post) => {
                        const style = getCategoryStyle(post.category);
                        const mins = getReadMins(post.content);
                        return (
                            <Link
                                key={post.slug}
                                href={`/blog/${post.slug}`}
                                className="group bg-white rounded-2xl border border-slate-200/90 overflow-hidden shadow-sm hover:shadow-xl hover:border-indigo-300 transition-all duration-300 hover:-translate-y-1 flex flex-col"
                            >
                                {/* Card Top Banner */}
                                <div className={`bg-gradient-to-br ${style.gradient} p-5 sm:p-6 text-white relative overflow-hidden min-h-[156px] flex flex-col justify-between`}>
                                    <div className="absolute -right-8 -top-8 w-28 h-28 rounded-full bg-white/10 blur-xl pointer-events-none" />
                                    <div className="flex items-center justify-between gap-2 relative z-10 mb-3">
                                        <span className="bg-white/20 backdrop-blur-md text-white text-[11px] font-bold px-2.5 py-1 rounded-full border border-white/25">
                                            {style.badge}
                                        </span>
                                        <span className="text-[11px] text-white/85 font-semibold inline-flex items-center gap-1">
                                            <FaClock size={10} /> {mins}m read
                                        </span>
                                    </div>
                                    <h3 className="text-lg sm:text-xl font-extrabold relative z-10 leading-snug line-clamp-2 group-hover:underline decoration-white/60 underline-offset-4">
                                        {post.title}
                                    </h3>
                                </div>

                                {/* Card Body */}
                                <div className="p-5 sm:p-6 flex flex-col flex-grow">
                                    <div className="flex items-center justify-between gap-2 text-xs text-slate-500 mb-3">
                                        <span className="inline-flex items-center gap-1.5 font-medium">
                                            <FaCalendar className="text-indigo-500" /> {post.date}
                                        </span>
                                        <span className={`px-2 py-0.5 rounded-md border text-[11px] font-bold ${style.pill}`}>
                                            {post.category}
                                        </span>
                                    </div>

                                    <p className="text-slate-600 mb-5 line-clamp-3 text-sm leading-relaxed flex-grow">
                                        {post.description}
                                    </p>

                                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-indigo-600 font-extrabold text-sm">
                                        <span>Read Full Guide</span>
                                        <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-indigo-50 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                                            <FaArrowRight size={12} />
                                        </span>
                                    </div>
                                </div>
                            </Link>
                        );
                    })}
                </div>

                {/* Bottom CTA Card */}
                <section className="mt-12 sm:mt-16 rounded-3xl bg-gradient-to-br from-indigo-950 via-slate-900 to-indigo-900 text-white p-7 sm:p-12 text-center shadow-xl relative overflow-hidden">
                    <div className="absolute -top-16 -right-16 w-48 h-48 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none" />
                    <div className="absolute -bottom-16 -left-16 w-48 h-48 bg-emerald-500/15 rounded-full blur-3xl pointer-events-none" />
                    <div className="relative z-10 max-w-2xl mx-auto">
                        <h2 className="text-2xl sm:text-3xl font-black mb-3">
                            Ready to Simplify Your Billing?
                        </h2>
                        <p className="text-slate-300 text-sm sm:text-base mb-7 leading-relaxed">
                            Create GST/Non-GST bills by voice, send WhatsApp PDFs, and manage stock &amp; attendance in 60 seconds — 100% Free to start.
                        </p>
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                            <Link
                                href="/register"
                                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-white text-slate-900 font-black text-sm sm:text-base rounded-xl hover:bg-emerald-400 transition shadow-lg"
                            >
                                Start Billing for Free <FaArrowRight />
                            </Link>
                            <Link
                                href="/voice-billing"
                                className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 bg-white/10 text-white font-bold text-sm sm:text-base rounded-xl hover:bg-white/20 border border-white/20 transition"
                            >
                                Try AI Voice Billing
                            </Link>
                        </div>
                    </div>
                </section>
            </div>

            <div className="h-10 sm:h-12" />
        </main>
    );
}
