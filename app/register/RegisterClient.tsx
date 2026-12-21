'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { signIn, useSession } from 'next-auth/react';
import { toast } from 'react-hot-toast';
import { trackEvent } from '@/lib/analytics';

export default function RegisterClient() {
    const { status } = useSession();
    const router = useRouter();
    const searchParams = useSearchParams();

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [refCode, setRefCode] = useState('');
    const [otpSent, setOtpSent] = useState(false);
    const [otpValue, setOtpValue] = useState('');
    const [otpCooldown, setOtpCooldown] = useState(0);
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        if (status === 'authenticated') {
            router.replace('/dashboard');
        }
    }, [status, router]);

    useEffect(() => {
        const ref = searchParams.get('ref');
        if (ref) setRefCode(ref);
        trackEvent('register_page_view', { has_ref: Boolean(ref) });
    }, [searchParams]);

    useEffect(() => {
        if (otpCooldown <= 0) return;
        const timer = setTimeout(() => setOtpCooldown((c) => c - 1), 1000);
        return () => clearTimeout(timer);
    }, [otpCooldown]);

    const handleGoogle = async () => {
        setIsLoading(true);
        trackEvent('google_auth_click', { source: 'register_page' });
        try {
            await signIn('google', { callbackUrl: '/dashboard' });
        } catch {
            toast.error('Google sign-in failed');
            setIsLoading(false);
        }
    };

    const handleSendOtp = async () => {
        if (!name.trim()) {
            toast.error('Please enter your full name');
            return;
        }
        if (!email.trim() || !email.includes('@')) {
            toast.error('Please enter a valid email address');
            return;
        }
        if (!password || password.length < 6) {
            toast.error('Password must be at least 6 characters');
            return;
        }

        setIsLoading(true);
        try {
            const res = await fetch('/api/auth/send-otp', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email: email.trim() }),
            });
            const data = await res.json();
            if (res.ok) {
                setOtpSent(true);
                setOtpCooldown(60);
                trackEvent('otp_sent', { source: 'register_page' });
                toast.success('OTP sent! Check notification or Gmail Spam folder.');
            } else {
                trackEvent('otp_send_failed', { source: 'register_page', reason: data.error || 'unknown' });
                toast.error(data.error || 'Failed to send OTP');
            }
        } catch {
            toast.error('Something went wrong. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleVerifyAndSignup = async (e: React.FormEvent) => {
        e.preventDefault();
        if (otpValue.length !== 6) {
            toast.error('Please enter the 6-digit OTP');
            return;
        }

        setIsLoading(true);
        try {
            const res = await fetch('/api/auth/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    name: name.trim(),
                    email: email.trim(),
                    password,
                    refCode: refCode.trim(),
                    otp: otpValue,
                }),
            });
            const data = await res.json();
            if (res.ok) {
                trackEvent('signup_completed', { source: 'register_page', method: 'email_otp' });
                toast.success('Account created! Logging you in...');
                await signIn('credentials', {
                    redirect: false,
                    email: email.trim(),
                    password,
                });
                router.push('/dashboard');
            } else {
                toast.error(data.error || 'Registration failed');
            }
        } catch {
            toast.error('Registration failed. Try again.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <main className="min-h-screen bg-slate-950 text-white flex flex-col">
            <nav className="border-b border-white/10 bg-slate-950/90 backdrop-blur">
                <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4">
                    <Link href="/" className="flex items-center gap-2 font-extrabold text-lg text-white">
                        <img src="/logo.png" alt="BillGST Logo" className="h-9 w-9 rounded-lg object-contain bg-white p-0.5" />
                        <span>BillGST</span>
                    </Link>
                    <div className="flex items-center gap-3 text-sm">
                        <Link
                            href="/free-invoice-generator"
                            onClick={() => trackEvent('free_tool_click', { source: 'register_nav', tool: 'invoice_generator' })}
                            className="hidden sm:inline text-slate-300 hover:text-white font-semibold"
                        >
                            Try Without Login
                        </Link>
                        <Link href="/?login=true" className="rounded-lg border border-white/15 px-3.5 py-1.5 font-semibold text-white hover:bg-white/10">
                            Log In
                        </Link>
                    </div>
                </div>
            </nav>

            <div className="flex flex-1 items-center justify-center px-4 py-10">
                <div className="w-full max-w-md rounded-2xl border border-white/10 bg-slate-900 p-6 sm:p-7 shadow-2xl">
                    <div className="mb-5 text-center">
                        <span className="inline-block rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-bold text-emerald-400 border border-emerald-500/30 mb-3">
                            100% Free · Ready in 60 Seconds
                        </span>
                        <h1 className="text-2xl font-black text-white">Create Your Free Account</h1>
                        <p className="mt-1 text-sm text-slate-400">
                            GST billing, AI voice bills, stock alerts &amp; WhatsApp PDFs.
                        </p>
                    </div>

                    {!otpSent ? (
                        <div>
                            <button
                                type="button"
                                onClick={handleGoogle}
                                disabled={isLoading}
                                className="mb-4 flex w-full items-center justify-center gap-2.5 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-bold text-slate-900 shadow hover:bg-slate-100 transition disabled:opacity-60"
                            >
                                <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
                                    <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z" />
                                    <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24z" />
                                    <path fill="#FBBC05" d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14z" />
                                    <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96z" />
                                </svg>
                                <span>Continue with Google (No OTP)</span>
                            </button>

                            <div className="mb-4 flex items-center gap-3 text-xs text-slate-500">
                                <div className="h-px flex-1 bg-white/10" />
                                <span>OR Register with Email OTP</span>
                                <div className="h-px flex-1 bg-white/10" />
                            </div>

                            <div className="space-y-3.5">
                                <div>
                                    <label className="mb-1 block text-xs font-bold text-slate-300">Full Name</label>
                                    <input
                                        type="text"
                                        placeholder="Your full name"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        className="w-full rounded-xl border border-white/15 bg-slate-950 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none focus:border-indigo-500"
                                    />
                                </div>
                                <div>
                                    <label className="mb-1 block text-xs font-bold text-slate-300">Email Address</label>
                                    <input
                                        type="email"
                                        placeholder="you@example.com"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        className="w-full rounded-xl border border-white/15 bg-slate-950 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none focus:border-indigo-500"
                                    />
                                </div>
                                <div>
                                    <label className="mb-1 block text-xs font-bold text-slate-300">Create Password</label>
                                    <input
                                        type="password"
                                        placeholder="Min 6 characters"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        className="w-full rounded-xl border border-white/15 bg-slate-950 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none focus:border-indigo-500"
                                    />
                                </div>
                                {refCode && (
                                    <p className="text-xs font-semibold text-emerald-400">
                                        Referral applied: {refCode} (+20 free bonus invoices)
                                    </p>
                                )}
                                <button
                                    type="button"
                                    onClick={handleSendOtp}
                                    disabled={isLoading}
                                    className="w-full rounded-xl bg-indigo-600 px-4 py-3 text-sm font-bold text-white shadow-lg shadow-indigo-600/30 hover:bg-indigo-500 transition disabled:opacity-60"
                                >
                                    {isLoading ? 'Sending OTP...' : 'Send OTP →'}
                                </button>
                            </div>
                        </div>
                    ) : (
                        <form onSubmit={handleVerifyAndSignup} className="space-y-4">
                            <div className="flex items-center justify-between text-xs text-slate-300">
                                <span>
                                    OTP sent to <strong className="text-white">{email}</strong>
                                </span>
                                <button
                                    type="button"
                                    onClick={() => { setOtpSent(false); setOtpValue(''); }}
                                    className="font-bold text-indigo-400 hover:text-indigo-300"
                                >
                                    Edit
                                </button>
                            </div>

                            <div className="rounded-xl border border-amber-500/40 bg-amber-500/10 p-3 text-xs text-amber-200 leading-relaxed">
                                Check your phone notification or Gmail <strong>Spam / Junk / All Mail</strong> folder if you don&apos;t see the OTP in Inbox.
                            </div>

                            <div>
                                <label className="mb-1 block text-xs font-bold text-slate-300">6-Digit OTP</label>
                                <input
                                    type="text"
                                    inputMode="numeric"
                                    maxLength={6}
                                    placeholder="Enter 6-digit OTP"
                                    value={otpValue}
                                    onChange={(e) => setOtpValue(e.target.value.replace(/\D/g, '').slice(0, 6))}
                                    className="w-full rounded-xl border border-white/15 bg-slate-950 px-3.5 py-3 text-center text-lg font-bold tracking-[0.35em] text-white outline-none focus:border-indigo-500"
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={isLoading || otpValue.length !== 6}
                                className="w-full rounded-xl bg-emerald-500 px-4 py-3 text-sm font-extrabold text-slate-950 hover:bg-emerald-400 transition disabled:opacity-60"
                            >
                                {isLoading ? 'Verifying...' : 'Verify & Create Account'}
                            </button>

                            <p className="text-center text-xs text-slate-400">
                                {otpCooldown > 0 ? (
                                    <span>Resend OTP in {otpCooldown}s</span>
                                ) : (
                                    <button type="button" onClick={handleSendOtp} className="font-bold text-indigo-400 hover:text-indigo-300">
                                        Resend OTP
                                    </button>
                                )}
                            </p>
                        </form>
                    )}

                    <div className="mt-5 border-t border-white/10 pt-4 text-center space-y-2.5">
                        <p className="text-xs text-slate-400">
                            Already have an account?{' '}
                            <Link href="/?login=true" className="font-bold text-indigo-400 hover:text-indigo-300">
                                Log In
                            </Link>
                        </p>
                        <div className="flex flex-wrap justify-center gap-2">
                            <a
                                href="https://play.google.com/store/apps/details?id=in.billgst.app"
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => trackEvent('playstore_click', { source: 'register_page' })}
                                className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 text-xs font-bold text-emerald-400 hover:bg-emerald-500/20"
                            >
                                ▶ Get Android App
                            </a>
                            <Link
                                href="/free-invoice-generator"
                                onClick={() => trackEvent('free_tool_click', { source: 'register_page', tool: 'invoice_generator' })}
                                className="rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-slate-200 hover:bg-white/10"
                            >
                                Try 1 Bill Free (No Login)
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}
