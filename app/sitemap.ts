import { MetadataRoute } from 'next'
import { blogPosts } from '@/lib/blog-data'

export default function sitemap(): MetadataRoute.Sitemap {
    const baseUrl = 'https://billgst.in'

    // Static pages
    const staticPages = [
        {
            url: baseUrl,
            lastModified: new Date(),
            changeFrequency: 'daily' as const,
            priority: 1,
        },
        {
            url: `${baseUrl}/voice-billing`,
            lastModified: new Date(),
            changeFrequency: 'weekly' as const,
            priority: 0.95,
        },
        {
            url: `${baseUrl}/vyapar-alternative`,
            lastModified: new Date(),
            changeFrequency: 'weekly' as const,
            priority: 0.95,
        },
        {
            url: `${baseUrl}/free-gst-billing-software`,
            lastModified: new Date(),
            changeFrequency: 'weekly' as const,
            priority: 0.95,
        },
        {
            url: `${baseUrl}/gst-calculator`,
            lastModified: new Date(),
            changeFrequency: 'weekly' as const,
            priority: 0.95,
        },
        {
            url: `${baseUrl}/free-invoice-generator`,
            lastModified: new Date(),
            changeFrequency: 'weekly' as const,
            priority: 0.95,
        },
        {
            url: `${baseUrl}/blog`,
            lastModified: new Date(),
            changeFrequency: 'daily' as const,
            priority: 0.9,
        },
        {
            url: `${baseUrl}/login`,
            lastModified: new Date(),
            changeFrequency: 'monthly' as const,
            priority: 0.8,
        },
        {
            url: `${baseUrl}/register`,
            lastModified: new Date(),
            changeFrequency: 'monthly' as const,
            priority: 0.8,
        },
        {
            url: `${baseUrl}/about`,
            lastModified: new Date(),
            changeFrequency: 'monthly' as const,
            priority: 0.7,
        },
        {
            url: `${baseUrl}/privacy`,
            lastModified: new Date(),
            changeFrequency: 'monthly' as const,
            priority: 0.6,
        },
        {
            url: `${baseUrl}/blog/features`,
            lastModified: new Date(),
            changeFrequency: 'weekly' as const,
            priority: 0.7,
        },
    ]

    // Blog posts
    const blogPages = blogPosts.map((post) => ({
        url: `${baseUrl}/blog/${post.slug}`,
        lastModified: new Date(post.date),
        changeFrequency: 'monthly' as const,
        priority: 0.8,
    }))

    return [...staticPages, ...blogPages]
}
