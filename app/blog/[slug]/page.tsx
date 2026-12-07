/* eslint-disable */
import Link from 'next/link';
import { FaArrowLeft, FaCalendar, FaUser, FaTag, FaClock, FaArrowRight } from 'react-icons/fa';
import { blogPosts } from '@/lib/blog-data';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';

interface Props {
    params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
    return blogPosts.map((post) => ({
        slug: post.slug,
    }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const post = blogPosts.find((p) => p.slug === slug);
    if (!post) return { title: 'Post Not Found' };

    const url = `https://billgst.in/blog/${slug}`;

    return {
        title: `${post.title} | BillGST`,
        description: post.description,
        keywords: [
            ...(post.keywords || []),
            'free gst billing software',
            'gst billing software free',
            'vyapar app voice billing feature',
            'voice billing software',
            'vyapar app alternative free',
            'GST invoice generator',
            post.category,
        ],
        authors: [{ name: post.author }],
        openGraph: {
            title: post.title,
            description: post.description,
            url: url,
            siteName: 'BillGST',
            locale: 'en_IN',
            type: 'article',
            publishedTime: new Date(post.date).toISOString(),
            authors: [post.author],
            tags: [post.category, 'GST', 'Billing', 'Voice Billing'],
        },
        twitter: {
            card: 'summary_large_image',
            title: post.title,
            description: post.description,
            creator: '@billgst',
        },
        alternates: {
            canonical: url,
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
    };
}

function renderMarkdown(markdown: string): string {
    const formatInline = (text: string) =>
        text
            .replace(/\*\*(.*?)\*\*/g, '<strong class="font-bold text-slate-900">$1</strong>')
            .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" class="text-indigo-600 font-bold underline decoration-indigo-300 underline-offset-2 hover:text-indigo-800">$1</a>')
            .replace(/\*(.*?)\*/g, '<em>$1</em>');

    const lines = markdown.split('\n');
    const html: string[] = [];
    let inTable = false;
    let tableHeaderDone = false;

    for (let i = 0; i < lines.length; i++) {
        const trimmed = lines[i].trim();

        if (trimmed.startsWith('|') && trimmed.endsWith('|')) {
            const cells = trimmed.slice(1, -1).split('|').map((c) => c.trim());
            const isSeparator = cells.every((c) => /^:?-+:?$/.test(c));
            if (isSeparator) {
                tableHeaderDone = true;
                continue;
            }
            if (!inTable) {
                html.push('<div class="overflow-x-auto my-6 rounded-2xl border border-slate-200 shadow-sm"><table class="w-full text-left border-collapse text-sm">');
                inTable = true;
                tableHeaderDone = false;
            }
            if (!tableHeaderDone && lines[i + 1]?.trim().startsWith('|') && /^\|[\s:|-]+\|$/.test(lines[i + 1].trim())) {
                html.push('<thead class="bg-slate-900 text-white"><tr>' + cells.map((c) => `<th class="px-4 py-3 font-bold">${formatInline(c)}</th>`).join('') + '</tr></thead><tbody>');
            } else {
                html.push('<tr class="border-t border-slate-200 odd:bg-white even:bg-slate-50">' + cells.map((c) => `<td class="px-4 py-3 text-slate-700">${formatInline(c)}</td>`).join('') + '</tr>');
            }
            continue;
        }

        if (inTable) {
            html.push('</tbody></table></div>');
            inTable = false;
            tableHeaderDone = false;
        }

        if (trimmed.startsWith('# ')) {
            html.push(`<h2 class="text-2xl sm:text-3xl font-black mt-8 mb-4 text-slate-900 leading-snug">${formatInline(trimmed.substring(2))}</h2>`);
        } else if (trimmed.startsWith('## ')) {
            html.push(`<h2 class="text-xl sm:text-2xl font-extrabold mt-8 mb-3.5 text-slate-900 leading-snug">${formatInline(trimmed.substring(3))}</h2>`);
        } else if (trimmed.startsWith('### ')) {
            html.push(`<h3 class="text-lg sm:text-xl font-bold mt-6 mb-2.5 text-slate-800 leading-snug">${formatInline(trimmed.substring(4))}</h3>`);
        } else if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
            html.push(`<li class="ml-5 list-disc mb-2 text-slate-700 text-[15px] sm:text-base leading-relaxed">${formatInline(trimmed.substring(2))}</li>`);
        } else if (/^\d+\.\s/.test(trimmed)) {
            html.push(`<li class="ml-5 list-decimal mb-2 text-slate-700 text-[15px] sm:text-base leading-relaxed">${formatInline(trimmed.replace(/^\d+\.\s*/, ''))}</li>`);
        } else if (trimmed === '') {
            html.push('<div class="h-1.5"></div>');
        } else {
            html.push(`<p class="text-slate-700 text-[15px] sm:text-base leading-relaxed mb-4">${formatInline(trimmed)}</p>`);
        }
    }

    if (inTable) {
        html.push('</tbody></table></div>');
    }

    return html.join('');
}

export default async function BlogPostPage({ params }: Props) {
    const { slug } = await params;
    const post = blogPosts.find((p) => p.slug === slug);

    if (!post) {
        notFound();
    }

    const readMins = Math.max(2, Math.round((post.content || '').trim().split(/\s+/).length / 180));
    const sameCategory = blogPosts.filter((p) => p.slug !== post.slug && p.category === post.category).slice(-3).reverse();
    const fallbackRelated = blogPosts.filter((p) => p.slug !== post.slug && !sameCategory.some((s) => s.slug === p.slug)).slice(-3).reverse();
    const relatedPosts = [...sameCategory, ...fallbackRelated].slice(0, 3);

    const breadcrumbSchema = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://billgst.in" },
            { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://billgst.in/blog" },
            { "@type": "ListItem", "position": 3, "name": post.title, "item": `https://billgst.in/blog/${post.slug}` }
        ]
    };

    const articleSchema = {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        "mainEntityOfPage": {
            "@type": "WebPage",
            "@id": `https://billgst.in/blog/${post.slug}`
        },
        "headline": post.title,
        "description": post.description,
        "image": post.image ? `https://billgst.in${post.image}` : "https://billgst.in/logo.png",
        "author": {
            "@type": "Person",
            "name": post.author
        },
        "publisher": {
            "@type": "Organization",
            "name": "BillGST",
            "logo": {
                "@type": "ImageObject",
                "url": "https://billgst.in/logo.png"
            }
        },
        "datePublished": new Date(post.date).toISOString(),
        "dateModified": new Date(post.date).toISOString()
    };

    const faqSchema = post.faqs && post.faqs.length > 0 ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": post.faqs.map((f) => ({
            "@type": "Question",
            "name": f.q,
            "acceptedAnswer": {
                "@type": "Answer",
                "text": f.a,
            }
        }))
    } : null;

    return (
        <main className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
            />
            {faqSchema && (
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
                />
            )}

            {/* Android Safe Area Status Bar Protector */}
            <div className="w-full bg-[#0f172a] shrink-0 md:hidden" style={{ height: 'env(safe-area-inset-top, 0px)' }} />

            {/* Sticky Navigation */}
            <nav className="w-full border-b border-slate-200 bg-white/95 backdrop-blur-md sticky top-0 z-50">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
                    <Link
                        href="/blog"
                        className="inline-flex items-center gap-2 text-indigo-600 font-bold hover:text-indigo-800 transition px-3 py-2 rounded-xl hover:bg-indigo-50 text-sm"
                    >
                        <FaArrowLeft />
                        <span>All Posts</span>
                    </Link>
                    <Link
                        href="/register"
                        className="px-4 py-2 bg-indigo-600 text-white text-xs sm:text-sm font-bold rounded-xl hover:bg-indigo-700 transition shadow-sm whitespace-nowrap"
                    >
                        Try BillGST Free →
                    </Link>
                </div>
            </nav>

            {/* Centered Article Card Container */}
            <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6 sm:py-10 w-full">
                <article className="bg-white rounded-3xl border border-slate-200/80 shadow-sm p-5 sm:p-8 md:p-10 select-text">
                    {/* Meta Chips */}
                    <div className="flex flex-wrap items-center gap-2.5 mb-5 text-xs text-slate-500">
                        <span className="inline-flex items-center gap-1.5 bg-indigo-50 text-indigo-700 border border-indigo-200 font-bold px-2.5 py-1 rounded-full">
                            <FaTag size={10} /> {post.category}
                        </span>
                        <span className="inline-flex items-center gap-1.5 font-medium">
                            <FaCalendar className="text-indigo-500" /> {post.date}
                        </span>
                        <span className="inline-flex items-center gap-1.5 font-medium">
                            <FaUser className="text-indigo-500" /> {post.author}
                        </span>
                        <span className="inline-flex items-center gap-1.5 font-medium">
                            <FaClock className="text-indigo-500" /> {readMins} min read
                        </span>
                    </div>

                    <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-slate-900 mb-6 leading-tight tracking-tight">
                        {post.title}
                    </h1>

                    <div className="bg-indigo-50/80 p-4 sm:p-6 rounded-2xl border-l-4 border-indigo-600 mb-8">
                        <p className="text-indigo-950 font-semibold text-sm sm:text-base leading-relaxed">
                            {post.description}
                        </p>
                    </div>

                    <div
                        className="markdown-content"
                        dangerouslySetInnerHTML={{
                            __html: renderMarkdown(post.content)
                        }}
                    />

                    {post.faqs && post.faqs.length > 0 && (
                        <section className="mt-10 pt-8 border-t border-slate-200">
                            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 mb-4">Frequently Asked Questions</h2>
                            <div className="space-y-3">
                                {post.faqs.map((faq, idx) => (
                                    <details key={idx} className="bg-slate-50 border border-slate-200 rounded-2xl p-4 sm:p-5">
                                        <summary className="font-bold text-slate-900 cursor-pointer text-sm sm:text-base">{faq.q}</summary>
                                        <p className="text-slate-600 mt-2.5 text-sm leading-relaxed">{faq.a}</p>
                                    </details>
                                ))}
                            </div>
                        </section>
                    )}

                    {/* Free Tools Internal Links Strip */}
                    <div className="mt-8 pt-6 border-t border-slate-200">
                        <div className="text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-3">
                            Free BillGST Business Tools
                        </div>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs font-bold">
                            <Link href="/gst-calculator" className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 hover:border-indigo-400 text-indigo-700 text-center">
                                🧮 GST Calculator
                            </Link>
                            <Link href="/free-invoice-generator" className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 hover:border-indigo-400 text-indigo-700 text-center">
                                🧾 Free Bill Maker
                            </Link>
                            <Link href="/voice-billing" className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 hover:border-indigo-400 text-indigo-700 text-center">
                                🎙️ Voice Billing AI
                            </Link>
                            <Link href="/vyapar-alternative" className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 hover:border-indigo-400 text-indigo-700 text-center">
                                ⚡ Vyapar Alternative
                            </Link>
                        </div>
                    </div>

                    {/* High-Converting Dark CTA Card */}
                    <div className="mt-8 p-6 sm:p-8 bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 rounded-2xl text-center text-white shadow-lg">
                        <h3 className="text-xl sm:text-2xl font-black mb-2.5 leading-snug">
                            Start Free GST &amp; Voice Billing in 60 Seconds
                        </h3>
                        <p className="text-slate-300 text-sm sm:text-base mb-6 leading-relaxed max-w-lg mx-auto">
                            Create unlimited GST/Non-GST bills by voice, send WhatsApp PDFs, and manage stock — 100% free.
                        </p>
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                            <Link
                                href="/register"
                                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-indigo-600 text-white font-extrabold text-sm rounded-xl hover:bg-indigo-500 transition shadow-lg"
                            >
                                Create Free Account <FaArrowRight size={12} />
                            </Link>
                            <a
                                href="https://play.google.com/store/apps/details?id=in.billgst.app"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 bg-emerald-600 text-white font-bold text-sm rounded-xl hover:bg-emerald-500 transition shadow-lg"
                            >
                                Download Play Store App
                            </a>
                            <Link
                                href="/voice-billing"
                                className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 bg-white/10 text-white font-bold text-sm rounded-xl hover:bg-white/20 transition border border-white/20"
                            >
                                Explore Voice Billing AI
                            </Link>
                        </div>
                    </div>
                </article>

                {/* Related Guides */}
                {relatedPosts.length > 0 && (
                    <section className="mt-10 pb-14">
                        <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 mb-4 px-1">Related Guides</h3>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                            {relatedPosts.map((rel) => (
                                <Link
                                    key={rel.slug}
                                    href={`/blog/${rel.slug}`}
                                    className="p-4 sm:p-5 rounded-2xl border border-slate-200 hover:border-indigo-400 hover:shadow-md transition bg-white flex flex-col justify-between gap-2"
                                >
                                    <div>
                                        <div className="text-[11px] font-extrabold text-indigo-600 uppercase tracking-wide mb-1.5">{rel.category}</div>
                                        <div className="text-sm font-bold text-slate-900 line-clamp-2 leading-snug">{rel.title}</div>
                                    </div>
                                    <span className="text-xs font-bold text-indigo-600 inline-flex items-center gap-1 mt-1">
                                        Read More <FaArrowRight size={10} />
                                    </span>
                                </Link>
                            ))}
                        </div>
                    </section>
                )}
            </div>
        </main>
    );
}
