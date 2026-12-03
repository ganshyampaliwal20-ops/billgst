/* eslint-disable */
import Link from 'next/link';
import { FaArrowLeft, FaCalendar, FaUser, FaTag } from 'react-icons/fa';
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
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
            .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" class="text-indigo-600 font-semibold underline hover:text-indigo-800">$1</a>')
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
                html.push('<div class="overflow-x-auto my-6 rounded-xl border border-slate-200"><table class="w-full text-left border-collapse text-sm">');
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
            html.push(`<h2 class="text-2xl md:text-3xl font-bold mt-8 mb-4 text-slate-900">${formatInline(trimmed.substring(2))}</h2>`);
        } else if (trimmed.startsWith('## ')) {
            html.push(`<h2 class="text-2xl font-bold mt-10 mb-4 text-slate-900">${formatInline(trimmed.substring(3))}</h2>`);
        } else if (trimmed.startsWith('### ')) {
            html.push(`<h3 class="text-xl font-bold mt-6 mb-3 text-slate-800">${formatInline(trimmed.substring(4))}</h3>`);
        } else if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
            html.push(`<li class="ml-5 list-disc mb-2 text-slate-700">${formatInline(trimmed.substring(2))}</li>`);
        } else if (/^\d+\.\s/.test(trimmed)) {
            html.push(`<li class="ml-5 list-decimal mb-2 text-slate-700">${formatInline(trimmed.replace(/^\d+\.\s*/, ''))}</li>`);
        } else if (trimmed === '') {
            html.push('<div class="h-2"></div>');
        } else {
            html.push(`<p class="text-gray-700 leading-relaxed mb-4">${formatInline(trimmed)}</p>`);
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

    const relatedPosts = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 3);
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
        <main className="min-h-screen bg-white flex flex-col items-center">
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
            {/* Navigation */}
            <nav className="w-full border-b border-gray-100 bg-white/80 backdrop-blur-md sticky top-0 z-50">
                <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12 h-16 flex items-center justify-between">
                    <Link href="/blog" className="flex items-center gap-2 text-indigo-600 font-bold hover:text-indigo-700 transition">
                        <FaArrowLeft /> All Posts
                    </Link>
                    <Link href="/register" className="px-4 py-2 bg-indigo-600 text-white text-sm font-bold rounded-lg hover:bg-indigo-700 transition">
                        Try BillGST Free
                    </Link>
                </div>
            </nav>

            <div className="max-w-4xl mx-auto px-6 sm:px-8 lg:px-12 py-12 w-full">
                <article className="prose prose-lg prose-indigo max-w-none">
                    <div className="flex flex-wrap gap-4 mb-6 text-sm text-gray-500 not-prose">
                        <span className="flex items-center gap-1">
                            <FaCalendar className="text-indigo-500" /> {post.date}
                        </span>
                        <span className="flex items-center gap-1">
                            <FaUser className="text-indigo-500" /> {post.author}
                        </span>
                        <span className="flex items-center gap-1 bg-indigo-50 text-indigo-700 px-2 py-1 rounded">
                            <FaTag size={12} /> {post.category}
                        </span>
                    </div>

                    <h1 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-6 leading-tight">
                        {post.title}
                    </h1>

                    <div className="bg-indigo-50 p-6 rounded-xl border border-indigo-100 mb-10 not-prose">
                        <p className="text-indigo-900 font-medium text-lg">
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
                        <section className="mt-12 pt-8 border-t border-slate-200 not-prose">
                            <h2 className="text-2xl font-extrabold text-slate-900 mb-4">Frequently Asked Questions</h2>
                            <div className="space-y-3">
                                {post.faqs.map((faq, idx) => (
                                    <details key={idx} className="bg-slate-50 border border-slate-200 rounded-xl p-4">
                                        <summary className="font-bold text-slate-900 cursor-pointer">{faq.q}</summary>
                                        <p className="text-slate-600 mt-2 text-sm leading-relaxed">{faq.a}</p>
                                    </details>
                                ))}
                            </div>
                        </section>
                    )}

                    <div className="mt-12 p-8 bg-slate-900 rounded-2xl text-center text-white not-prose">
                        <h3 className="text-2xl font-bold mb-3">Start Free GST & Voice Billing in 60 Seconds</h3>
                        <p className="text-slate-300 mb-6">Create unlimited GST/Non-GST bills by voice, send WhatsApp PDFs, and manage stock — 100% free.</p>
                        <div className="flex flex-wrap justify-center gap-4">
                            <Link
                                href="/register"
                                className="inline-block px-8 py-3 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-500 transition shadow-lg"
                            >
                                Create Free Account →
                            </Link>
                            <Link
                                href="/voice-billing"
                                className="inline-block px-6 py-3 bg-white/10 text-white font-semibold rounded-xl hover:bg-white/20 transition border border-white/20"
                            >
                                Explore Voice Billing AI
                            </Link>
                        </div>
                    </div>

                    {relatedPosts.length > 0 && (
                        <section className="mt-14 pt-8 border-t border-slate-200 not-prose">
                            <h3 className="text-xl font-extrabold text-slate-900 mb-4">Related Guides</h3>
                            <div className="grid sm:grid-cols-3 gap-4">
                                {relatedPosts.map((rel) => (
                                    <Link key={rel.slug} href={`/blog/${rel.slug}`} className="p-4 rounded-xl border border-slate-200 hover:border-indigo-400 hover:shadow-sm transition bg-white">
                                        <div className="text-xs font-bold text-indigo-600 mb-1">{rel.category}</div>
                                        <div className="text-sm font-bold text-slate-900 line-clamp-2">{rel.title}</div>
                                    </Link>
                                ))}
                            </div>
                        </section>
                    )}
                </article>
            </div>
        </main>
    );
}
