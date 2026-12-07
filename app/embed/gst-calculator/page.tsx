import type { Metadata } from 'next';
import Link from 'next/link';
import GstCalculatorClient from '@/app/gst-calculator/GstCalculatorClient';

export const metadata: Metadata = {
  title: 'Embeddable GST Calculator Widget | BillGST',
  robots: { index: false, follow: true },
};

export default function EmbedGstCalculatorPage() {
  return (
    <div className="min-h-screen bg-slate-50 p-3 sm:p-4">
      <div className="max-w-4xl mx-auto space-y-2.5">
        <GstCalculatorClient />
        <div className="text-center text-xs text-slate-500 font-semibold">
          Powered by{' '}
          <Link
            href="https://billgst.in/gst-calculator"
            target="_blank"
            rel="noopener"
            className="text-indigo-600 font-extrabold underline"
          >
            BillGST Free GST Billing Software
          </Link>
        </div>
      </div>
    </div>
  );
}
