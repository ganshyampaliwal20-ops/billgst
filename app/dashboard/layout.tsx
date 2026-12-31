/* eslint-disable */
'use client';

import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { signOut, useSession } from 'next-auth/react';
import { useState, useEffect } from 'react';
import {
    FaFileInvoice, FaUsers, FaBox, FaChartBar,
    FaCog, FaBars, FaTimes, FaStore, FaSignOutAlt,
    FaLanguage, FaReceipt,
    FaFileAlt, FaMoneyBillWave, FaFileContract, FaStar,
    FaInfoCircle, FaShieldAlt, FaChevronDown, FaChevronUp, FaRobot, FaIdCard, FaBookOpen, FaHeadset, FaBullhorn
    , FaWallet
} from 'react-icons/fa';
import { useStore } from '@/lib/store';
import { normalizeRole, isOwnerRole, isAccountantRole, isAttendanceRole, isSalesRole, ROLE_ATTENDANCE, ROLE_ACCOUNTANT, ROLE_SALES, ROLE_ADMIN, ROLE_OWNER } from '@/lib/role-utils';
import LanguageSelector from '@/app/components/LanguageSelector';
import { translations } from '@/lib/translations';
import dynamic from 'next/dynamic';

const RegistrationPopup = dynamic(() => import('./RegistrationPopup'), { ssr: false });
const SupportChatWidget = dynamic(() => import('@/app/components/SupportChatWidget'), { ssr: false });
const UpgradeModal = dynamic(() => import('@/app/components/UpgradeModal'), { ssr: false });
const DemoNLPAssistant = dynamic(() => import('./DemoNLPAssistant'), { ssr: false });
const AICopilotLiveHUD = dynamic(() => import('./AICopilotLiveHUD'), { ssr: false });
const PushNotificationSetup = dynamic(() => import('@/app/components/PushNotificationSetup'), { ssr: false });
const PlayStoreReviewPrompt = dynamic(() => import('@/app/components/PlayStoreReviewPrompt'), { ssr: false });
import WorkspaceSwitcher from '@/app/components/WorkspaceSwitcher';
import { FaBolt } from 'react-icons/fa';

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const router = useRouter();
    const pathname = usePathname();
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [isMounted, setIsMounted] = useState(false);
    const [isInvoiceOpen, setIsInvoiceOpen] = useState(false);
    const [isVoiceAssistantOpen, setIsVoiceAssistantOpen] = useState(false);
    const [isDemoNLPOpen, setIsDemoNLPOpen] = useState(false);
    const { data: session, status } = useSession();

    // Get store values
    const businessProfile = useStore(state => state.businessProfile);
    const resetStore = useStore(state => state.resetStore);
    const fetchBusinessProfile = useStore(state => state.fetchBusinessProfile);
    const settings = useStore(state => state.settings);
    const setAiChatOpen = useStore(state => state.setAiChatOpen);
    const setSupportChatOpen = useStore(state => state.setSupportChatOpen);

    useEffect(() => {
        setIsMounted(true);
        let secondaryTimer: ReturnType<typeof setTimeout> | undefined;
        let dataWarmTimer: ReturnType<typeof setTimeout> | undefined;

        // Only fetch profile if session is active
        if (typeof window !== 'undefined' && status === 'authenticated') {
            fetchBusinessProfile();

            // Wave 1: immediately prefetch primary high-traffic dashboard sub-routes
            const primaryRoutes = [
                '/dashboard/invoices/new',
                '/dashboard/expenses',
                '/dashboard/staff',
                '/dashboard/reports',
                '/dashboard/invoices',
                '/dashboard/customers',
                '/dashboard/inventory',
            ];
            primaryRoutes.forEach(route => router.prefetch(route));

            // Wave 2: prefetch secondary routes shortly after mount
            const secondaryRoutes = [
                '/dashboard/quotations',
                '/dashboard/suppliers',
                '/dashboard/purchases',
                '/dashboard/gst-returns',
                '/dashboard/settings',
                '/dashboard/store',
                '/dashboard/expenses/new',
            ];
            secondaryTimer = setTimeout(() => {
                secondaryRoutes.forEach(route => router.prefetch(route));
            }, 250);

            // Warm up core Zustand slices in background so opening sub-pages has zero network wait
            dataWarmTimer = setTimeout(() => {
                const state = useStore.getState() as any;
                state.fetchInvoices?.(false, 1);
                state.fetchCustomers?.(false, 1);
                state.fetchProducts?.(false, 1);
                state.fetchExpenses?.(false, 1);
                state.fetchQuotations?.(false, 1);
            }, 150);

            // Role-based route protection
            const userRole = normalizeRole(session?.user?.role);
            const path = pathname;

            // Restrict non-owners from unauthorized paths
            if (userRole !== 'USER' && userRole !== 'OWNER' && userRole !== 'ADMIN') {
                if (userRole === 'ATTENDANCE') {
                    if (!path.startsWith('/dashboard/staff') && path !== '/dashboard') {
                        router.push('/dashboard/staff');
                    }
                } else if (userRole === 'ACCOUNTANT') {
                    if (path.startsWith('/dashboard/staff') || path.startsWith('/dashboard/admin') || path.startsWith('/dashboard/pricing')) {
                        router.push('/dashboard');
                    }
                } else if (userRole === 'SALES') {
                    if (!path.startsWith('/dashboard/invoices') && !path.startsWith('/dashboard/customers') && !path.startsWith('/dashboard/quotations') && path !== '/dashboard') {
                        router.push('/dashboard/invoices');
                    }
                } else if (userRole === 'STAFF') {
                    // Generic staff - very restricted
                    if (path !== '/dashboard') {
                        router.push('/dashboard');
                    }
                }
            }
        }

        // Redirect to login only if session is definitively unauthenticated
        if (status === 'unauthenticated') {
            router.push('/login?callbackUrl=' + encodeURIComponent(pathname));
        }

        // Background polling disabled to improve app performance
        // Data is fetched on-demand when components mount

        return () => {
            if (secondaryTimer) clearTimeout(secondaryTimer);
            if (dataWarmTimer) clearTimeout(dataWarmTimer);
        };
    }, [status]); // Only re-run when authentication status changes

    // Removed unused 1-second interval state that caused aggressive layout re-renders.

    if (!isMounted || status === 'loading') {
        return (
            <div className="min-h-screen bg-[#0f172a] text-slate-100 flex flex-col items-center justify-center p-4" suppressHydrationWarning>
                <div className="flex flex-col items-center gap-4" suppressHydrationWarning>
                    <div className="w-16 h-16 rounded-2xl flex items-center justify-center shadow-xl shadow-slate-900/50 animate-pulse overflow-hidden bg-white p-2" suppressHydrationWarning>
                        <img
                            src="/logo.png?v=2"
                            alt="BillGST Logo"
                            className="w-full h-full object-contain"
                        />
                    </div>
                    <div className="flex flex-col items-center gap-2" suppressHydrationWarning>
                        <div className="h-3.5 w-28 bg-slate-700 rounded-full animate-pulse" suppressHydrationWarning></div>
                        <div className="h-2.5 w-36 bg-slate-800 rounded-full animate-pulse" suppressHydrationWarning></div>
                    </div>
                </div>
            </div>
        );
    }
    if (status === 'unauthenticated') return null;

    // Get current translations based on store setting
    const t: any = translations[settings.language as keyof typeof translations] || translations.en;

    interface MenuItem {
        icon: any;
        label: string;
        href: string;
        show?: boolean;
        isAuth?: boolean;
        highlight?: boolean;
        subItems?: { label: string; href: string; icon?: any }[];
        onClick?: () => void;
    }

    const userRole = normalizeRole(session?.user?.role);
    const isSuperAdmin = session?.user?.email === 'billgstapp@gmail.com' || session?.user?.email === 'ganshyampaliwal20@gmail.com';

    const menuItems: MenuItem[] = [];

    const canSeeSales = (isSalesRole(userRole) || isAccountantRole(userRole) || userRole === 'USER') && businessProfile?.modules?.invoicing !== false;
    const canSeeAccounting = (isAccountantRole(userRole) || userRole === 'USER') && businessProfile?.modules?.accounting !== false;
    const canSeeStaff = (isAttendanceRole(userRole) || userRole === 'USER') && businessProfile?.modules?.staff !== false;
    const canSeeInventory = (isAccountantRole(userRole) || userRole === 'USER') && businessProfile?.modules?.inventory !== false;
    const isOwner = isOwnerRole(userRole) || userRole === 'USER';

    const needsProfileSetup = !businessProfile?.name || !businessProfile?.address;
    if (canSeeSales) {
        menuItems.push({
            icon: FaFileInvoice,
            label: t.invoices,
            href: '/dashboard/invoices',
            subItems: [
                { label: t.invoices, href: '/dashboard/invoices', icon: FaFileInvoice },
                { label: t.taxInvoice, href: '/dashboard/invoices/new?type=TAX_INVOICE', icon: FaFileAlt },
                { label: t.billOfSupply, href: '/dashboard/invoices/new?type=BILL_OF_SUPPLY', icon: FaReceipt },
                { label: t.eWayBill, href: '/dashboard/invoices/new?type=E_WAY_BILL', icon: FaBox },
                { label: t.deliveryChallan, href: '/dashboard/invoices/new?type=DELIVERY_CHALLAN', icon: FaFileContract },
                { label: t.quotations || 'Quotation', href: '/dashboard/quotations', icon: FaFileAlt },
            ]
        });
    }

    if (canSeeSales) {
        menuItems.push({ icon: FaUsers, label: t.customers, href: '/dashboard/customers' });
    }

    if (canSeeAccounting) {
        menuItems.push({ icon: FaUsers, label: 'Suppliers', href: '/dashboard/suppliers' });
        menuItems.push({ icon: FaReceipt, label: 'Purchases', href: '/dashboard/purchases' });
    }

    if (canSeeInventory) {
        menuItems.push({ icon: FaBox, label: t.inventory, href: '/dashboard/inventory' });
    }

    if (canSeeAccounting) {
        menuItems.push({ icon: FaFileContract, label: t.gstReturns || 'GST Returns', href: '/dashboard/gst-returns' });
        menuItems.push({ icon: FaChartBar, label: t.reports, href: '/dashboard/reports' });
        menuItems.push({ icon: FaMoneyBillWave, label: t.expenses || 'Expenses', href: '/dashboard/expenses' });
    }

    if (canSeeAccounting) {
        // removed kharcha tracker link
    }

    if (canSeeStaff) {
        menuItems.push({ icon: FaIdCard, label: 'Attendance', href: '/dashboard/staff' });
    }

    if (isOwner) {
        menuItems.push({ icon: FaStar, label: t.subscription || 'Premium Plans', href: '/dashboard/pricing' });
        menuItems.push({ icon: FaUsers, label: t.referEarn || 'Refer & Earn', href: '/dashboard/referral' });
    }

    menuItems.push({
        icon: FaCog,
        label: needsProfileSetup ? 'Setup Business' : (t.settings || 'Business Settings'),
        href: '/dashboard/settings',
        highlight: needsProfileSetup
    });

    menuItems.push({
        icon: FaHeadset,
        label: t.helpAndSupport || 'Help & Support',
        href: '/dashboard/help',
        onClick: () => {
            setIsSidebarOpen(false);
            setSupportChatOpen(true);
        }
    });

    menuItems.push({
        icon: FaBolt,
        label: 'Free AI Assistant',
        href: '#',
        onClick: () => {
            setIsSidebarOpen(false);
            setIsDemoNLPOpen(true);
        }
    });

    menuItems.push({ icon: FaInfoCircle, label: t.aboutUs || 'About Us', href: '/about' });
    menuItems.push({ icon: FaShieldAlt, label: t.privacyPolicy || 'Privacy Policy', href: '/privacy' });

    if (isSuperAdmin) {
        menuItems.push({ icon: FaShieldAlt, label: t.adminPanel || 'Admin Panel', href: '/dashboard/admin' });
    }

    const handleLogout = async () => {
        try {
            document.cookie = 'billgst_workspace_id=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT';
            document.cookie = 'billgst_workspace_role=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT';
            await resetStore();
        } catch (e) {
            console.error('Logout cleanup failed:', e);
        } finally {
            signOut({ callbackUrl: '/' });
        }
    };

    return (
        <div className="h-[100dvh] bg-white flex flex-col overflow-hidden">
            {/* Global Safe Area Protector for Status Bar (Dark background makes white icons visible) */}
            <div className="w-full bg-[#0f172a] shrink-0 md:hidden z-[100]" style={{ height: 'env(safe-area-inset-top, 0px)' }}></div>

            {/* 2. Main Flex Container */}
            <div className="flex-1 flex overflow-hidden bg-[#f1f5f9] relative">


                {/* Sidebar */}
                <aside
                    className={`absolute md:relative inset-y-0 left-0 z-[60] w-[82%] max-w-[300px] md:w-72 bg-white md:border-r border-slate-200 transform transition-transform duration-300 ease-in-out md:translate-x-0 md:static shadow-2xl md:shadow-none rounded-r-[16px] md:rounded-none overflow-hidden pb-[env(safe-area-inset-bottom)] ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
                        }`}
                >
                    <div className="h-full flex flex-col">
                        {/* Business Card - Clean White Design */}
                        <div className="relative mx-4 mt-6 mb-4 rounded-[20px] bg-white border border-slate-200 shadow-sm hover:shadow-md transition-all group cursor-pointer" onClick={() => { router.push('/dashboard'); setIsSidebarOpen(false); }}>
                            <div className="relative bg-white rounded-[19px] p-6 flex flex-col items-center text-center transition-all overflow-hidden border border-slate-100">
                                {/* Logo Container */}
                                <div className="w-[76px] h-[76px] rounded-[22px] bg-slate-50 flex items-center justify-center text-slate-800 text-[34px] overflow-hidden relative shadow-sm mb-4 border border-slate-200 group-hover:scale-105 transition-transform duration-300 z-10">
                                    {businessProfile.logo ? (
                                        <Image src={businessProfile.logo} alt="Logo" fill className="object-contain" />
                                    ) : (
                                        <FaReceipt className="text-slate-700" />
                                    )}
                                </div>

                                {/* Business Name */}
                                <div className="w-full relative z-10">
                                    <h2 className="text-[20px] font-extrabold text-slate-900 leading-tight truncate tracking-tight px-1">
                                        {businessProfile.name || 'Your Business'}
                                    </h2>
                                </div>

                                {/* Mobile Close Button */}
                                <button
                                    onClick={(e) => { e.stopPropagation(); setIsSidebarOpen(false); }}
                                    className="md:hidden absolute top-3 right-3 w-[32px] h-[32px] rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600 transition-colors border border-slate-200 z-20"
                                >
                                    <FaTimes size={14} />
                                </button>
                            </div>
                        </div>

                        {/* Language row */}
                        <div className="flex shrink-0 mb-5 mt-3 px-6">
                            <LanguageSelector showLabel={true} />
                        </div>

                        {/* Menu Items Container */}
                        <nav className="flex-1 overflow-y-auto custom-scrollbar pt-2 pb-6 flex flex-col gap-[8px]" style={{ paddingLeft: '24px', paddingRight: '16px' }}>
                            {/* Removed 'Menu' text */}

                            {menuItems.filter(item => !item.isAuth).map((item) => {
                                const Icon = item.icon;
                                const isActive = pathname === item.href || (item.subItems?.some(sub => pathname === sub.href));
                                const hasSubItems = item.subItems && item.subItems.length > 0;

                                if (hasSubItems) {
                                    return (
                                        <div key={item.label} className="flex flex-col">
                                            <button
                                                onClick={() => setIsInvoiceOpen(!isInvoiceOpen)}
                                                className={`flex items-center gap-4 px-3 py-3.5 rounded-[12px] cursor-pointer transition-all w-full text-left
                                                ${isActive ? 'bg-[#EEEDFE] shadow-sm' : 'text-[#333] hover:bg-[#f5f5f5]'}`}
                                            >
                                                <div className={`w-[38px] h-[38px] rounded-[10px] flex items-center justify-center text-[18px] shrink-0 transition-colors
                                                ${isActive ? 'bg-[#CECBF6] text-[#3C3489]' : 'bg-[#f0f0f0] text-[#666]'}`}>
                                                    <Icon />
                                                </div>
                                                <span className={`text-[15px] flex-1 ${isActive ? 'text-[#3C3489] font-bold' : 'font-medium'}`}>{item.label}</span>
                                                {isInvoiceOpen ? <FaChevronUp className="text-[#bbb] text-[13px]" /> : <FaChevronDown className="text-[#bbb] text-[13px]" />}
                                            </button>

                                            {isInvoiceOpen && (
                                                <div className="flex flex-col gap-2 mt-2 px-2 py-3 bg-[#F4F3FF] rounded-[16px] border border-[#E4E1FA] shadow-inner mx-1">
                                                    {item.subItems?.map((sub) => {
                                                        const SubIcon = sub.icon || FaFileAlt;
                                                        const isSubActive = pathname === sub.href;
                                                        return (
                                                            <Link
                                                                key={sub.href}
                                                                href={sub.href}
                                                                prefetch={true}
                                                                onClick={() => setIsSidebarOpen(false)}
                                                                className={`flex items-center gap-4 px-3 py-3 rounded-[12px] transition-all
                                                                ${isSubActive ? 'bg-[#534AB7] text-white shadow-md transform scale-[1.02]' : 'bg-white hover:bg-[#EAE8FD] text-[#444] hover:text-[#3C3489] shadow-sm hover:shadow-md'}`}
                                                            >
                                                                <div className={`w-[36px] h-[36px] rounded-[10px] flex items-center justify-center text-[16px] shrink-0 transition-colors
                                                                ${isSubActive ? 'bg-white/20 text-white' : 'bg-[#F4F3FF] text-[#534AB7]'}`}>
                                                                    <SubIcon />
                                                                </div>
                                                                <span className={`text-[15px] ${isSubActive ? 'font-bold' : 'font-semibold'}`}>{sub.label}</span>
                                                            </Link>
                                                        );
                                                    })}
                                                </div>
                                            )}
                                        </div>
                                    );
                                }

                                return (
                                    <Link
                                        key={item.label}
                                        href={item.href}
                                        prefetch={true}
                                        onClick={(e) => {
                                            setIsSidebarOpen(false);
                                            if (item.onClick) {
                                                if (item.href === '#') {
                                                    e.preventDefault();
                                                }
                                                item.onClick();
                                            }
                                        }}
                                        className={`relative flex items-center gap-4 px-3 py-3.5 rounded-[12px] cursor-pointer transition-all
                                        ${isActive ? 'bg-[#EEEDFE] shadow-sm' : 'text-[#333] hover:bg-[#f5f5f5]'}
                                        ${item.highlight ? 'ring-2 ring-indigo-500 bg-indigo-50 animate-pulse' : ''}`}
                                    >
                                        <div className={`w-[38px] h-[38px] rounded-[10px] flex items-center justify-center text-[18px] shrink-0 transition-colors
                                        ${isActive ? 'bg-[#CECBF6] text-[#3C3489]' : 'bg-[#f0f0f0] text-[#666]'}
                                        ${item.highlight ? 'bg-indigo-600 text-white shadow-md' : ''}`}>
                                            <Icon />
                                        </div>
                                        <span className={`text-[15px] flex-1 ${isActive || item.highlight ? 'text-[#3C3489] font-bold' : 'font-medium'}`}>{item.label}</span>
                                        {item.highlight && (
                                            <span className="absolute top-1/2 -translate-y-1/2 right-4 flex h-3 w-3">
                                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                                                <span className="relative inline-flex rounded-full h-3 w-3 bg-indigo-500"></span>
                                            </span>
                                        )}
                                    </Link>
                                );
                            })}

                            <div className="h-[1px] bg-[#ebebeb] mx-2 my-3" />

                            {/* Auth / Bottom Items */}
                            {menuItems.filter(item => item.isAuth).map((item) => {
                                const Icon = item.icon;
                                const isActive = pathname === item.href;
                                return (
                                    <Link
                                        key={item.href}
                                        href={item.href}
                                        prefetch={true}
                                        onClick={() => setIsSidebarOpen(false)}
                                        className={`flex items-center gap-4 px-3 py-3.5 rounded-[12px] cursor-pointer transition-all
                                        ${isActive ? 'bg-[#EEEDFE] shadow-sm' : 'text-[#333] hover:bg-[#f5f5f5]'}`}
                                    >
                                        <div className={`w-[38px] h-[38px] rounded-[10px] flex items-center justify-center text-[18px] shrink-0 transition-colors
                                        ${isActive ? 'bg-[#CECBF6] text-[#3C3489]' : 'bg-[#f0f0f0] text-[#666]'}`}>
                                            <Icon />
                                        </div>
                                        <span className={`text-[15px] flex-1 ${isActive ? 'text-[#3C3489] font-bold' : 'font-medium'}`}>{item.label}</span>
                                    </Link>
                                );
                            })}

                            {/* Additional Quick Action: Settings */}
                            <div className="mt-4 px-3">
                                <WorkspaceSwitcher />
                            </div>
                        </nav>

                        {/* Footer */}
                        <div className="border-t-[0.5px] border-[#ebebeb] p-3 bg-white">
                            <button
                                onClick={handleLogout}
                                className="flex items-center justify-center gap-2 w-full p-2.5 rounded-[9px] bg-[#FCEBEB] border-[0.5px] border-[#F7C1C1] text-[#791F1F] text-[14px] font-medium transition-colors hover:bg-[#F7C1C1]"
                            >
                                <FaSignOutAlt /> {t?.logout || 'Logout'}
                            </button>
                            <p className="text-xs text-slate-500 text-center mt-2 leading-relaxed">
                                {t?.privateAppDisclaimer || 'BillGST is a private app, not a government entity.'}<br />
                                {t?.officialGstInfo || 'For official GST info, visit '}<a href="https://gst.gov.in" target="_blank" className="text-indigo-600 no-underline">gst.gov.in</a>{t?.seeOfficialInfo ? ` ${t.seeOfficialInfo}` : ''}
                            </p>
                        </div>
                    </div>
                </aside>

                {/* Right Side Content Area */}
                <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
                    {/* Header - Fixed inside the flex container, below safe area automatically */}
                    <header className="z-50 shrink-0 bg-white shadow-sm border-b border-slate-200 flex flex-col items-center w-full md:hidden">
                        <div className="w-full max-w-[1600px] flex items-center justify-between px-3 sm:px-6 md:px-12 h-[50px]">
                            <div className="flex items-center justify-between w-full h-full relative">
                                {/* Left Side: Logo + Business Name */}
                                <div className="flex items-center gap-3">
                                    <Link href="/dashboard" className="flex items-center gap-2.5 group" style={{ paddingLeft: '0px', marginBottom: '0px' }}>
                                        <div className="relative w-9 h-9 sm:w-10 sm:h-10 md:w-11 md:h-11 rounded-xl p-1 overflow-hidden shadow-xs border border-slate-200 group-hover:border-slate-400 transition-all flex-shrink-0 bg-white">
                                            <Image
                                                src={businessProfile?.logo || "/logo.png"}
                                                alt="Business Logo"
                                                fill
                                                className="object-contain p-0.5 bg-white"
                                                onError={(e) => {
                                                    e.currentTarget.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='white'%3E%3Cpath d='M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z'/%3E%3C/svg%3E"
                                                }}
                                            />
                                        </div>
                                        <div className="flex flex-col max-w-[140px] md:max-w-[200px]">
                                            <h1 className="font-bold text-slate-900 text-sm md:text-base truncate tracking-tight">{businessProfile?.name || 'BillGST'}</h1>
                                        </div>
                                    </Link>
                                </div>

                                {/* Center: Removed Time & Date based on user request */}
                                <div className="flex-1"></div>

                                {/* Right Side: Menu */}
                                <div className="flex items-center gap-1.5 md:gap-4 pr-0">
                                    <Link
                                        href="/dashboard/settings"
                                        className="flex items-center justify-center w-8 h-8 md:w-10 md:h-10 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-full transition-all"
                                        title="Business Settings"
                                    >
                                        <FaCog size={16} />
                                    </Link>
                                    <button
                                        onClick={handleLogout}
                                        className="hidden md:flex items-center justify-center w-10 h-10 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-full transition-all"
                                        title="Logout"
                                    >
                                        <FaSignOutAlt />
                                    </button>

                                    {/* Mobile Menu Button - High Contrast Dark Badge */}
                                    <button
                                        onClick={() => setIsSidebarOpen(true)}
                                        className="md:hidden flex items-center justify-center w-10 h-10 text-white bg-[#0f172a] hover:bg-slate-800 rounded-xl transition-all shadow-md active:scale-95 border-2 border-slate-900"
                                        style={{ padding: '0px', minWidth: '40px', minHeight: '40px' }}
                                        aria-label="Open Menu"
                                    >
                                        <FaBars size={18} color="#ffffff" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </header>

                    {/* Page Content */}
                    <main className="flex-1 overflow-y-auto overflow-x-hidden scroll-smooth relative">
                        <div className="max-w-[1600px] mx-auto w-full animate-fadeIn pb-12">
                            {children}
                        </div>
                    </main>
                </div>

            </div> {/* Close Main Flex Container */}

            {/* 3. Safe Area Protector (Bottom) */}
            <div className="w-full bg-white shrink-0" style={{ height: 'env(safe-area-inset-bottom)' }}></div>

            {/* Mobile Overlay */}
            {isSidebarOpen && (
                <div
                    className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 md:hidden transition-opacity duration-300"
                    onClick={() => setIsSidebarOpen(false)}
                />
            )}
            <RegistrationPopup />
            <SupportChatWidget />
            <UpgradeModal />

            <AICopilotLiveHUD />
            <DemoNLPAssistant isOpen={isDemoNLPOpen} onClose={() => setIsDemoNLPOpen(false)} />

            {/* NLP Assistant FAB */}
            {pathname === '/dashboard' && (
                <button
                    onClick={() => setIsDemoNLPOpen(true)}
                    className="fixed bottom-6 md:bottom-8 right-6 md:right-8 z-[90] w-14 h-14 bg-[#0f172a] text-white rounded-full flex items-center justify-center shadow-[0_8px_30px_rgba(0,0,0,0.25)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.4)] transition-all hover:scale-110 active:scale-95 border-2 border-slate-700"
                    title="Free AI Assistant"
                >
                    <FaRobot size={24} className="animate-pulse" />
                </button>
            )}
            {/* <VoiceAssistant isOpen={isVoiceAssistantOpen} onClose={() => setIsVoiceAssistantOpen(false)} /> */}
            <PushNotificationSetup />
            <PlayStoreReviewPrompt />
        </div>
    );
}
