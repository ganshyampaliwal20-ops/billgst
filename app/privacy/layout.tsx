import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Privacy Policy - BillGST',
    description: 'Privacy Policy for BillGST - Free GST Billing Software',
};

export default function PrivacyLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
