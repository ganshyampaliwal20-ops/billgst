"use client";

import { useState, useEffect, useMemo, useRef } from 'react';
import { useStore } from '@/lib/store';
import { getTranslations } from '@/lib/translations';
import { toast } from 'react-hot-toast';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { getVisitingCardText, openWhatsAppChat } from '@/lib/whatsapp-utils';
import { useDebounce } from '@/lib/useDebounce';

export default function CustomersPage() {
    const router = useRouter();
    const customers = useStore((state: any) => state.customers);
    const invoices = useStore((state: any) => state.invoices);
    const addCustomer = useStore((state: any) => state.addCustomer);
    const updateCustomer = useStore((state: any) => state.updateCustomer);
    const deleteCustomer = useStore((state: any) => state.deleteCustomer);
    const businessProfile = useStore((state: any) => state.businessProfile);
    const settings = useStore((state: any) => state.settings);
    const fetchCustomers = useStore((state: any) => state.fetchCustomers);
    const aiDraftData = useStore((state: any) => state.aiDraftData);
    const setAiDraftData = useStore((state: any) => state.setAiDraftData);
    const updateAiCopilotStep = useStore((state: any) => state.updateAiCopilotStep);
    const completeAiCopilotAction = useStore((state: any) => state.completeAiCopilotAction);
    const [isClient, setIsClient] = useState(false);
    const t = getTranslations(settings?.language || 'en');

    const [activeTab, setActiveTab] = useState('Parties');
    const [activeFilter, setActiveFilter] = useState('all');
    const [searchTerm, setSearchTerm] = useState('');
    const debouncedSearchTerm = useDebounce(searchTerm, 300);

    const [showAddModal, setShowAddModal] = useState(false);
    const [visibleCount, setVisibleCount] = useState(50);
    const loadMoreRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        setVisibleCount(50);
    }, [debouncedSearchTerm, activeFilter]);

    const [page, setPage] = useState(1);
    const [isLoadingMore, setIsLoadingMore] = useState(false);

    const [newName, setNewName] = useState('');
    const [newPhone, setNewPhone] = useState('');
    const [newBal, setNewBal] = useState('');

    useEffect(() => { 
        setIsClient(true); 
        if (fetchCustomers) fetchCustomers(false, 1);
    }, []);

    useEffect(() => {
        if (!isClient || !aiDraftData) return;
        if (aiDraftData.type === 'CUSTOMER') {
            const custName = aiDraftData.name || '';
            const custPhone = aiDraftData.phone || '';
            
            const t1 = setTimeout(() => {
                setShowAddModal(true);
                updateAiCopilotStep(0, 'done', 'Customer form open ho gaya!');
            }, 200);

            const t2 = setTimeout(() => {
                setNewName(custName);
                setNewPhone(custPhone);
                updateAiCopilotStep(1, 'done', `Details (${custName} ${custPhone}) fill ho gayi!`);
                completeAiCopilotAction(`✅ Customer form auto-fill ho gaya!`);
                setAiDraftData(null);
            }, 800);

            return () => {
                clearTimeout(t1);
                clearTimeout(t2);
            };
        } else if (aiDraftData.type === 'PAYMENT') {
            if (aiDraftData.partyName) {
                const searchClean = aiDraftData.partyName.trim().toLowerCase();
                const targetCust = customers.find((c: any) => 
                    c.name?.toLowerCase().includes(searchClean) ||
                    searchClean.includes(c.name?.toLowerCase())
                );
                if (targetCust) {
                    updateAiCopilotStep(0, 'done', `Customer "${targetCust.name}" profile load ho gayi!`);
                    const amtParam = aiDraftData.amount ? `&amount=${aiDraftData.amount}` : '';
                    const t = setTimeout(() => {
                        updateAiCopilotStep(1, 'done', `Payment ₹${aiDraftData.amount || ''} ready!`);
                        completeAiCopilotAction(`✅ "${targetCust.name}" ki payment entry ready!`);
                        setAiDraftData(null);
                        router.push('/dashboard/customers/' + targetCust.id + '?action=payment' + amtParam);
                    }, 500);
                    return () => clearTimeout(t);
                } else if (customers.length > 0) {
                    updateAiCopilotStep(0, 'done', `Customer "${aiDraftData.partyName}" search kiya`);
                    completeAiCopilotAction(`⚠️ Customer "${aiDraftData.partyName}" nahi mila. Search open kar diya gaya hai.`);
                    toast.error('Customer not found for payment: ' + aiDraftData.partyName);
                    setSearchTerm(aiDraftData.partyName);
                    setAiDraftData(null);
                }
            } else {
                completeAiCopilotAction('Payment screen ready');
                setAiDraftData(null);
            }
        }
    }, [isClient, aiDraftData, customers, updateAiCopilotStep, completeAiCopilotAction]);

    const getCustomerBalance = (customerId: string) => {
        const customerInvoices = invoices.filter((inv: any) => inv.customer_id === customerId || inv.customer?.id === customerId);
        const total = customerInvoices.reduce((sum: number, inv: any) => sum + (parseFloat(inv.total_amount) || 0), 0);
        const paid = customerInvoices.reduce((sum: number, inv: any) => sum + (parseFloat(inv.paid_amount) || 0), 0);
        const cust = customers.find((c: any) => c.id === customerId);
        const opening = parseFloat(cust?.opening_balance ?? cust?.openingBalance ?? 0) || 0;
        return opening + total - paid;
    };

    const getInitials = (name: string) => name.trim().split(' ').map((w: string) => w[0]).join('').substring(0, 2).toUpperCase();
    const avatarColors = ['#6366f1', '#14b8a6', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#0ea5e9', '#10b981', '#f97316', '#06b6d4'];
    const getColor = (id: number) => avatarColors[id % avatarColors.length];

    const { finalList, totalCount, pendingTotal, receivedTotal } = useMemo(() => {
        let filtered = customers.filter((c: any) =>
            c.name.toLowerCase().includes(debouncedSearchTerm.toLowerCase()) ||
            (c.phone && c.phone.includes(debouncedSearchTerm))
        );

        const uniqueMap = new Map();
        filtered.forEach((c: any) => {
            const key = c.phone ? c.phone.trim() : c.name.trim().toLowerCase();
            if (!uniqueMap.has(key)) uniqueMap.set(key, c);
        });
        filtered = Array.from(uniqueMap.values());

        const processed = filtered.map((c: any, index: number) => {
            const gbal = getCustomerBalance(c.id);
            return {
                ...c,
                _index: index,
                balance: gbal,
                amountStr: `₹${Math.abs(gbal).toLocaleString('en-IN')}`,
                status: gbal > 0 ? 'pending' : 'received',
                tag: c.partyType === 'VIP' ? 'VIP' : (c.partyType || 'New')
            };
        });

        let final = processed;
        if (activeFilter === 'pending') final = processed.filter((c: any) => c.status === 'pending');
        if (activeFilter === 'received') final = processed.filter((c: any) => c.status === 'received');
        if (activeFilter === 'vip') final = processed.filter((c: any) => c.tag === 'VIP');
        if (activeFilter === 'new') final = processed.filter((c: any) => c.tag === 'New');

        return {
            finalList: final,
            totalCount: processed.length,
            pendingTotal: processed.filter((c: any) => c.status === 'pending').reduce((s: number, c: any) => s + c.balance, 0),
            receivedTotal: processed.filter((c: any) => c.status === 'received').reduce((s: number, c: any) => s + Math.abs(c.balance), 0)
        };
    }, [customers, debouncedSearchTerm, activeFilter, invoices]);

    const handleAdd = () => {
        if (!newName || newPhone.length < 10) {
            toast.error('Name aur 10-digit phone zaroori hai!');
            return;
        }
        const existing = customers.find((c: any) => c.phone === newPhone);
        if (existing) {
            toast.error('Is phone number se pehle hi ek customer maujud hai: ' + existing.name);
            return;
        }
        addCustomer({
            id: crypto.randomUUID(),
            name: newName.toUpperCase(),
            phone: newPhone,
            opening_balance: parseFloat(newBal) || 0,
            partyType: 'New',
            created_at: new Date().toISOString()
        });
        setNewName(''); setNewPhone(''); setNewBal('');
        setShowAddModal(false);
        toast.success('✅ ' + newName + ' add ho gaya!');
    };

    const handleWhatsApp = (c: any, e: any) => {
        e.stopPropagation();
        const phone = c.phone?.replace(/\D/g, '') || '';
        if (!phone) {
            toast.error('Pahle customer ka mobile number add karein, uske baad WhatsApp par share hoga.', { icon: '📱' });
            return;
        }
        const businessName = businessProfile?.name || 'Our Business';
        let message = `${t.namaste || 'Namaste'} ${c.name} 🙏\n\n`;
        message += `${t.paymentPendingMsg || 'Aapka payment pending hai, kripya apna hisaab clear karein.'}\n\n`;
        message += `💰 *${t.totalAmount || 'Total Amount'}:* ${c.amountStr}\n`;
        message += `👉 *${t.status || 'Status'}:* ${t.outstanding || 'Aapko Dena Hai (Outstanding)'}\n\n`;
        message += `${t.thankYou || 'Dhanyawad'},\n*${businessName}*`;
        message += getVisitingCardText(businessProfile);
        openWhatsAppChat(phone, message);
        toast.success('Opening WhatsApp...');
    };

    const formatLakhs = (val: number) => {
        if (val >= 100000) return `₹${(val / 100000).toFixed(1)}L`;
        if (val >= 1000) return `₹${(val / 1000).toFixed(1)}K`;
        return `₹${val}`;
    };

    const handleDownloadReport = async () => {
        try {
            let csvContent = "Name,Phone,Tag,Status,Balance\n";
            finalList.forEach((c: any) => {
                const row = `"${c.name}","${c.phone}","${c.tag}","${c.status}","${c.balance}"`;
                csvContent += row + "\n";
            });
            const fileName = `Balance_Report_${new Date().toISOString().split('T')[0]}.csv`;
            
            if (typeof window !== 'undefined') {
                try {
                    const { Capacitor } = await import('@capacitor/core');
                    if (Capacitor.isNativePlatform()) {
                        const { Filesystem, Directory, Encoding } = await import('@capacitor/filesystem');
                        const { Share } = await import('@capacitor/share');
                        const { LocalNotifications } = await import('@capacitor/local-notifications');
                        
                        const savedFile = await Filesystem.writeFile({
                            path: fileName,
                            data: csvContent,
                            directory: Directory.Documents,
                            encoding: Encoding.UTF8
                        });
                        
                        try {
                            await LocalNotifications.requestPermissions();
                            await LocalNotifications.schedule({
                                notifications: [{
                                    title: 'Report Downloaded',
                                    body: `${fileName} saved to Documents folder.`,
                                    id: Math.floor(Math.random() * 100000),
                                    extra: {
                                        filePath: savedFile.uri,
                                        fileName: fileName,
                                        mimeType: 'text/csv'
                                    }
                                }]
                            });
                        } catch(e) {}
                        
                        try {
                            await Share.share({
                                title: 'Share Report',
                                url: savedFile.uri,
                                dialogTitle: 'Share or Open Report'
                            });
                        } catch (e) {}
                        toast.success(t.balanceReportDownloaded || 'Report Downloaded!');
                        return;
                    }
                } catch(e) { console.error('Capacitor Error:', e); }
            }
            
            // Fallback for Web
            const encodedUri = encodeURI("data:text/csv;charset=utf-8," + csvContent);
            const link = document.createElement("a");
            link.setAttribute("href", encodedUri);
            link.setAttribute("download", fileName);
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            toast.success(t.balanceReportDownloaded || 'Report Downloaded!');
        } catch (error) {
            toast.error(t.errorDownloadingReport || 'Error downloading report');
        }
    };

    const handleDelete = (id: string, name: string, e: any) => {
        e.stopPropagation();
        if (window.confirm(`Kya aap sach me ${name} ko delete karna chahte hain?`)) {
            deleteCustomer(id);
            toast.success(`${name} delete ho gaya.`);
        }
    };

    const handleLoadMore = async () => {
        setIsLoadingMore(true);
        const nextPage = page + 1;
        try {
            if (fetchCustomers) await fetchCustomers(true, nextPage);
            setPage(nextPage);
        } catch(e) {
            console.error(e);
        }
        setIsLoadingMore(false);
    };

    if (!isClient) return (
        <div className="w-full h-full p-4 md:p-6 animate-pulse flex flex-col gap-4">
            <div className="h-16 bg-white rounded-2xl border border-slate-100"></div>
            <div className="h-48 bg-white rounded-2xl border border-slate-100"></div>
        </div>
    );

    return (
        <div style={{ background: '#f4f6fc', minHeight: '100vh', paddingBottom: '30px' }}>
            <style dangerouslySetInnerHTML={{
                __html: `
:root {
  --ink: #0c0f1a;
  --ink2: #1e2436;
  --slate: #3d4663;
  --muted: #8892aa;
  --faint: #eef0f7;
  --border: #e4e8f4;
  --white: #ffffff;
  --teal: #00c4a7;
  --teal-dark: #009e87;
  --teal-glow: rgba(0,196,167,0.15);
  --red: #ff4d6d;
  --red-soft: #fff0f3;
  --green: #00c48c;
  --green-soft: #f0fdf8;
  --amber: #f59e0b;
  --card-shadow: 0 2px 12px rgba(12,15,26,0.06), 0 1px 3px rgba(12,15,26,0.04);
  --card-shadow-hover: 0 8px 32px rgba(12,15,26,0.12), 0 2px 8px rgba(12,15,26,0.06);
}

.shell_wrapper {
  font-family: 'Sora', sans-serif;
  background: #f4f6fc;
  min-height: 100vh;
  color: var(--ink);
}

.shell {
  max-width: 100%;
  margin: 0 auto;
  background: #f4f6fc;
  min-height: 100vh;
  position: relative;
  overflow: hidden;
}
@media (min-width: 768px) {
  .list {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
    gap: 16px;
  }
  .customer-card { margin-bottom: 0; }
  .stats-strip { max-width: 800px; margin: 0 auto; margin-bottom: 20px;}
  .search-wrap { max-width: 800px; margin: 0 auto; }
  .filter-row { justify-content: center; }
  .list-header { justify-content: space-between; padding-left: 20px; padding-right: 20px;}
}

.topbar {
  background: #ffffff; border-bottom: 1.5px solid var(--border); box-shadow: 0 1px 3px rgba(0,0,0,0.04);
  padding: 16px 16px 20px;
  position: sticky;
  top: 0;
  z-index: 50;
  border-bottom: 1px solid rgba(255,255,255,0.05);
}
.topbar-row1 {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 18px;
}
.back-btn {
  width: 38px; height: 38px;
  background: #f1f5f9;
  border: 1px solid var(--border);
  border-radius: 10px;
  display: flex; align-items: center; justify-content: center;
  cursor: pointer;
  color: var(--ink);
  font-size: 20px;
  flex-shrink: 0;
  transition: all 0.2s;
  text-decoration: none;
}
.back-btn:hover { background: rgba(255,255,255,0.15); }

.topbar-title {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
}
.topbar-title h1 {
  font-size: 18px; font-weight: 800; color: var(--ink); letter-spacing: -0.3px; margin: 0;
  white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
}
.topbar-title p  {
  font-size: 11px; font-weight: 600; color: var(--muted); text-transform: uppercase; letter-spacing: 0.5px; margin-top: 3px; margin-bottom: 0;
  white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
}

.topbar-icons { display: flex; gap: 8px; flex-shrink: 0; }
.icon-btn {
  width: 38px; height: 38px;
  background: rgba(255,255,255,0.08);
  border: 1px solid rgba(255,255,255,0.12);
  border-radius: 10px;
  display: flex; align-items: center; justify-content: center;
  cursor: pointer; font-size: 18px; position: relative;
  transition: all 0.2s;
  color: #fff;
}
.icon-btn:hover { background: rgba(255,255,255,0.15); }
.icon-btn .badge {
  position: absolute; top: -5px; right: -5px;
  width: 18px; height: 18px;
  background: var(--red);
  border-radius: 50%;
  font-size: 10px; font-weight: 700; color: #fff;
  display: flex; align-items: center; justify-content: center;
  border: 2px solid #1a2040;
}

.tabs {
  display: flex;
  background: #f1f5f9;
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 4px;
  width: 100%;
}
.tab {
  flex: 1;
  padding: 10px;
  text-align: center;
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.5px;
  color: var(--muted);
  border-radius: 10px;
  cursor: pointer;
  transition: all 0.25s;
}
.tab.active {
  background: var(--ink);
  color: #fff;
  box-shadow: 0 2px 8px rgba(0,0,0,0.15);
}

.search-wrap { padding: 14px 16px 4px; }
.search-box {
  display: flex;
  align-items: center;
  background: var(--white);
  border: 1.5px solid var(--border);
  border-radius: 14px;
  padding: 11px 14px;
  gap: 10px;
  box-shadow: var(--card-shadow);
  transition: all 0.2s;
}
.search-box:focus-within {
  border-color: var(--teal);
  box-shadow: 0 0 0 3px var(--teal-glow);
}
.search-box input {
  flex: 1; border: none; outline: none;
  font-family: 'Sora', sans-serif;
  font-size: 13.5px; font-weight: 500;
  color: var(--ink); background: transparent;
}
.search-box input::placeholder { color: #c0c8da; font-weight: 400; }
.search-icon {
  width: 32px; height: 32px;
  background: var(--teal); border-radius: 9px;
  display: flex; align-items: center; justify-content: center;
  font-size: 14px; flex-shrink: 0; cursor: pointer; color: #fff;
}

.filter-row {
  display: flex; gap: 8px; padding: 12px 16px 6px;
  overflow-x: auto; scrollbar-width: none;
}
.filter-row::-webkit-scrollbar { display: none; }
.chip {
  white-space: nowrap; padding: 6px 14px; border-radius: 20px;
  font-size: 11.5px; font-weight: 600; border: 1.5px solid var(--border);
  background: var(--white); color: var(--muted);
  cursor: pointer; transition: all 0.2s; flex-shrink: 0;
}
.chip.active { background: var(--ink); color: #fff; border-color: var(--ink); }
.chip:hover:not(.active) { border-color: var(--teal); color: var(--teal); }

.stats-strip {
  display: grid; grid-template-columns: repeat(3, 1fr);
  gap: 10px; padding: 8px 16px 12px;
}
.stat-card {
  background: var(--white); border-radius: 14px; padding: 12px 10px;
  text-align: center; box-shadow: var(--card-shadow); border: 1px solid var(--border);
  animation: fadeUp 0.4s ease both;
}
.stat-label { font-size: 9.5px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.7px; color: var(--muted); margin-bottom: 5px; }
.stat-value { font-size: 15px; font-weight: 700; font-family: 'JetBrains Mono', monospace; }
.stat-value.red { color: var(--red); }
.stat-value.green { color: var(--green); }
.stat-value.ink { color: var(--ink); }

.list-header {
  display: flex; align-items: center; justify-content: space-between;
  padding: 4px 16px 10px;
}
.list-count { font-size: 12px; font-weight: 700; color: var(--slate); }
.list-count span { color: var(--teal); }
.balance-report-btn {
  background: linear-gradient(135deg, var(--ink), var(--slate));
  color: #fff; border: none; padding: 7px 14px; border-radius: 8px;
  font-family: 'Sora', sans-serif; font-size: 11px; font-weight: 600;
  cursor: pointer; letter-spacing: 0.4px;
  display: flex; align-items: center; gap: 5px; transition: all 0.2s;
}

.list { padding: 0 16px 100px; }
.customer-card {
  background: var(--white); border-radius: 16px; padding: 0; margin-bottom: 10px;
  box-shadow: var(--card-shadow); border: 1px solid var(--border);
  overflow: hidden; cursor: pointer; transition: all 0.25s ease;
  animation: fadeUp 0.4s ease both;
}

@keyframes fadeUp {
  from { opacity: 0; transform: translateY(14px); }
  to   { opacity: 1; transform: translateY(0); }
}

.card-top { display: flex; align-items: center; padding: 14px 14px 10px; gap: 12px; }
.avatar {
  width: 44px; height: 44px; border-radius: 12px;
  display: flex; align-items: center; justify-content: center;
  font-size: 17px; font-weight: 700; color: #fff; flex-shrink: 0; position: relative;
}
.avatar .num {
  position: absolute; bottom: -4px; right: -4px;
  width: 18px; height: 18px; background: var(--ink); border-radius: 6px;
  font-size: 9px; font-weight: 700; color: #fff;
  display: flex; align-items: center; justify-content: center; border: 2px solid var(--white);
}

.card-info { flex: 1; min-width: 0; }
.card-name {
  font-size: 15px; font-weight: 700; color: var(--ink); letter-spacing: -0.3px;
  white-space: nowrap; overflow: hidden; text-overflow: ellipsis; display: flex; align-items: center; gap: 6px;
}
.card-phone { font-size: 12px; color: var(--muted); font-weight: 500; margin-top: 2px; font-family: 'JetBrains Mono', monospace; }

.card-right { text-align: right; }
.pending-tag {
  font-size: 10px; font-weight: 700; text-transform: uppercase;
  letter-spacing: 0.5px; padding: 3px 9px; border-radius: 6px;
  display: inline-block; margin-bottom: 4px;
}
.pending-tag.red { background: var(--red-soft); color: var(--red); }
.pending-tag.green { background: var(--green-soft); color: var(--green); }
.card-amount { font-family: 'JetBrains Mono', monospace; font-size: 16px; font-weight: 700; letter-spacing: -0.5px; }
.card-amount.red { color: var(--red); }
.card-amount.green { color: var(--green); }

.card-bottom { display: flex; align-items: center; border-top: 1px solid var(--faint); padding: 8px 14px; gap: 6px; }
.action-btn {
  display: flex; align-items: center; gap: 5px; padding: 6px 11px;
  border-radius: 8px; border: 1.5px solid var(--border); background: var(--faint);
  font-family: 'Sora', sans-serif; font-size: 11px; font-weight: 600; color: var(--slate);
  cursor: pointer; transition: all 0.18s; text-decoration: none;
}
.action-btn:hover { background: var(--teal-glow); border-color: var(--teal); color: var(--teal-dark); }
.view-label { font-size: 10px; color: var(--muted); font-weight: 500; margin-left: auto; margin-right: 4px; display: flex; align-items: center; gap: 3px; }

.fab {
  position: fixed; bottom: 28px; right: 28px;
  width: 54px; height: 54px; background: var(--ink); color: #fff; box-shadow: 0 4px 16px rgba(0,0,0,0.25);
  border-radius: 16px; display: flex; align-items: center; justify-content: center;
  font-size: 24px; cursor: pointer; box-shadow: 0 8px 28px rgba(0,196,167,0.5);
  transition: all 0.25s; z-index: 40; border: none; color: #fff;
}
.fab:hover { transform: scale(1.08) rotate(10deg); box-shadow: 0 12px 36px rgba(0,196,167,0.6); }

.modal-overlay {
  position: fixed; inset: 0; background: rgba(12,15,26,0.6); backdrop-filter: blur(6px);
  z-index: 100; display: flex; align-items: flex-end; justify-content: center;
  opacity: 0; pointer-events: none; transition: opacity 0.25s;
}
.modal-overlay.open { opacity: 1; pointer-events: all; }
.modal {
  background: var(--white); border-radius: 24px 24px 0 0; width: 100%;
  max-width: 430px; padding: 20px 20px 36px; transform: translateY(100%);
  transition: transform 0.35s cubic-bezier(0.22,1,0.36,1);
}
.modal-overlay.open .modal { transform: translateY(0); }
.modal-handle { width: 36px; height: 4px; background: var(--border); border-radius: 2px; margin: 0 auto 18px; }
.modal-title { font-size: 16px; font-weight: 700; color: var(--ink); margin-bottom: 16px; }

.modal-detail-row { display: flex; justify-content: space-between; align-items: center; padding: 10px 0; border-bottom: 1px solid var(--faint); font-size: 13px; }
.modal-detail-row:last-of-type { border-bottom: none; }
.detail-key { color: var(--muted); font-weight: 500; }
.detail-val { font-weight: 700; color: var(--ink); font-family: 'JetBrains Mono', monospace; font-size: 12.5px; }

.modal-actions { display: flex; gap: 10px; margin-top: 18px; }
.modal-btn {
  flex: 1; padding: 13px; border-radius: 12px; font-family: 'Sora', sans-serif;
  font-size: 13px; font-weight: 700; cursor: pointer; border: none; transition: all 0.2s;
}
.modal-btn.outline { background: var(--faint); color: var(--slate); border: 1.5px solid var(--border); }
.modal-btn.solid { background: linear-gradient(135deg, var(--ink), var(--slate)); color: #fff; }

.empty { text-align: center; padding: 40px 20px; }
.empty .emoji { font-size: 48px; margin-bottom: 12px; }
.empty p { font-size: 14px; color: var(--muted); font-weight: 500; }

@media (max-width: 430px) { .fab { right: 16px; } }
          ` }} />

            <div className="shell_wrapper">
                <div className="shell">
                    <div className="topbar">
                        <div className="topbar-row1" style={{ justifyContent: 'center', marginBottom: 0 }}>
                            <div className="topbar-title" style={{ alignItems: 'center', textAlign: 'center' }}>
                                <h1>{t.allCustomers}</h1>
                                <p>{t.manageYourCustomers}</p>
                            </div>
                        </div>
                    </div>

                    <div className="search-wrap">                      <div className="search-box">
                        <span style={{ fontSize: '15px', color: '#c0c8da' }}>🔍</span>
                        <input type="text" placeholder={t.searchNamePhone} value={searchTerm} onChange={e => setSearchTerm(e.target.value)} />
                        <div className="search-icon">🔍</div>
                    </div>
                    </div>

                    <div className="filter-row">                      {[
                        { id: 'all', label: 'All' },
                        { id: 'pending', label: t.paymentPending },
                        { id: 'received', label: t.amountReceived },
                        { id: 'vip', label: 'VIP' },
                        { id: 'new', label: t.new || 'New' }
                    ].map(f => (
                        <div key={f.id} className={`chip ${activeFilter === f.id ? 'active' : ''}`} onClick={() => setActiveFilter(f.id)}>{f.label}</div>
                    ))}                  </div>

                    <div className="stats-strip">                      <div className="stat-card">
                        <div className="stat-label">{t.all}</div>                          <div className="stat-value ink">{totalCount}</div>
                    </div>
                        <div className="stat-card">
                            <div className="stat-label">{t.paymentPending}</div>                          <div className="stat-value red">{formatLakhs(pendingTotal)}</div>
                        </div>
                        <div className="stat-card">
                            <div className="stat-label">{t.amountReceived}</div>                          <div className="stat-value green">{formatLakhs(receivedTotal)}</div>
                        </div>
                    </div>

                    <div className="list-header">                      <div className="list-count">{t.partyList} (<span>{finalList.length}</span>)</div>
                        <button className="balance-report-btn" onClick={handleDownloadReport}>📊 {t.balanceReport}</button>
                    </div>

                    <div className="list" id="customerList">                      {finalList.length === 0 ? (
                        <div className="empty" style={{ display: 'block' }}>
                            <div className="emoji">🔍</div>
                            <p>Koi customer nahi mila.<br />Search change karein.</p>
                        </div>
                    ) : (() => {
                        return (
                            <>
                                {finalList.slice(0, visibleCount).map((c: any, i: number) => (
                                    <Link key={c.id} href={'/dashboard/customers/' + c.id} className="customer-card" style={{ animationDelay: `${(i % 50) * 0.04}s`, textDecoration: 'none', color: 'inherit', display: 'block' }}>
                                        <div className="card-top">
                                            <div className="avatar" style={{ background: getColor(i) }}>
                                                {getInitials(c.name)}                                          <div className="num">{i + 1}</div>
                                            </div>
                                            <div className="card-info">
                                                <div className="card-name">
                                                    {c.name}                                              {c.tag && <span style={{ fontSize: '9px', background: '#f0fdf8', color: '#00c48c', border: '1px solid #bbf7d0', padding: '1px 6px', borderRadius: '10px', fontWeight: 600, letterSpacing: '.3px' }}>{c.tag}</span>}
                                                </div>
                                                <div className="card-phone">📞 {c.phone}</div>
                                            </div>
                                            <div className="card-right">
                                                <div className={`pending-tag ${c.status === 'pending' ? 'red' : 'green'}`}>
                                                    {c.status === 'pending' ? `⚠ ${t.paymentPending}` : `✓ ${t.amountReceived}`}
                                                </div>
                                                <div className={`card-amount ${c.status === 'pending' ? 'red' : 'green'}`}>
                                                    {c.amountStr}                                          </div>
                                            </div>
                                        </div>
                                        <div className="card-bottom">
                                            <button className="action-btn" onClick={(e) => handleWhatsApp(c, e)}>💬 {t.whatsapp}</button>
                                            <button className="action-btn" onClick={(e) => { e.preventDefault(); e.stopPropagation(); window.location.href = `tel:${c.phone}`; }}>📞 {t.call}</button>
                                            <button className="action-btn" onClick={(e) => handleDelete(c.id, c.name, e)} style={{ color: "var(--red)" }}>🗑️ {t.delete}</button>
                                            <span className="view-label">{t.view} →</span>                                  </div>
                                    </Link>
                                ))}
                                {visibleCount < finalList.length && (
                                    <div 
                                        ref={(el) => {
                                            if (!el) return;
                                            const observer = new IntersectionObserver(([entry]) => {
                                                if (entry.isIntersecting) setVisibleCount(v => v + 50);
                                            }, { rootMargin: '100px' });
                                            observer.observe(el);
                                            return () => observer.disconnect();
                                        }}
                                        style={{ height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                                    >
                                        <span style={{ fontSize: '13px', color: 'var(--ink4, #9ca3af)' }}>Loading more...</span>
                                    </div>
                                )}
                            </>
                        );
                    })()}                  </div>

                    {/* Centered Load More Button for server-side pagination */}
                    {customers?.length >= 20 && customers.length % 20 === 0 && visibleCount >= finalList.length && (
                        <div style={{ display: 'flex', justifyContent: 'center', marginTop: '20px', marginBottom: '80px' }}>
                            <button 
                                onClick={handleLoadMore}
                                disabled={isLoadingMore}
                                style={{ 
                                    padding: '10px 24px', fontSize: '14px', fontWeight: 600, 
                                    borderRadius: '8px', background: 'var(--teal-glow)', color: 'var(--teal-dark)', 
                                    border: '1.5px solid var(--teal)', cursor: isLoadingMore ? 'not-allowed' : 'pointer', transition: 'background 0.2s'
                                }}
                            >
                                {isLoadingMore ? 'Loading...' : 'Load More Customers'}
                            </button>
                        </div>
                    )}
                </div>

                <button className="fab" onClick={() => setShowAddModal(true)}>＋</button>


                <div className={`modal-overlay ${showAddModal ? 'open' : ''}`} onClick={(e) => { if (e.target === e.currentTarget) setShowAddModal(false); }}>
                    <div className="modal">
                        <div className="modal-handle"></div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                            <div className="modal-title" style={{ marginBottom: 0 }}>➕ {t.addNewCustomer}</div>
                            <button onClick={() => setShowAddModal(false)} style={{ background: 'none', border: 'none', fontSize: '20px', cursor: 'pointer', color: 'var(--muted)' }}>×</button>
                        </div>
                        <div style={{ display: 'grid', gap: '12px' }}>
                            <div>
                                <label style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.8px', color: '#8892aa', display: 'block', marginBottom: '6px' }}>{t.nameLabel} *</label>                              <input type="text" placeholder={t.customerNamePlaceholder} style={{ width: '100%', padding: '11px 14px', border: '1.5px solid #e4e8f4', borderRadius: '11px', fontFamily: 'Sora', fontSize: '13.5px', outline: 'none' }} value={newName} onChange={e => setNewName(e.target.value)} />
                            </div>                          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                                <div>
                                    <label style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.8px', color: '#8892aa', display: 'block', marginBottom: '6px' }}>{t.phoneNumberLabel} *</label>                                  <input type="tel" placeholder={t.phonePlaceholder} maxLength={10} style={{ width: '100%', padding: '11px 14px', border: '1.5px solid #e4e8f4', borderRadius: '11px', fontFamily: 'Sora', fontSize: '13.5px', outline: 'none' }} value={newPhone} onChange={e => setNewPhone(e.target.value)} />
                                </div>                              <div>
                                    <label style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.8px', color: '#8892aa', display: 'block', marginBottom: '6px' }}>{t.balanceAmount}</label>                                  <input type="number" placeholder="0" style={{ width: '100%', padding: '11px 14px', border: '1.5px solid #e4e8f4', borderRadius: '11px', fontFamily: 'Sora', fontSize: '13.5px', outline: 'none' }} value={newBal} onChange={e => setNewBal(e.target.value)} />
                                </div>                          </div>
                        </div>
                        <div className="modal-actions">
                            <button className="modal-btn outline" onClick={() => setShowAddModal(false)}>{t.cancel}</button>                          <button className="modal-btn solid" onClick={handleAdd}>{t.save}</button>
                        </div>                  </div>
                </div>

            </div>
        </div>
    );
}

