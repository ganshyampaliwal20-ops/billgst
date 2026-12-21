'use client';
import { useState, useEffect } from 'react';
import { FaGooglePlay, FaTimes } from 'react-icons/fa';
import { Capacitor } from '@capacitor/core';
import { trackEvent } from '@/lib/analytics';

export default function InstallAppBanner() {
    const [showBanner, setShowBanner] = useState(false);

    useEffect(() => {
        // Do not show inside native Capacitor app
        if (Capacitor.isNativePlatform()) {
            return;
        }

        // Respect dismissal for 7 days instead of blocking or nagging forever
        const dismissedAt = localStorage.getItem('billgst_playstore_dismissed_at');
        if (dismissedAt && Date.now() - Number(dismissedAt) < 7 * 24 * 60 * 60 * 1000) {
            return;
        }

        const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) || window.innerWidth < 768;
        if (!isMobile) {
            return;
        }

        // Show a non-blocking bottom banner after a brief delay
        const timer = setTimeout(() => {
            setShowBanner(true);
        }, 2500);
        return () => clearTimeout(timer);
    }, []);

    const handleDismiss = () => {
        setShowBanner(false);
        localStorage.setItem('billgst_playstore_dismissed_at', String(Date.now()));
    };

    const handleInstallClick = () => {
        trackEvent('playstore_click', { source: 'mobile_bottom_banner' });
        handleDismiss();
    };

    if (!showBanner) return null;

    return (
        <div
            className="fixed bottom-3 left-3 right-3 z-[9990] mx-auto max-w-md"
            style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
            role="region"
            aria-label="Download BillGST Android App"
        >
            <div className="flex items-center gap-3 rounded-2xl border border-slate-700/80 bg-[#0f172a]/95 px-3.5 py-2.5 shadow-2xl backdrop-blur-md">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white p-1.5 shadow">
                    <img src="/logo.png" alt="BillGST" className="h-full w-full object-contain" />
                </div>

                <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-bold text-white">BillGST Android App</p>
                    <p className="truncate text-xs text-slate-300">Fast offline &amp; voice billing — Free</p>
                </div>

                <a
                    href="https://play.google.com/store/apps/details?id=in.billgst.app"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={handleInstallClick}
                    className="flex shrink-0 items-center gap-1.5 rounded-xl bg-emerald-500 px-3 py-2 text-xs font-extrabold text-slate-950 transition hover:bg-emerald-400 active:scale-95"
                >
                    <FaGooglePlay size={12} />
                    Install
                </a>

                <button
                    type="button"
                    onClick={handleDismiss}
                    aria-label="Close banner"
                    className="shrink-0 rounded-full p-1.5 text-slate-400 transition hover:bg-white/10 hover:text-white"
                >
                    <FaTimes size={13} />
                </button>
            </div>
        </div>
    );
}
