'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { useStore } from '@/lib/store';
import { FaStar, FaTimes, FaGooglePlay } from 'react-icons/fa';

const STORAGE_KEY = 'billgst_review_prompt_v1';

export default function PlayStoreReviewPrompt() {
  const pathname = usePathname();
  const invoices = useStore((state: any) => state.invoices) || [];
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (pathname !== '/dashboard') return;
    try {
      if (localStorage.getItem(STORAGE_KEY) === 'done') return;
      // Show only to engaged users who have created at least 2 invoices
      if (Array.isArray(invoices) && invoices.length >= 2) {
        const timer = setTimeout(() => setVisible(true), 2500);
        return () => clearTimeout(timer);
      }
    } catch { }
  }, [pathname, invoices.length]);

  const dismiss = (markDone = true) => {
    setVisible(false);
    if (markDone) {
      try {
        localStorage.setItem(STORAGE_KEY, 'done');
      } catch { }
    }
  };

  if (!visible || pathname !== '/dashboard') return null;

  return (
    <div className="fixed bottom-24 md:bottom-8 left-4 right-4 sm:left-auto sm:right-24 sm:w-[340px] z-[85] bg-slate-900 text-white rounded-2xl border border-slate-700 shadow-2xl p-4 animate-in slide-in-from-bottom-4 duration-300">
      <button
        type="button"
        onClick={() => dismiss(true)}
        aria-label="Close rating prompt"
        className="absolute top-2.5 right-2.5 text-slate-400 hover:text-white p-1"
      >
        <FaTimes size={13} />
      </button>

      <div className="flex items-center gap-1 text-amber-400 mb-1.5">
        <FaStar size={14} />
        <FaStar size={14} />
        <FaStar size={14} />
        <FaStar size={14} />
        <FaStar size={14} />
      </div>
      <div className="text-sm font-extrabold leading-snug mb-1">
        BillGST pasand aa raha hai?
      </div>
      <p className="text-xs text-slate-300 leading-relaxed mb-3">
        Play Store par ek 5-star review dein — aapke ek support se India ke aur dukandaron tak ye free app pahunchegi!
      </p>

      <div className="flex items-center gap-2">
        <a
          href="https://play.google.com/store/apps/details?id=in.billgst.app"
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => dismiss(true)}
          className="flex-1 py-2 px-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-xs flex items-center justify-center gap-1.5 transition"
        >
          <FaGooglePlay size={12} /> Rate 5⭐ Now
        </a>
        <button
          type="button"
          onClick={() => dismiss(true)}
          className="py-2 px-3 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold text-slate-200 transition"
        >
          Later
        </button>
      </div>
    </div>
  );
}
