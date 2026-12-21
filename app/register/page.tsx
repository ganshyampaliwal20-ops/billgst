import { Suspense } from 'react';
import type { Metadata } from 'next';
import RegisterClient from './RegisterClient';

export const metadata: Metadata = {
    title: 'Register Free — BillGST | Free GST Billing & AI Voice Billing App',
    description: 'Create your free BillGST account in 60 seconds. Start GST invoicing, AI voice billing, WhatsApp PDF sharing, stock alerts, and GSTR-1/3B reports.',
    alternates: {
        canonical: 'https://billgst.in/register',
    },
};

export default function RegisterPage() {
    return (
        <Suspense
            fallback={
                <div className="min-h-screen flex items-center justify-center bg-slate-950">
                    <div className="w-10 h-10 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin" />
                </div>
            }
        >
            <RegisterClient />
        </Suspense>
    );
}
