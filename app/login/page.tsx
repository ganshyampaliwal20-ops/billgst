'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { signIn } from 'next-auth/react';

export default function LoginPage() {
    const router = useRouter();

    useEffect(() => {
        if (typeof window !== 'undefined') {
            const params = new URLSearchParams(window.location.search);
            if (params.get('google') === '1') {
                signIn('google', { callbackUrl: '/dashboard' });
                return;
            }
            const err = params.get('error');
            if (err) {
                router.replace(`/?login=true&authError=${encodeURIComponent(err)}`);
                return;
            }
        }
        // Fallback or explicit routing redirects to the main landing page
        // which now handles authentication through modals
        router.replace('/?login=true');
    }, [router]);

    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50">
            <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent flex items-center justify-center rounded-full animate-spin"></div>
        </div>
    );
}
