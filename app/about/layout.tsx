import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'About Us - BillGST',
    description: 'Learn about BillGST, our mission to simplify billing for Indian small businesses, and our founder Ghanshyam Paliwal.',
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
    return children;
}
