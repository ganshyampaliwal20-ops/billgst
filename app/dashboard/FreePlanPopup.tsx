'use client';

import { useState, useEffect } from 'react';
import { FaGift, FaTimes, FaRocket, FaCrown, FaCopy, FaCheck } from 'react-icons/fa';
import { toast } from 'react-hot-toast';

export default function FreePlanPopup() {
    const [isVisible, setIsVisible] = useState(false);
    const [copied, setCopied] = useState(false);
    const [loading, setLoading] = useState(false);
    const [remaining, setRemaining] = useState(100);
    const couponCode = 'BILLGST';

    useEffect(() => {
        let dismissed = false;
        try {
            dismissed = !!sessionStorage.getItem('free_plan_popup_dismissed');
        } catch (e) { /* ignore */ }

        if (dismissed) return;

        const checkStatus = async () => {
            try {
                const res = await fetch('/api/subscription/free-plan', { cache: 'no-store' });
                const data = await res.json();
                
                if (data.userClaimed || data.remaining <= 0) {
                    return; // Don't show
                }
                
                setRemaining(data.remaining);
                
                // Show after a short delay
                setTimeout(() => {
                    setIsVisible(true);
                }, 3000); // 3 seconds delay
            } catch (err) {
                console.error("Failed to check free plan status by API", err);
            }
        };
        checkStatus();
    }, []);

    const handleClose = () => {
        setIsVisible(false);
        try {
            sessionStorage.setItem('free_plan_popup_dismissed', 'true');
        } catch (e) { /* ignore */ }
    };

    const handleCopy = () => {
        navigator.clipboard.writeText(couponCode);
        setCopied(true);
        toast.success('Coupon Code Copied!');
        setTimeout(() => setCopied(false), 2000);
    };

    const handleClaim = async () => {
        setLoading(true);
        try {
            const res = await fetch('/api/subscription/free-plan', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
            });
            const data = await res.json();
            if (res.ok) {
                toast.success('🎉 Free Plan Activated! You now have 1 Month of Premium for Free.');
                setIsVisible(false);
                setTimeout(() => window.location.reload(), 1500);
            } else {
                toast.error(data.error || 'Failed to claim free plan.');
            }
        } catch (err) {
            toast.error('Network Error. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    if (!isVisible) return null;

    return (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-3 sm:p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300">
            <div className="relative w-full max-w-[340px] sm:max-w-md max-h-[88dvh] bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col animate-in zoom-in-95 duration-300 border-2 border-indigo-100">
                {/* Background Decor */}
                <div className="absolute -top-24 -right-24 w-48 h-48 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none"></div>
                <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-rose-600/10 rounded-full blur-3xl pointer-events-none"></div>

                {/* High-Contrast Top Close (X) Button */}
                <button
                    type="button"
                    onClick={handleClose}
                    aria-label="Cancel"
                    className="absolute top-3.5 right-3.5 w-9 h-9 flex items-center justify-center bg-slate-100 text-slate-700 hover:text-rose-600 hover:bg-rose-50 border border-slate-200 rounded-full transition-all z-20"
                >
                    <FaTimes size={16} />
                </button>

                <div className="overflow-y-auto p-5 sm:p-6 pt-6 flex flex-col items-center text-center relative">
                    {/* Icon Header */}
                    <div className="w-14 h-14 bg-gradient-to-br from-indigo-600 to-violet-700 rounded-2xl flex items-center justify-center text-white text-2xl shadow-lg shadow-indigo-200 mb-3">
                        <FaGift />
                    </div>

                    <div className="space-y-1.5 mb-4">
                        <div className="flex items-center justify-center gap-1.5">
                            <FaCrown className="text-amber-500 text-xs" />
                            <span className="text-[10px] font-black text-amber-600 uppercase tracking-[0.25em]">Special Invitation</span>
                        </div>
                        <h2 className="text-2xl font-black text-slate-900 tracking-tight leading-tight italic">
                            FREE PLAN FOR YOU!
                        </h2>
                        <p className="text-xs sm:text-sm font-semibold text-slate-600 leading-relaxed px-2">
                            Pehle 100 users ke liye premium plan bilkul free hai! Sirf <span className="text-indigo-600 font-black">{remaining} spots left</span>, claim karein abhi.
                        </p>
                    </div>

                    {/* Coupon Box */}
                    <div className="w-full bg-slate-50 border-2 border-dashed border-slate-300 rounded-2xl p-3.5 mb-4 relative">
                        <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Use Coupon Code</p>
                        <div className="flex items-center justify-center gap-3">
                            <span className="text-xl font-black text-indigo-600 tracking-widest italic">{couponCode}</span>
                            <button
                                type="button"
                                onClick={handleCopy}
                                aria-label="Copy coupon code"
                                className={`p-2 rounded-lg transition-all border ${copied ? 'bg-emerald-500 text-white border-emerald-500' : 'bg-white text-slate-600 border-slate-200 hover:text-indigo-600'}`}
                            >
                                {copied ? <FaCheck size={13} /> : <FaCopy size={13} />}
                            </button>
                        </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="w-full flex flex-col gap-2">
                        <button
                            type="button"
                            onClick={handleClaim}
                            disabled={loading}
                            className={`
                                w-full py-3.5 text-white rounded-xl font-black uppercase tracking-wider text-xs sm:text-sm shadow-lg transition-all 
                                flex items-center justify-center gap-2 border-b-4 
                                ${loading ? 'bg-indigo-400 border-indigo-500 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-700 active:scale-95 border-indigo-900 shadow-indigo-200'}
                            `}
                        >
                            <FaRocket className={loading ? 'animate-bounce' : ''} />
                            {loading ? 'Activating...' : 'Claim My Free Plan'}
                        </button>

                        <button
                            type="button"
                            onClick={handleClose}
                            className="w-full py-2.5 rounded-xl border border-slate-300 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs sm:text-sm transition-colors"
                        >
                            Cancel
                        </button>
                    </div>

                    <p className="mt-3 text-[10px] font-bold text-slate-400 uppercase tracking-[0.15em]">
                        * Valid for limited registrations only
                    </p>
                </div>
            </div>
        </div>
    );
}
