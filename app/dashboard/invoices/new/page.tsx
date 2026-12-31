/* eslint-disable */
'use client';

import { useState, useEffect, useRef, useMemo, useCallback, Suspense } from 'react';
import dynamic from 'next/dynamic';
import { createPortal } from 'react-dom';
import { useStore } from '@/lib/store';
import { useRouter, useSearchParams } from 'next/navigation';
import {
    FaPlus, FaTrash, FaSave, FaArrowLeft, FaMicrophone, FaMagic,
    FaRobot, FaCheck, FaTimes, FaCamera, FaUserPlus, FaFileInvoice,
    FaBox, FaTruck, FaReceipt, FaRoad, FaCogs, FaChevronLeft, FaEye, FaSearch, FaEllipsisV, FaQrcode
} from "react-icons/fa";
const BarcodeScannerModal = dynamic(() => import('@/app/components/BarcodeScannerModal'), { ssr: false });
import Link from 'next/link';
import { toast } from 'react-hot-toast';
import { translations } from '@/lib/translations';
import LoginPrompt from '@/app/components/LoginPrompt';
import { useSession } from 'next-auth/react';
import { calculateInvoiceTotal } from '@/lib/gst-calculator';
import { DOC_TYPES, DOC_LABELS } from '@/lib/constants';
// tesseract.js & pdf-generator imported dynamically when used
import { getVisitingCardText } from '@/lib/whatsapp-utils';
import { getAiStrings, getSpeechRecognitionLang, getSpeechSynthesisLang } from '@/lib/ai-i18n';

// Proper UUID v4 generator
function generateId() {
    if (typeof crypto !== 'undefined' && crypto.randomUUID) {
        return crypto.randomUUID();
    }
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
        const r = Math.random() * 16 | 0;
        const v = c === 'x' ? r : (r & 0x3 | 0x8);
        return v.toString(16);
    });
}

function NewInvoiceContent() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const { data: session } = useSession();

    // Store Selectors
    const customers = useStore((state: any) => state.customers) || [];
    const products = useStore((state: any) => state.products) || [];
    const addInvoice = useStore((state: any) => state.addInvoice);
    const addCustomer = useStore((state: any) => state.addCustomer);
    const settings = useStore((state: any) => state.settings) || { language: 'en' };
    const selectedLang = settings?.language || 'en';
    const aiUi = getAiStrings(selectedLang);
    const quotations = useStore((state: any) => state.quotations) || [];
    const fetchQuotations = useStore((state: any) => state.fetchQuotations);
    const fetchProducts = useStore((state: any) => state.fetchProducts);
    const fetchCustomers = useStore((state: any) => state.fetchCustomers);
    const fetchInvoices = useStore((state: any) => state.fetchInvoices);
    const businessProfile = useStore((state: any) => state.businessProfile) || {};
    const saveBusinessProfile = useStore((state: any) => state.saveBusinessProfile);
    const invoices = useStore((state: any) => state.invoices) || [];
    const aiDraftData = useStore((state: any) => state.aiDraftData);
    const setAiDraftData = useStore((state: any) => state.setAiDraftData);
    const updateAiCopilotStep = useStore((state: any) => state.updateAiCopilotStep);
    const completeAiCopilotAction = useStore((state: any) => state.completeAiCopilotAction);

    const [isClient, setIsClient] = useState(false);
    const [showLoginPrompt, setShowLoginPrompt] = useState(false);
    const [aiHighlight, setAiHighlight] = useState<string | null>(null);
    const t: any = translations[settings.language as keyof typeof translations] || translations.en;

    // Form State
    const [customerId, setCustomerId] = useState('');
    const [invoiceDate, setInvoiceDate] = useState('');
    const [dueDate, setDueDate] = useState('');
    const [invoiceNumber, setInvoiceNumber] = useState('');
    const [paidAmount, setPaidAmount] = useState('');
    const [selectedItems, setSelectedItems] = useState<any[]>([]);
    const [expandedItemIndex, setExpandedItemIndex] = useState<number | null>(0);
    const [notes, setNotes] = useState('');
    const [docType, setDocType] = useState<string>(DOC_TYPES.TAX_INVOICE);
    const [paymentMode, setPaymentMode] = useState('Cash');
    const [discountPct, setDiscountPct] = useState<number | string>('');
    const [extraCharge, setExtraCharge] = useState<number | string>('');
    const [shippingCharge, setShippingCharge] = useState<number | string>('');

    // Dynamic Options State
    const [options, setOptions] = useState({
        showGstBreakup: true,
        whatsappShare: false,
        eInvoice: false,
        emailInvoice: false,
        recurring: false
    });
    const [selectedPdfSize, setSelectedPdfSize] = useState('A4');
    const [showPrintFormat, setShowPrintFormat] = useState(false);

    // UI States
    const [isListening, setIsListening] = useState(false);
    // Modal states
    const [showQuickAdd, setShowQuickAdd] = useState(false);
    const [quickSearch, setQuickSearch] = useState('');
    const [quickQty, setQuickQty] = useState(1);
    const [isScanning, setIsScanning] = useState(false);
    const [scanProgress, setScanProgress] = useState(0);
    const [showCustomerModal, setShowCustomerModal] = useState(false);
    const [showCustList, setShowCustList] = useState(false);
    const [showCameraScanner, setShowCameraScanner] = useState(false);
    const [scannerInput, setScannerInput] = useState("");
    const scannerInputRef = useRef<HTMLInputElement>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isDuplicating, setIsDuplicating] = useState(false);
    const [editInvoiceId, setEditInvoiceId] = useState<string | null>(null);
    const [activeStep, setActiveStep] = useState(2); // Default to Items step as per design
    const [showPreviewModal, setShowPreviewModal] = useState(false);

    // New Customer State
    const [newCustName, setNewCustName] = useState('');
    const [newCustPhone, setNewCustPhone] = useState('');
    const [newCustGstin, setNewCustGstin] = useState('');
    const [newCustAddress, setNewCustAddress] = useState('');
    const [newCustEmail, setNewCustEmail] = useState('');
    const [newCustType, setNewCustType] = useState('Grahak');
    const [newCustState, setNewCustState] = useState('Rajasthan');
    const [newCustLimit, setNewCustLimit] = useState('');
    const [newCustOb, setNewCustOb] = useState('');
    const [showCreditLimit, setShowCreditLimit] = useState(false);
    const [editingModalCustId, setEditingModalCustId] = useState<string | null>(null);
    const [hisaabParties, setHisaabParties] = useState<any[]>([]);

    // Compliance State
    const [ewayBill, setEwayBill] = useState({
        no: '',
        date: '',
        mode: 'Road',
        distance: '',
        transporterName: '',
        transporterId: '',
        vehicleNo: '',
        deliveryPlace: '',
        deliveryPincode: ''
    });
    const [showEwayBill, setShowEwayBill] = useState(false);
    const [isGeneratingEWB, setIsGeneratingEWB] = useState(false);
    const [eInvoice, setEInvoice] = useState({
        qrCode: ''
    });
    const [isInterState, setIsInterState] = useState(false);

    // Reference
    const fileInputRef = useRef<HTMLInputElement>(null);

    // Safe Data (memoized to prevent extra filtering passes)
    const safeCustomers = useMemo(() => (Array.isArray(customers) ? customers : []).filter((c: any) => c?.id && c?.name), [customers]);
    const safeProducts = useMemo(() => (Array.isArray(products) ? products : []).filter((p: any) => p?.id && p?.name && p?.status !== 'INACTIVE'), [products]);

    // Mount effect for initialization
    useEffect(() => {
        setIsClient(true);
        if (fetchProducts) fetchProducts();
        if (fetchCustomers) fetchCustomers();
        if (fetchInvoices) fetchInvoices();

        const d = new Date();
        const localTodayStr = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
        setInvoiceDate(localTodayStr);
        setInvoiceNumber(`INV-${Date.now().toString().slice(-6)}-${Math.floor(100 + Math.random() * 900)}`);

        const due = new Date();
        due.setDate(due.getDate() + 30);
        const localDueStr = `${due.getFullYear()}-${String(due.getMonth() + 1).padStart(2, '0')}-${String(due.getDate()).padStart(2, '0')}`;
        setDueDate(localDueStr);

        // Add 1 empty row if none
        if (selectedItems.length === 0) addItem();
    }, []); // Run only once on mount

    // Load Business Expenses (Hisaab) party pending balances so customer pending dues stay visible in New Invoice
    useEffect(() => {
        let cancelled = false;
        const computeHisaabList = (list: any[]) =>
            (Array.isArray(list) ? list : [])
                .filter((c: any) => c && c.name)
                .map((c: any) => {
                    const txns = Array.isArray(c.txns) ? c.txns : [];
                    let bal = Number(c.balance || 0);
                    if (txns.length > 0) {
                        let debitSum = 0;
                        let creditSum = 0;
                        txns.forEach((tx: any) => {
                            const amt = Number(tx?.amt || 0);
                            if (tx?.type === 'debit') debitSum += amt;
                            else if (tx?.type === 'credit') creditSum += amt;
                        });
                        bal = debitSum - creditSum;
                    }
                    return { ...c, balance: bal };
                });

        const loadHisaab = async () => {
            try {
                const { idb } = await import('@/lib/idb');
                const key = session?.user?.id ? `hisaab_pro_data_${session.user.id}` : 'hisaab_pro_data';
                const cached = await idb.get(key);
                if (!cancelled && Array.isArray(cached) && cached.length > 0) {
                    setHisaabParties(computeHisaabList(cached));
                }
            } catch { }

            if (!session?.user?.id) return;
            try {
                const res = await fetch('/api/hisaab/sync');
                if (res.ok) {
                    const serverList = await res.json();
                    if (!cancelled && Array.isArray(serverList) && serverList.length > 0) {
                        setHisaabParties(computeHisaabList(serverList));
                    }
                }
            } catch { }
        };

        loadHisaab();
        return () => { cancelled = true; };
    }, [session?.user?.id]);

    // Settings effect
    useEffect(() => {
        if (businessProfile?.pdf_size) setSelectedPdfSize(businessProfile.pdf_size);
        if (businessProfile?.terms_and_conditions && !notes) {
            setNotes(businessProfile.terms_and_conditions);
        }
    }, [businessProfile?.pdf_size, businessProfile?.terms_and_conditions]);

    // Query param handling (edit / duplicate / quotation / AI Navigation)
    useEffect(() => {
        if (!isClient) return;
        const editId = searchParams.get('editId');
        const duplicateId = searchParams.get('duplicateId');
        const quotationId = searchParams.get('quotationId');
        const typeParam = searchParams.get('type');
        const customerNameParam = searchParams.get('customerName');
        const amountParam = searchParams.get('amount');

        if (editId && !editInvoiceId) {
            const storeInvoices = useStore.getState().invoices || [];
            const sourceInvoice = storeInvoices.find((inv: any) => inv.id === editId);
            if (sourceInvoice) {
                setEditInvoiceId(editId);
                if (sourceInvoice.invoice_number) setInvoiceNumber(sourceInvoice.invoice_number);
                if (sourceInvoice.invoice_date) setInvoiceDate(sourceInvoice.invoice_date.split('T')[0]);
                if (sourceInvoice.due_date) setDueDate(sourceInvoice.due_date.split('T')[0]);
                if (sourceInvoice.type) setDocType(sourceInvoice.type);
                if (sourceInvoice.discount_pct) setDiscountPct(sourceInvoice.discount_pct.toString());
                if (sourceInvoice.extra_charges) setExtraCharge(sourceInvoice.extra_charges.toString());
                if (sourceInvoice.shipping_charges) setShippingCharge(sourceInvoice.shipping_charges.toString());
                if (sourceInvoice.payment_mode) setPaymentMode(sourceInvoice.payment_mode);
                if (sourceInvoice.pdf_size) setSelectedPdfSize(sourceInvoice.pdf_size);
                setCustomerId(sourceInvoice.customer_id || sourceInvoice.customer?.id || '');
                setPaidAmount(sourceInvoice.paid_amount?.toString() || '');
                setNotes(sourceInvoice.notes || '');
                if (sourceInvoice.items && sourceInvoice.items.length > 0) {
                    setSelectedItems(sourceInvoice.items.map((item: any) => ({
                        ...item,
                        product_id: item.product_id || '',
                        product_name: item.product_name || 'Unnamed Item',
                        quantity: item.quantity || 1,
                        unit_price: item.unit_price || 0,
                        gst_rate: item.gst_rate ?? 18,
                        hsn_code: item.hsn_code || '',
                        unit: item.unit || 'PCS'
                    })));
                }
                toast.success(`Editing Invoice #${sourceInvoice.invoice_number}`);
            }
        }

        if (typeParam && Object.values(DOC_TYPES).includes(typeParam as any)) {
            setDocType(typeParam);
        }

        if (customerNameParam && !isDuplicating) {
            const storeCustomers = useStore.getState().customers || [];
            const foundCust = storeCustomers.find((c: any) => c.name.toLowerCase().includes(customerNameParam.toLowerCase()));
            if (foundCust) {
                setCustomerId(foundCust.id);
            } else {
                setNewCustName(customerNameParam);
            }
        }

        if (amountParam && !isDuplicating) {
            const parsedAmount = parseFloat(amountParam);
            if (!isNaN(parsedAmount)) {
                setSelectedItems([{
                    product_id: '',
                    product_name: 'Custom Item',
                    quantity: 1,
                    unit_price: parsedAmount,
                    gst_rate: 0,
                    hsn_code: '',
                    unit: 'PCS'
                }]);
            }
        }

        if (duplicateId && !isDuplicating) {
            const storeInvoices = useStore.getState().invoices || [];
            const sourceInvoice = storeInvoices.find((inv: any) => inv.id === duplicateId);
            if (sourceInvoice) {
                setIsDuplicating(true);
                setCustomerId(sourceInvoice.customer_id || sourceInvoice.customer?.id || '');
                setPaidAmount(sourceInvoice.paid_amount?.toString() || '');
                setNotes(sourceInvoice.notes || '');
                setSelectedItems((sourceInvoice.items || []).map((item: any) => ({
                    ...item,
                    product_id: item.product_id || '',
                    product_name: item.product_name || 'Unnamed Item',
                    quantity: item.quantity || 1,
                    unit_price: item.unit_price || 0,
                    gst_rate: item.gst_rate ?? 18,
                    hsn_code: item.hsn_code || '',
                    unit: item.unit || 'PCS'
                })));
                toast.success('Pre-filled from previous bill');
            }
        } else if (quotationId && !isDuplicating) {
            if (quotations.length === 0) {
                if (fetchQuotations) fetchQuotations();
            } else {
                const sourceQuotation = quotations.find((q: any) => q.id === quotationId);
                if (sourceQuotation) {
                    setIsDuplicating(true);
                    setCustomerId(sourceQuotation.customer_id || sourceQuotation.customer?.id || '');
                    setNewCustName(sourceQuotation.customer_name || sourceQuotation.customer?.name || '');
                    setNewCustPhone(sourceQuotation.phone || '');
                    setNewCustAddress(sourceQuotation.address || '');
                    setNotes(sourceQuotation.notes || sourceQuotation.terms || '');
                    setSelectedItems((sourceQuotation.items || []).map((item: any) => ({
                        ...item,
                        product_id: item.product_id || '',
                        product_name: item.product_name || item.product || 'Unnamed Item',
                        quantity: item.quantity || 1,
                        unit_price: item.unit_price || item.rate || 0,
                        gst_rate: item.gst_rate ?? 18,
                        hsn_code: item.hsn_code || '',
                        unit: item.unit || 'PCS'
                    })));
                    toast.success('Pre-filled from quotation');
                }
            }
        }

        // --- AI Draft Data Logic with Step-by-Step Live Copilot Animation ---
        if (aiDraftData && aiDraftData.type === 'INVOICE') {
            const { customerName, amount, items } = aiDraftData;

            if (customerName) {
                const storeCustomers = useStore.getState().customers || [];
                const foundCust = storeCustomers.find((c: any) => c.name.toLowerCase().includes(customerName.toLowerCase()));
                if (foundCust) {
                    setCustomerId(foundCust.id);
                    setNewCustName(foundCust.name);
                } else {
                    setCustomerId('');
                    setNewCustName(customerName);
                }
            }
            updateAiCopilotStep(0, 'done', customerName ? `Customer "${customerName}" select ho gaya!` : 'Customer select ho gaya!');

            if (items && items.length > 0) {
                const storeProducts = useStore.getState().products || [];
                const newItems = items.map((aiItem: any) => {
                    const prodName = aiItem.name || '';
                    const prod = storeProducts.find((p: any) => p.name.toLowerCase().includes(prodName.toLowerCase()));
                    if (prod) {
                        return {
                            product_id: prod.id,
                            product_name: prod.name,
                            quantity: aiItem.qty || 1,
                            unit_price: parseFloat(prod.price || prod.sale_price || prod.unit_price) || 0,
                            gst_rate: parseFloat(prod.gst_rate) || 0,
                            hsn_code: prod.hsn_code || '',
                            unit: prod.unit || 'PCS'
                        };
                    } else {
                        return {
                            product_id: '',
                            product_name: prodName || 'Custom Item',
                            quantity: aiItem.qty || 1,
                            unit_price: amount ? (amount / items.length) : 0,
                            gst_rate: 0,
                            hsn_code: '',
                            unit: 'PCS'
                        };
                    }
                });
                setSelectedItems(newItems);
            } else if (amount) {
                setSelectedItems([{
                    product_id: '',
                    product_name: 'Custom Item',
                    quantity: 1,
                    unit_price: amount,
                    gst_rate: 0,
                    hsn_code: '',
                    unit: 'PCS'
                }]);
            }
            setAiHighlight('items');
            updateAiCopilotStep(1, 'done', aiUi.copilot.invoiceStep2);

            setAiHighlight('totals');
            updateAiCopilotStep(2, 'done', aiUi.copilot.invoiceStep3);
            completeAiCopilotAction(`✅ ${aiUi.billReady}`);
            setAiDraftData(null);
            setTimeout(() => setAiHighlight(null), 2000);
        }
    }, [isClient, isDuplicating, quotations, searchParams, aiDraftData]);

    // ================= SCANNER LOGIC =================
    // Camera scanner handled lazily via BarcodeScannerModal when showCameraScanner is true

    // For USB / Keyboard Scanner
    const handleScannerInput = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            const code = scannerInput.trim();
            if (code) {
                processBarcode(code);
                setScannerInput("");
            }
        }
    };

    const processBarcode = (code: string) => {
        if (!safeProducts) return;
        const cleanCode = String(code).trim().toLowerCase();
        const prod = safeProducts.find((p: any) =>
            String(p.barcode || '').trim().toLowerCase() === cleanCode ||
            String(p.hsn_code || '').trim().toLowerCase() === cleanCode ||
            String(p.item_code || '').trim().toLowerCase() === cleanCode
        );
        if (prod) {
            const price = parseFloat(prod.price) || parseFloat(prod.sale_price) || parseFloat(prod.unit_price) || 0;
            const gst = parseFloat(prod.gst_rate) || 18;

            setSelectedItems(prev => {
                const existingIdx = prev.findIndex(it => it.product_id === prod.id);
                if (existingIdx >= 0) {
                    const next = [...prev];
                    next[existingIdx].quantity = (Number(next[existingIdx].quantity) || 0) + 1;
                    return next;
                } else {
                    const newItem = {
                        product_id: prod.id,
                        product_name: prod.name,
                        quantity: 1,
                        unit_price: price,
                        gst_rate: gst,
                        hsn_code: prod.hsn_code || '',
                        unit: prod.unit || 'PCS'
                    };
                    const next = [...prev];
                    const emptyIdx = next.findIndex(item => !item.product_id && !String(item.product_name || '').trim());
                    if (emptyIdx > -1) {
                        next[emptyIdx] = newItem;
                    } else {
                        next.push(newItem);
                    }
                    // Ensure an empty trailing row stays ready at the bottom
                    const last = next[next.length - 1];
                    if (last && (last.product_id || String(last.product_name || '').trim() !== '')) {
                        next.push({ product_id: '', product_name: '', quantity: 1, unit_price: 0, gst_rate: 18, hsn_code: '', unit: 'PCS' });
                    }
                    return next;
                }
            });
            toast.success(`Scanned: ${prod.name}`);
        } else {
            toast.error(`No product found for barcode: ${code}`);
        }
        // Refocus scanner input if it exists
        if (scannerInputRef.current) {
            scannerInputRef.current.focus();
        }
    };

    // ================= DATA FETCHING =================

    // Totals Calculation (memoized)
    const totals = useMemo(() => {
        const isInclusive = settings.taxType === 'INCLUSIVE';
        const breakdown = calculateInvoiceTotal(selectedItems, isInterState, isInclusive);
        const subtotal = breakdown.subtotal;
        const discountAmt = subtotal * (Number(discountPct) / 100);
        const grandTotal = breakdown.total_amount - discountAmt + Number(extraCharge) + Number(shippingCharge);

        return { subtotal, gst: breakdown.cgst_amount + breakdown.sgst_amount + breakdown.igst_amount, discountAmt, grandTotal, breakdown };
    }, [selectedItems, isInterState, settings.taxType, discountPct, extraCharge, shippingCharge]);

    // Handlers
    const createEmptyItem = () => ({ product_id: '', product_name: '', quantity: 1, unit_price: 0, gst_rate: 18, cess_rate: 0, hsn_code: '', unit: 'PCS' });

    const addItem = () => {
        setSelectedItems(prev => [...prev, createEmptyItem()]);
    };

    const updateItem = (index: number, field: string, value: any) => {
        setSelectedItems(prev => {
            const newItems = [...prev];
            if (!newItems[index]) return prev;
            if (field === 'product_id') {
                const product = safeProducts.find((p: any) => p.id === value);
                if (product) {
                    newItems[index] = {
                        ...newItems[index],
                        product_id: value,
                        product_name: product.name,
                        unit_price: product.price,
                        gst_rate: product.gst_rate || 18,
                        cess_rate: product.cess_rate || 0,
                        hsn_code: product.hsn_code || '',
                        unit: product.unit || 'PCS'
                    };
                }
            } else {
                newItems[index] = { ...newItems[index], [field]: value };
            }
            // Auto-add a new blank product row below when user enters a product in the last row
            const last = newItems[newItems.length - 1];
            if (index === newItems.length - 1 && last && (last.product_id || String(last.product_name || '').trim() !== '')) {
                newItems.push(createEmptyItem());
            }
            return newItems;
        });
    };

    const removeItem = (idx: number) => {
        setSelectedItems(prev => {
            const filtered = prev.filter((_, i) => i !== idx);
            return filtered.length > 0 ? filtered : [createEmptyItem()];
        });
    };

    const getHisaabPendingFor = useCallback((name?: string, phone?: string) => {
        if (!hisaabParties || hisaabParties.length === 0) return 0;
        const normPhone = (phone || '').replace(/\D/g, '').slice(-10);
        const normName = (name || '').trim().toLowerCase();
        if (!normName && normPhone.length < 10) return 0;
        const match = hisaabParties.find((h: any) => {
            const hPhone = (h?.phone || '').replace(/\D/g, '').slice(-10);
            const hName = (h?.name || '').trim().toLowerCase();
            if (normPhone.length === 10 && hPhone.length === 10 && hPhone === normPhone) return true;
            if (normName && normName !== 'cash sale' && hName === normName) return true;
            return false;
        });
        return Math.max(Number(match?.balance || 0), 0);
    }, [hisaabParties]);

    const computeDueForCustomer = useCallback((cust: any) => {
        if (!cust) return 0;
        const custPhone = (cust?.phone || '').replace(/\D/g, '').slice(-10);
        const custName = (cust?.name || '').trim().toLowerCase();

        const opening = Number(cust?.opening_balance ?? cust?.openingBalance ?? 0);
        const hisaabDue = getHisaabPendingFor(cust?.name, cust?.phone);
        let due = opening > 0 ? opening : hisaabDue;

        for (const inv of (invoices || [])) {
            if (editInvoiceId && inv.id === editInvoiceId) continue;
            const isUnpaid = (inv.status || '').toUpperCase() !== 'PAID';
            const isNotEstimate = !['QUOTATION', 'DELIVERY_CHALLAN', 'PROFORMA_INVOICE', 'E_WAY_BILL'].includes((inv.type || '').toUpperCase());
            if (!isUnpaid || !isNotEstimate) continue;

            const invCustId = inv.customer?.id || inv.customer_id;
            const iPhone = (inv.customer?.phone || '').replace(/\D/g, '').slice(-10);
            const iName = (inv.customer?.name || '').trim().toLowerCase();

            const matched =
                (invCustId && invCustId === cust.id) ||
                (custPhone && custPhone.length === 10 && iPhone && custPhone === iPhone) ||
                (custName && custName !== 'cash sale' && iName === custName);

            if (matched) {
                due += Math.max((Number(inv.total_amount) || 0) - (Number(inv.paid_amount) || 0), 0);
            }
        }
        return due;
    }, [invoices, editInvoiceId, getHisaabPendingFor]);

    const selectedCustomerBalance = useMemo(() => {
        if (!customerId) return 0;
        const cust = safeCustomers.find(c => c.id === customerId);
        return cust ? computeDueForCustomer(cust) : 0;
    }, [customerId, safeCustomers, computeDueForCustomer]);

    const getCustomerBalance = useCallback((custId: string) => {
        if (!custId) return 0;
        if (custId === customerId) return selectedCustomerBalance;
        const cust = safeCustomers.find(c => c.id === custId);
        return cust ? computeDueForCustomer(cust) : 0;
    }, [customerId, selectedCustomerBalance, safeCustomers, computeDueForCustomer]);

    const startVoiceBilling = async () => {
        if (typeof window === 'undefined') return;
        if (isListening) return;

        try {
            const { isNativeApp, getNativePlugin } = await import('@/lib/utils');
            if (isNativeApp()) {
                const SpeechRecognition = getNativePlugin('SpeechRecognition');
                if (SpeechRecognition) {
                    const hasPerm = await SpeechRecognition.checkPermissions();
                    if (hasPerm.speechRecognition !== 'granted') {
                        await SpeechRecognition.requestPermissions();
                    }

                    setIsListening(true);
                    toast.loading(`🎙️ ${aiUi.listeningToast}`, { id: 'voice-toast' });

                    try {
                        const result = await SpeechRecognition.start({
                            language: getSpeechRecognitionLang(selectedLang, true),
                            maxResults: 5,
                            prompt: aiUi.speakPrompt,
                            partialResults: false,
                            popup: false,
                        });

                        setIsListening(false);
                        toast.dismiss('voice-toast');
                        if (result.matches && result.matches.length > 0) {
                            const transcripts = result.matches.map((m: string) => m.toLowerCase().trim());
                            processVoiceTranscripts(transcripts);
                        } else {
                            toast.error(aiUi.voiceNotUnderstood);
                        }
                    } catch (e: any) {
                        setIsListening(false);
                        toast.dismiss('voice-toast');
                        toast.error('Voice error: ' + (e.message || aiUi.voiceNotUnderstood));
                    }
                    return;
                }
            }
        } catch (e) { /* console.log('Capacitor speech not available', e); */ }

        const SpeechRecognitionClass = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
        if (!SpeechRecognitionClass) {
            toast.error(aiUi.voiceUnsupported);
            return;
        }

        try {
            const rec = new SpeechRecognitionClass();
            rec.lang = getSpeechRecognitionLang(selectedLang, true);
            rec.continuous = false;
            rec.interimResults = false;
            rec.maxAlternatives = 10;

            rec.onstart = () => {
                setIsListening(true);
                toast.loading(`🎙️ ${aiUi.listeningToast}`, { id: 'voice-toast' });
            };

            rec.onresult = (e: any) => {
                toast.dismiss('voice-toast');
                const results = e.results[0];
                const transcripts: string[] = [];
                for (let i = 0; i < results.length; i++) {
                    transcripts.push(results[i].transcript.toLowerCase().trim());
                }
                processVoiceTranscripts(transcripts);
            };

            rec.onerror = (e: any) => {
                setIsListening(false);
                rec.abort();
                toast.dismiss('voice-toast');
                if (e.error === 'network') toast.error(aiUi.networkError);
                else if (e.error === 'no-speech') toast.error(aiUi.noSpeech);
                else if (e.error === 'not-allowed' || e.error === 'permission-denied') toast.error(aiUi.micDenied);
                else toast.error(`Voice error: ${e.error}`);
            };

            rec.onend = () => {
                setIsListening(false);
                toast.dismiss('voice-toast');
            };

            rec.start();
        } catch (err) {
            setIsListening(false);
            toast.error(aiUi.voiceStartFailed);
        }
    };

    const processVoiceTranscripts = async (transcripts: string[]) => {
        const storeProducts = (useStore.getState() as any).products || [];
        const liveProducts = storeProducts.filter((p: any) => p?.id && p?.name && p?.status !== 'INACTIVE');

        if (liveProducts.length === 0) return toast.error(aiUi.emptyInventory);

        const heard = transcripts[0];
        toast.loading(aiUi.understanding(heard), { id: 'voice-parsing' });

        let parsedItems: any[] = [];
        let aiReply = '';
        let usedAI = true;

        try {
            // Try the advanced Gemini API first
            const res = await fetch('/api/ai/voice-billing', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    transcript: heard,
                    language: selectedLang,
                    products: liveProducts.map((p: any) => ({ id: p.id, name: p.name }))
                })
            });

            const contentType = res.headers.get("content-type");
            if (!contentType || !contentType.includes("application/json")) {
                throw new Error('Fallback');
            }

            const data = await res.json();
            if (!res.ok) throw new Error('Fallback');

            if (typeof data?.reply === 'string' && data.reply.trim()) {
                aiReply = data.reply.trim();
            }
            if (data.items && data.items.length > 0) {
                parsedItems = data.items;
            }
        } catch (err: any) {
            // OFFLINE SMART FALLBACK: If API Key is missing or quota exceeded
            usedAI = false;
            // console.log("Using Offline Smart Fallback matching...");

            // Clean text and handle common hindi/english numbers
            const text = heard.toLowerCase()
                .replace(/ek/g, '1').replace(/do/g, '2').replace(/teen/g, '3')
                .replace(/chaar/g, '4').replace(/paanch/g, '5')
                .replace(/aur/g, 'and').replace(/, /g, ' and ');

            // Split by "and" to handle multiple items like "1 maggi and 2 soap"
            const segments = text.split(' and ');

            segments.forEach(segment => {
                let qty = 1;
                const numMatch = segment.match(/\d+/);
                if (numMatch) {
                    qty = parseInt(numMatch[0], 10);
                    segment = segment.replace(/\d+/g, '');
                }

                const cleanWord = segment.replace(/[^a-z0-9\s]/g, '').trim();
                if (!cleanWord || cleanWord.length < 2) return;

                let bestMatch: any = null;
                let maxScore = 0;

                liveProducts.forEach((p: any) => {
                    const pName = p.name.toLowerCase();
                    let score = 0;

                    if (pName === cleanWord) score = 100;
                    else if (pName.startsWith(cleanWord) || cleanWord.startsWith(pName)) score = 80;
                    else if (pName.includes(cleanWord) || cleanWord.includes(pName)) score = 60;
                    else {
                        const words = cleanWord.split(' ');
                        words.forEach(w => {
                            if (w.length > 2 && pName.includes(w)) score += 30;
                        });
                    }

                    if (score > maxScore) {
                        maxScore = score;
                        bestMatch = p;
                    }
                });

                if (bestMatch && maxScore > 20) {
                    parsedItems.push({
                        id: bestMatch.id,
                        quantity: qty
                    });
                }
            });
        }

        if (parsedItems.length > 0) {
            let addedCount = 0;
            setSelectedItems((prev) => {
                const next = [...prev];

                parsedItems.forEach((aiItem: any) => {
                    const p = liveProducts.find((p: any) => p.id === aiItem.id);
                    if (p) {
                        addedCount++;
                        const qty = Number(aiItem.quantity) || 1;
                        const price = p.price || p.sale_price || p.unit_price || 0;

                        const idx = next.findIndex(item => item.product_id === p.id);
                        if (idx > -1) {
                            next[idx].quantity = (Number(next[idx].quantity) || 0) + qty;
                        } else {
                            const emptyIdx = next.findIndex(item => !item.product_id);
                            const newItem = {
                                product_id: p.id,
                                product_name: p.name,
                                quantity: qty,
                                unit_price: price,
                                gst_rate: p.gst_rate || 18,
                                hsn_code: p.hsn_code || '',
                                unit: p.unit || 'PCS'
                            };

                            if (emptyIdx > -1 && addedCount === 1) {
                                next[emptyIdx] = newItem;
                            } else {
                                next.push(newItem);
                            }
                        }
                    }
                });

                return next;
            });

            toast.dismiss('voice-parsing');
            const confirmMsg = aiReply || aiUi.productsAdded(addedCount, usedAI);
            toast.success(`✅ ${confirmMsg}`);
            if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
                try {
                    window.speechSynthesis.cancel();
                    const utterance = new SpeechSynthesisUtterance(confirmMsg);
                    utterance.lang = getSpeechSynthesisLang(selectedLang);
                    window.speechSynthesis.speak(utterance);
                } catch { }
            }
        } else {
            toast.dismiss('voice-parsing');
            const missMsg = aiReply || aiUi.noItemMatched(heard);
            toast.error(missMsg);
        }
    };

    const handleMagicScan = () => fileInputRef.current?.click();

    const quickAddProduct = (name: string, qty: number) => {
        const prod = safeProducts.find((p: any) => p.name === name);
        if (prod) {
            const price = prod.price || prod.sale_price || prod.unit_price || 0;
            setSelectedItems(prev => {
                const idx = prev.findIndex(item => item.product_id === prod.id);
                if (idx > -1) {
                    const next = [...prev];
                    next[idx].quantity = (Number(next[idx].quantity) || 0) + qty;
                    return next;
                }
                const newItem = {
                    product_id: prod.id,
                    product_name: prod.name,
                    quantity: qty,
                    unit_price: price,
                    gst_rate: prod.gst_rate || 18,
                    hsn_code: prod.hsn_code || '',
                    unit: prod.unit || 'PCS'
                };
                const next = [...prev];
                const emptyIdx = next.findIndex(item => !item.product_id && !String(item.product_name || '').trim());
                if (emptyIdx > -1) {
                    next[emptyIdx] = newItem;
                } else {
                    next.push(newItem);
                }
                const last = next[next.length - 1];
                if (last && (last.product_id || String(last.product_name || '').trim() !== '')) {
                    next.push({ product_id: '', product_name: '', quantity: 1, unit_price: 0, gst_rate: 18, hsn_code: '', unit: 'PCS' });
                }
                return next;
            });
            toast.success(`✅ ${prod.name} added`);
            setShowQuickAdd(false);
            setQuickSearch('');
        } else {
            toast.error('Product nahi mila inventory me');
        }
    };

    const onFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;
        setIsScanning(true);
        setScanProgress(0);
        try {
            const { default: Tesseract } = await import('tesseract.js');
            const result = await Tesseract.recognize(file, 'eng', { logger: m => { if (m.status === 'recognizing text') setScanProgress(Math.floor(m.progress * 100)); } });
            // Logic to parse text and add items... (simplified for now)
            toast.success('Scan complete');
        } catch (err) {
            toast.error('Scan failed');
        } finally {
            setIsScanning(false);
        }
    };

    const handleGenerateEwayBill = async () => {
        setIsGeneratingEWB(true);
        try {
            const customer = customers.find((c: any) => c.id === customerId) || { name: quickSearch, id: '' };
            const payload = {
                items: selectedItems,
                customer,
                business_name: businessProfile?.business_name,
                business_gstin: businessProfile?.business_gstin,
                business_address: businessProfile?.address,
                business_city: businessProfile?.city,
                invoice_number: invoiceNumber,
                invoice_date: invoiceDate,
                totals: { subtotal: totals.subtotal, gst: totals.gst, total: totals.grandTotal },
                ewayBill: ewayBill
            };

            const res = await fetch('/api/eway-bill/generate', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });
            const data = await res.json();
            if (data.success && data.ewayBillNo) {
                setEwayBill({ ...ewayBill, no: data.ewayBillNo, date: data.ewayBillDate || ewayBill.date });
                toast.success('E-Way Bill generated! ✅');
            } else {
                throw new Error(data.error || data.message || 'Generation failed');
            }
        } catch (err: any) {
            toast.error(err.message || 'Error connecting to govt portal');
        } finally {
            setIsGeneratingEWB(false);
        }
    };

    const resetModalCustomerFields = () => {
        setEditingModalCustId(null);
        setNewCustName('');
        setNewCustPhone('');
        setNewCustGstin('');
        setNewCustAddress('');
        setNewCustEmail('');
        setNewCustLimit('');
        setNewCustOb('');
        setShowCreditLimit(false);
    };

    const prefillModalFromCustomer = (c: any) => {
        setEditingModalCustId(c.id || null);
        setNewCustName(c.name || '');
        setNewCustPhone((c.phone || '').replace(/\D/g, '').slice(-10));
        setNewCustGstin(c.gstin || '');
        setNewCustAddress(c.address || '');
        setNewCustEmail(c.email || '');
        if (Number(c.credit_limit || 0) > 0) {
            setNewCustLimit(String(c.credit_limit));
            setShowCreditLimit(true);
        } else {
            setNewCustLimit('');
            setShowCreditLimit(false);
        }
        const obVal = Number(c.opening_balance ?? c.openingBalance ?? 0);
        const hDue = getHisaabPendingFor(c.name, c.phone);
        const initialOb = obVal > 0 ? obVal : hDue;
        setNewCustOb(initialOb > 0 ? String(initialOb) : '');
    };

    const openCustomerModal = () => {
        if (customerId) {
            resetModalCustomerFields();
        } else if (newCustName.trim()) {
            const qLower = newCustName.trim().toLowerCase();
            const existing = safeCustomers.find((c: any) => c.name.trim().toLowerCase() === qLower);
            if (existing) {
                prefillModalFromCustomer(existing);
            } else {
                const hMatch = hisaabParties.find((h: any) => (h?.name || '').trim().toLowerCase() === qLower);
                if (hMatch) {
                    setNewCustPhone((hMatch.phone || '').replace(/\D/g, '').slice(-10));
                    const hDue = Math.max(Number(hMatch.balance || 0), 0);
                    if (hDue > 0 && !newCustOb) setNewCustOb(String(hDue));
                }
            }
        }
        setShowCustomerModal(true);
    };

    const handleAddCustomer = async () => {
        const cleanName = newCustName.trim();
        const cleanPhone = newCustPhone.replace(/\D/g, '');
        if (!cleanName || cleanName.length < 2) {
            return toast.error('Sahi Naam zaroori hai');
        }
        if (cleanPhone && cleanPhone.length !== 10) {
            return toast.error('Agar phone daala hai to sahi 10-digit number dalo');
        }
        try {
            // Check if user selected/typed an already-saved customer to avoid creating a 0-balance duplicate
            const existingCust = editingModalCustId
                ? safeCustomers.find((c: any) => c.id === editingModalCustId)
                : safeCustomers.find((c: any) =>
                    (cleanPhone.length === 10 && (c.phone || '').replace(/\D/g, '').slice(-10) === cleanPhone) ||
                    c.name.trim().toLowerCase() === cleanName.toLowerCase()
                );

            if (existingCust) {
                const parsedOb = newCustOb !== '' ? Number(newCustOb) : Number(existingCust.opening_balance ?? 0);
                const parsedLimit = newCustLimit !== '' ? Number(newCustLimit) : Number(existingCust.credit_limit || 0);
                const needsUpdate =
                    parsedOb !== Number(existingCust.opening_balance ?? 0) ||
                    parsedLimit !== Number(existingCust.credit_limit || 0) ||
                    (cleanPhone && cleanPhone !== (existingCust.phone || '')) ||
                    (newCustGstin && newCustGstin !== (existingCust.gstin || '')) ||
                    (newCustAddress && newCustAddress !== (existingCust.address || '')) ||
                    (newCustEmail && newCustEmail !== (existingCust.email || ''));

                if (needsUpdate) {
                    const updateCustomerFn = (useStore.getState() as any).updateCustomer;
                    if (updateCustomerFn) {
                        await updateCustomerFn(existingCust.id, {
                            name: cleanName,
                            phone: cleanPhone || existingCust.phone || '',
                            gstin: newCustGstin || existingCust.gstin || '',
                            address: newCustAddress || existingCust.address || '',
                            email: newCustEmail || existingCust.email || '',
                            type: newCustType || existingCust.type,
                            state: newCustState || existingCust.state,
                            credit_limit: parsedLimit,
                            opening_balance: parsedOb
                        });
                    }
                }
                setCustomerId(existingCust.id);
                setNewCustName(cleanName || existingCust.name);
                setShowCustomerModal(false);
                resetModalCustomerFields();
                const dueNow = Math.max(parsedOb, getCustomerBalance(existingCust.id));
                toast.success(`✓ ${existingCust.name} select ho gaya${dueNow > 0 ? ` (Pending: ₹${dueNow.toLocaleString('en-IN')})` : ''}`);
                return;
            }

            const hFallback = newCustOb !== '' ? Number(newCustOb) : getHisaabPendingFor(cleanName, cleanPhone);
            const newCust = {
                id: generateId(),
                name: cleanName,
                phone: cleanPhone,
                gstin: newCustGstin,
                address: newCustAddress,
                email: newCustEmail,
                type: newCustType,
                state: newCustState,
                credit_limit: newCustLimit ? Number(newCustLimit) : 0,
                opening_balance: hFallback || 0,
                created_at: new Date().toISOString()
            };
            const result = await addCustomer(newCust);
            if (result) {
                setCustomerId(result.id || newCust.id);
                setShowCustomerModal(false);
                resetModalCustomerFields();
                toast.success(`✓ ${cleanName} save ho gaya!`);
            }
        } catch (e) {
            toast.error('Galti hui add karne me');
        }
    };

    const handlePreview = async () => {
        if (!customerId && !newCustName) return toast.error('Please select or add a customer to preview');
        if (selectedItems.length === 0 || !selectedItems[0].product_name) return toast.error('Add at least one item');
        setShowPreviewModal(true);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (isSubmitting) return;
        if (!session?.user) return setShowLoginPrompt(true);
        if (!customerId && !newCustName) return toast.error('Please select a customer');
        const validItems = selectedItems.filter(it => it.product_name && String(it.product_name).trim() !== '');
        if (validItems.length === 0) return toast.error('Add at least one item');

        setIsSubmitting(true);
        try {
            const isInclusive = settings.taxType === 'INCLUSIVE';
            let resolvedCustomer = safeCustomers.find(c => c.id === customerId);
            let resolvedCustomerId = customerId;

            // If user typed a customer name directly without clicking + Add Customer, link/save customer so pending dues persist
            const typedName = newCustName.trim();
            if (!resolvedCustomerId && typedName && typedName.toLowerCase() !== 'cash sale') {
                const matchedExisting = safeCustomers.find((c: any) => c.name.trim().toLowerCase() === typedName.toLowerCase());
                if (matchedExisting) {
                    resolvedCustomer = matchedExisting;
                    resolvedCustomerId = matchedExisting.id;
                    setCustomerId(matchedExisting.id);
                } else {
                    const obAmt = newCustOb ? Number(newCustOb) : getHisaabPendingFor(typedName, newCustPhone);
                    const created = await addCustomer({
                        id: generateId(),
                        name: typedName,
                        phone: newCustPhone.replace(/\D/g, ''),
                        gstin: newCustGstin,
                        address: newCustAddress,
                        email: newCustEmail,
                        type: newCustType,
                        state: newCustState,
                        credit_limit: newCustLimit ? Number(newCustLimit) : 0,
                        opening_balance: obAmt || 0,
                        created_at: new Date().toISOString()
                    });
                    if (created?.id) {
                        resolvedCustomer = created;
                        resolvedCustomerId = created.id;
                        setCustomerId(created.id);
                    }
                }
            }

            const customer = resolvedCustomer;
            const breakdown = calculateInvoiceTotal(validItems, isInterState, isInclusive);

            if (customer && customer.credit_limit > 0) {
                const pastDue = computeDueForCustomer(customer);
                const newDue = Math.max(totals.grandTotal - (parseFloat(paidAmount) || 0), 0);
                const projectedBalance = pastDue + newDue;

                if (projectedBalance > customer.credit_limit) {
                    if (!window.confirm(`⚠️ ALERT: ${customer.name} ki credit limit (₹${customer.credit_limit}) cross ho rahi hai!nnUnka total udhaar (Pichla baki + abhi ka) ₹${projectedBalance} ho jayega.nnKya aap phir bhi ye invoice save karna chahte hain?`)) {
                        setIsSubmitting(false);
                        return;
                    }
                }
            }

            const invoice = {
                id: generateId(),
                invoice_number: invoiceNumber,
                customer: {
                    id: resolvedCustomerId || 'CASH',
                    name: customer?.name || newCustName || 'Cash Sale',
                    gstin: customer?.gstin || '',
                    phone: customer?.phone || '',
                    address: customer?.address || ''
                },
                invoice_date: invoiceDate,
                due_date: dueDate,
                pdf_size: selectedPdfSize,
                items: validItems,
                subtotal: Number(totals.subtotal) || 0,
                cgst_amount: Number(breakdown.cgst_amount) || 0,
                sgst_amount: Number(breakdown.sgst_amount) || 0,
                igst_amount: Number(breakdown.igst_amount) || 0,
                total_amount: Number(totals.grandTotal) || 0,
                paid_amount: Number(paidAmount) || 0,
                status: Number(paidAmount) >= Number(totals.grandTotal) ? 'PAID' : (Number(paidAmount) > 0 ? 'PARTIAL' : 'UNPAID'),
                notes,
                type: docType,
                payment_mode: paymentMode,
                discount_pct: Number(discountPct) || 0,
                extra_charges: Number(extraCharge) || 0,
                shipping_charges: Number(shippingCharge) || 0,
                eway_bill_no: ewayBill.no || null,
                eway_bill_date: ewayBill.date || null,
                transport_mode: ewayBill.mode || null,
                distance: ewayBill.distance ? Number(ewayBill.distance) : null,
                transporter_name: ewayBill.transporterName || null,
                transporter_id: ewayBill.transporterId || null,
                vehicle_no: ewayBill.vehicleNo || null
            };

            if (editInvoiceId) {
                const updatePayload = {
                    ...invoice,
                    id: editInvoiceId,
                    customer: {
                        id: resolvedCustomerId || 'CASH',
                        name: customer?.name || newCustName || 'Cash Sale',
                        gstin: customer?.gstin || '',
                        phone: customer?.phone || '',
                        address: customer?.address || ''
                    }
                };
                const updateInvoiceFn = (useStore.getState() as any).updateInvoice;
                const result = await updateInvoiceFn(editInvoiceId, updatePayload);
                if (result?.success) {
                    router.push('/dashboard/invoices');
                }
                setIsSubmitting(false);
                return;
            }

            const result = await addInvoice(invoice);
            if (result?.success || result?.id) {
                toast.success('Invoice Saved!');

                // Handle WhatsApp Auto-share PDF Background
                if (options.whatsappShare) {
                    if (!customer?.phone) {
                        toast.error('WhatsApp auto-share cancel hua: Customer ka phone number nahi hai.', { icon: '⚠️' });
                    } else {
                        toast.loading('Sharing PDF on WhatsApp...');
                        try {
                            const updatedProfileForPdf = { ...businessProfile, pdf_size: selectedPdfSize };
                            const { generateInvoicePDF } = await import('@/lib/pdf-generator');

                            // Calculate previous balance for PDF
                            const prevBal = customer ? computeDueForCustomer(customer) : 0;
                            const invForPdf = { ...invoice, previous_balance: prevBal };

                            const doc = await generateInvoicePDF(invForPdf, updatedProfileForPdf, false);
                            if (doc) {
                                const pdfBlob = doc.output('blob');

                                const formData = new FormData();
                                formData.append('file', pdfBlob, `Invoice-${invoiceNumber}.pdf`);
                                formData.append('phone', customer.phone);
                                const bal = Math.max(totals.grandTotal - Number(paidAmount || 0), 0);
                                const currentBal = prevBal + bal;
                                let paidText = Number(paidAmount || 0) > 0 ? `\nReceived: ${Number(paidAmount || 0).toFixed(2)}` : '';
                                let prevBalText = prevBal > 0 ? `\nPrevious Balance: ${prevBal.toFixed(2)}\nCurrent Balance: ${currentBal.toFixed(2)}` : `\nBalance: ${bal.toFixed(2)}`;
                                const invoiceLink = `${window.location.origin}/i/${result?.id || 'new'}`;
                                let msgText = `${docType === 'QUOTATION' ? 'Quotation' : 'Sale Invoice'} :\nInvoice Amount: ${totals.grandTotal.toFixed(2)}${paidText}${prevBalText}\n\n🧾 *Invoice PDF Dekhne ke liye yaha click karein:*\n${invoiceLink}\n\nThanks for doing business with us.\nRegards,\n${businessProfile?.name || 'Business'}`;
                                formData.append('message', msgText);

                                const sendRes = await fetch('/api/whatsapp/send-media', {
                                    method: 'POST',
                                    body: formData
                                });

                                if (sendRes.ok) {
                                    toast.dismiss();
                                    toast.success('PDF sent on WhatsApp! ✅');
                                } else {
                                    const errorText = await sendRes.text();
                                    console.error('API Error:', sendRes.status, errorText);
                                    throw new Error(`Failed to send: ${errorText}`);
                                }
                            } else {
                                throw new Error('PDF Generation Failed');
                            }
                        } catch (err: any) {
                            toast.dismiss();
                            console.error('Bot share failed:', err);
                            toast.error(`WhatsApp Bot fail: ${err.message || 'Make sure whatsapp-service.js is running and phone is correct.'}`);
                        }
                    }
                }

                // Save selected PDF size to business profile if it changed
                if (selectedPdfSize !== (businessProfile?.pdf_size || 'A4')) {
                    if (saveBusinessProfile) {
                        saveBusinessProfile({ ...businessProfile, pdf_size: selectedPdfSize });
                    }
                }

                if (result && result.id) {
                    router.push('/dashboard/invoices?new=' + result.id);
                } else {
                    router.push('/dashboard/invoices');
                }
            } else {
                const errMsg = result?.error || 'Kuch galat ho gaya. Dobara try karein.';
                toast.error(`❌ Save Nahi Hua: ${errMsg}`);
            }
        } catch (err: any) {
            toast.error(`❌ Error: ${err?.message || 'Kuch galat ho gaya. Internet check karein aur dobara try karein.'}`);
        } finally {
            setIsSubmitting(false);
        }
    };

    if (!isClient) {
        return (
            <div className="w-full min-h-screen bg-[#F7F8FC] p-4 md:p-6 animate-pulse flex flex-col gap-4">
                <div className="h-24 bg-white rounded-2xl border border-slate-200"></div>
                <div className="h-44 bg-white rounded-2xl border border-slate-200"></div>
                <div className="h-56 bg-white rounded-2xl border border-slate-200"></div>
            </div>
        );
    }

    const selectedCustomer = safeCustomers.find(c => c.id === customerId);

    return (
        <div className="new-invoice-page text-slate-900">
            <style dangerouslySetInnerHTML={{
                __html: `
                :root {
                  --navy-deep:#0F1229;
                  --navy-mid:#171B3D;
                  --purple-1:#6C4CE0;
                  --purple-2:#8B5CF6;
                  --green:#14B981;
                  --green-dark:#0FA070;
                  --red:#EF4444;
                  --teal:#0EA5C4;
                  --amber:#F59E0B;
                  --bg-page:#F7F8FC;
                  --ink:#1A1D3A;
                  --muted:#8890B5;
                  --line:#E6E8F5;
                  --card:#FFFFFF;
                  --radius-lg:20px;
                  --radius-md:14px;
                  --radius-sm:10px;
                  --gap-page: clamp(12px, 4vw, 40px);
                  --safe-b: env(safe-area-inset-bottom, 0px);
                  --safe-t: env(safe-area-inset-top, 0px);
                  --bg:#F7F8FC; --white:#fff; --border:#E6E8F5; --faint:#F7F8FD;
                  --indigo:#6C4CE0; --indigo2:#5636C4; --iglow:rgba(108,76,224,.15);
                  --violet:#8B5CF6; --sh:0 1px 2px rgba(20,20,50,.04),0 8px 24px rgba(20,20,50,.05);
                }
                *{box-sizing:border-box;}
                .new-invoice-page { font-family:'Inter', sans-serif; background:var(--bg-page); color:var(--ink); min-height:100vh; overflow-x:hidden; width:100%; }
                .new-invoice-page * { box-sizing:border-box; }
                .new-invoice-page input, .new-invoice-page select, .new-invoice-page button { font-family: inherit; }

                /* Page header */
                .page-hdr { background: #ffffff; border-bottom: 1.5px solid #e2e8f0; padding: 24px var(--gap-page); margin-bottom: 0; box-shadow: 0 1px 3px rgba(0,0,0,0.04); }
                .ph-title { color: #0f172a !important; font-family: 'Baloo 2', sans-serif; font-size: clamp(22px, 4vw, 30px); font-weight: 700; margin: 0 0 4px; }
                .ph-sub { color: #64748b; font-size: 13px; margin: 0 0 20px; }

                /* Stepper */
                .stepper { display:flex; align-items:center; justify-content:center; gap:0; margin-top:20px; overflow-x:auto; padding-bottom:4px; -ms-overflow-style:none; scrollbar-width:none; }
                .stepper::-webkit-scrollbar { display:none; }
                @media (max-width: 600px) { .stepper { justify-content:flex-start; margin-left:-12px; margin-right:-12px; padding-left:12px; padding-right:12px; } }
                .step-item { display:flex; align-items:center; gap:8px; opacity:0.6; transition:0.3s; flex-shrink:0; }
                .step-item.active { opacity:1; }
                .step-item.done { opacity:1; }
                .s-dot { width:30px; height:30px; background:#f1f5f9; border:2px solid #cbd5e1; border-radius:50%; display:flex; align-items:center; justify-content:center; font-size:12px; font-weight:800; color:#475569; flex-shrink:0; }
                .step-item.active .s-dot { background:#0f172a; border-color:#0f172a; color:#fff; }
                .step-item.done .s-dot { background:#0f172a; border-color:#0f172a; color:#fff; }
                .s-lbl { font-size:11px; font-weight:700; text-transform:uppercase; letter-spacing:0.5px; color:#475569; white-space:nowrap; }
                .s-line { flex:1; height:2px; background:#e2e8f0; max-width:50px; min-width:30px; margin:0 6px; flex-shrink:0; }

                /* Main layout */
                .form-outer { max-width:1400px; margin:0 auto; padding:24px 32px 110px; display:grid; grid-template-columns:minmax(0, 1fr) 380px; gap:24px; align-items:start; }
                .left-col { display:flex; flex-direction:column; gap:16px; min-width:0; }
                .right-col { position:sticky; top:16px; display:flex; flex-direction:column; gap:16px; min-width:0; }

                /* Customer & details: PC pe 4 columns */
                .details-grid { display:grid; grid-template-columns:repeat(4, 1fr); gap:16px; align-items:end; margin-bottom:20px; }

                /* Document type: ek row me barabar */
                .doc-tabs { display:grid; grid-template-columns:repeat(6, 1fr); gap:12px; }
                /* Cards */
                .card { background:var(--card); border-radius:var(--radius-lg); padding:clamp(16px,3vw,24px); box-shadow:0 1px 2px rgba(20,20,50,.04),0 8px 24px rgba(20,20,50,.05); border:none; margin-bottom:16px; }
                .c-title { display:flex; align-items:center; gap:12px; margin-bottom:18px; font-size:13px; font-weight:800; text-transform:uppercase; letter-spacing:1px; color:#3A3F63; }
                .c-icon { width:40px; height:40px; border-radius:12px; display:flex; align-items:center; justify-content:center; font-size:18px; flex-shrink:0; }

                .dtab { border:2px solid var(--line); border-radius:var(--radius-md); background:#FBFBFE; padding:16px 8px; display:flex; flex-direction:column; align-items:center; gap:8px; text-align:center; cursor:pointer; transition:0.15s ease; }
                .dtab:hover { transform:translateY(-2px); border-color:var(--purple-2); }
                .dt-icon { font-size:24px; }
                .dt-label { font-size:12px; font-weight:700; color:#4A4F72; letter-spacing:0.01em; }
                .dtab.active { border-color:var(--purple-2); background:#F4F1FE; }
                .dtab.active .dt-label { color:var(--purple-1); }

                /* Form fields */
                .field { margin-bottom:14px; }
                .field:last-child { margin-bottom:0; }
                .fl { display:block; font-size:12px; font-weight:700; color:var(--muted); letter-spacing:.06em; margin-bottom:7px; }
                .fi { width:100%; padding:13px 15px; border:1.5px solid var(--line); border-radius:var(--radius-sm); background:#FCFCFF; font-size:14px; color:var(--ink); outline:none; transition:0.15s; -webkit-text-fill-color:var(--ink); background-color:#FCFCFF !important; }
                .fi:focus { border-color:var(--purple-2); background:#fff; }
                .fi::placeholder { color:#AEB4D6; -webkit-text-fill-color:#AEB4D6; }
                .fs { width:100%; padding:13px 15px; border:1.5px solid var(--line); border-radius:var(--radius-sm); background:#FCFCFF; font-size:14px; color:var(--ink); outline:none; cursor:pointer; appearance:none; background-image:url("data:image/svg+xml,%3Csvg width='12' height='7' viewBox='0 0 12 7' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%238890B5' stroke-width='1.5' fill='none' stroke-linecap='round'/%3E%3C/svg%3E"); background-repeat:no-repeat; background-position:right 12px center; padding-right:32px; }
                .fs:focus { border-color:var(--purple-2); }

                /* Invoice number pill */
                .inv-pill { display:flex; align-items:center; justify-content:space-between; border:1.5px solid var(--line); border-radius:var(--radius-sm); background:#FCFCFF; padding:13px 15px; cursor:default; }
                .ip-num { font-weight:700; color:var(--purple-1); font-size:15px; letter-spacing:.02em; }

                /* Buttons */
                .new-btn { background:var(--green); color:#fff; border:none; border-radius:var(--radius-sm); width:46px; height:46px; display:flex; align-items:center; justify-content:center; font-size:20px; flex-shrink:0; transition:0.15s; cursor:pointer; }
                .new-btn:hover { background:var(--green-dark); }

                /* Two col date row */
                .cd-row { display:grid; grid-template-columns:1fr 1fr; gap:12px; }
                .c-details { display:grid; grid-template-columns:1fr; gap:14px; margin-top:14px; }

                /* Toggle / switch */
                .opt-row { display:flex; align-items:center; justify-content:space-between; gap:16px; border:1.5px solid var(--line); border-radius:var(--radius-md); padding:15px 16px; background:#FBFBFE; margin-bottom:10px; }
                .opt-row:last-child { margin-bottom:0; }
                .opt-info { display:flex; flex-direction:column; }
                .opt-lbl { font-size:14px; font-weight:700; color:var(--ink); }
                .opt-sub { font-size:12px; color:var(--muted); margin-top:2px; }
                .oswitch { position:relative; display:inline-block; width:46px; height:26px; flex-shrink:0; }
                .oswitch input { opacity:0; width:0; height:0; }
                .oslider { position:absolute; inset:0; background:#D7DAEC; border-radius:20px; transition:.2s; cursor:pointer; }
                .oslider::before { content:""; position:absolute; width:20px; height:20px; left:3px; top:3px; background:#fff; transition:.2s; border-radius:50%; box-shadow:0 1px 3px rgba(0,0,0,.2); }
                input:checked + .oslider { background:linear-gradient(115deg, var(--purple-1), var(--purple-2)); }
                input:checked + .oslider::before { transform:translateX(20px); }

                /* Customer preview */
                .cprev { display:flex; align-items:center; gap:12px; padding:14px 16px; background:#F4F1FE; border-radius:var(--radius-md); margin-top:10px; }
                .c-av { width:40px; height:40px; border-radius:10px; background:linear-gradient(135deg,var(--purple-1),var(--purple-2)); color:#fff; display:flex; align-items:center; justify-content:center; font-size:16px; font-weight:800; flex-shrink:0; }
                .c-name { font-size:15px; font-weight:700; color:var(--ink); }
                .c-detail { font-size:12px; color:var(--muted); }
                .c-bal { margin-left:auto; color:var(--red); font-weight:800; font-size:12px; background:#fee2e2; padding:6px 12px; border-radius:8px; }

                /* Items */
                .item-card { border:1.5px solid var(--line); border-radius:var(--radius-lg); overflow:visible; position:relative; transition:all 0.2s; background:#fff; }
                .item-card:focus-within { border-color:var(--purple-2); box-shadow:0 4px 15px rgba(108,76,224,0.1); z-index:10; }
                .ic-header { display:flex; align-items:center; gap:12px; padding:14px 16px; background:#FBFBFE; border-bottom:1px solid var(--line); cursor:pointer; border-radius:var(--radius-lg) var(--radius-lg) 0 0; }
                .ic-title { display:flex; align-items:center; gap:10px; }
                .ic-idx { width:30px; height:30px; border-radius:9px; background:linear-gradient(135deg, var(--purple-1), var(--purple-2)); color:#fff; display:flex; align-items:center; justify-content:center; font-size:13px; font-weight:800; }
                .ic-name { font-size:15px; font-weight:700; color:var(--ink); }
                .ic-body { padding:16px; display:flex; flex-direction:column; gap:14px; }
                .ic-row { display:grid; grid-template-columns:1fr 1fr; gap:12px; }
                .fg { display:flex; flex-direction:column; gap:5px; margin-bottom:14px; }
                .field-label { font-size:10px; font-weight:700; color:var(--muted); text-transform:uppercase; letter-spacing:.5px; display:flex; align-items:center; gap:4px; }
                .field-input { background:#FCFCFF; border:1.5px solid var(--line); border-radius:var(--radius-sm); padding:10px 12px; font-size:14px; font-weight:600; color:var(--ink); width:100%; outline:none; transition:all .15s; -webkit-text-fill-color:var(--ink); }
                .field-input:focus { border-color:var(--purple-2); background:#fff; box-shadow:0 0 0 3px rgba(108,76,224,.07); }
                .field-select { background:#FCFCFF; border:1.5px solid var(--line); border-radius:var(--radius-sm); padding:10px 12px; font-size:14px; font-weight:600; color:var(--ink); width:100%; outline:none; cursor:pointer; appearance:none; background-image:url("data:image/svg+xml,%3Csvg width='12' height='7' viewBox='0 0 12 7' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%238890B5' stroke-width='1.5' fill='none' stroke-linecap='round'/%3E%3C/svg%3E"); background-repeat:no-repeat; background-position:right 12px center; padding-right:32px; transition:all .15s; }
                .field-select:focus { border-color:var(--purple-2); background:#fff; }

                /* Amount strip */
                .amount-strip { display:flex; align-items:center; justify-content:space-between; background:#F4F1FE; border:1px solid rgba(108,76,224,.15); border-radius:var(--radius-sm); padding:12px 14px; margin-top:10px; cursor:pointer; }
                .amount-label { font-size:11px; font-weight:700; color:var(--purple-1); text-transform:uppercase; letter-spacing:.5px; }
                .amount-val { font-family:'Baloo 2',sans-serif; font-size:20px; font-weight:700; color:var(--ink); letter-spacing:-.5px; }
                .gst-note { font-size:10px; color:var(--muted); font-weight:600; margin-top:1px; }

                /* Payment mode */
                .pay-grid { display:flex; gap:10px; flex-wrap:wrap; }
                .p-mode { flex:1; min-width:70px; text-align:center; padding:12px 8px; border-radius:var(--radius-md); border:2px solid var(--line); font-weight:700; font-size:13px; color:#4A4F72; background:#FBFBFE; cursor:pointer; transition:0.15s; }
                .p-mode.active { border-color:var(--teal); background:#E4F8FB; color:#0A7B94; }

                /* Bottom bar */
                .bottom-bar { position:fixed; left:0; right:0; bottom:0; background:#fff; border-top:1px solid var(--line); padding:12px var(--gap-page) calc(12px + var(--safe-b)); display:flex; align-items:center; justify-content:space-between; gap:16px; box-shadow:0 -6px 20px rgba(20,20,50,.06); z-index:100; }
                .gt-label { font-size:11px; font-weight:700; color:var(--muted); letter-spacing:.06em; }
                .gt-amt { font-family:'Baloo 2',sans-serif; font-size:22px; font-weight:700; color:var(--ink); }
                .bb-save { background: #0f172a; color:#fff; border:none; border-radius:14px; padding:14px 24px; font-size:15px; font-weight:700; display:flex; align-items:center; gap:10px; box-shadow:0 4px 14px rgba(15,23,42,.25); white-space:nowrap; cursor:pointer; }
                .bb-save:hover { filter:brightness(1.15); }

                /* Summary dark card */
                .summary-dark { background:#ffffff; border:1.5px solid #e2e8f0; border-radius:var(--radius-lg); padding:clamp(18px,3vw,26px); color:#0f172a; margin-bottom:16px; box-shadow:0 1px 3px rgba(0,0,0,0.05); }
                .sum-row { display:flex; justify-content:space-between; font-size:14px; color:#64748b; padding:8px 0; border-bottom:1px solid #e2e8f0; }
                .sum-row:last-of-type { border-bottom:none; }
                .sum-row .val { font-weight:600; color:#0f172a; }
                .sum-total { margin-top:12px; }
                .sum-total-lbl { font-size:11px; font-weight:700; letter-spacing:.08em; color:#64748b; margin-bottom:6px; }
                .sum-total-amt { font-family:'Baloo 2',sans-serif; font-size:clamp(26px,4vw,32px); font-weight:700; color:#0f172a; }
                /* Legacy aliases for totals-box used in existing JSX */
                .totals-box { background:#ffffff; border:1.5px solid #e2e8f0; border-radius:var(--radius-lg); padding:clamp(18px,3vw,26px); color:#0f172a; margin-bottom:16px; box-shadow:0 1px 3px rgba(0,0,0,0.05); }
                .t-val { font-size:14px; font-weight:600; color:#0f172a; }
                .grand-total { font-family:'Baloo 2',sans-serif; font-size:clamp(26px,4vw,32px); font-weight:700; color:#0f172a; display:block; margin-top:6px; }

                /* Misc legacy */
                .fbadge { display:flex; align-items:center; gap:8px; padding:10px 18px; border-radius:12px; font-size:13px; font-weight:700; cursor:pointer; border:none; transition:all 0.2s; }
                .fb-voice { background:linear-gradient(135deg,#7c3aed,#5b5ef4); color:#fff; }
                .fb-scan { background:linear-gradient(135deg,#f97316,#f59e0b); color:#fff; }
                .fb-ai { background:linear-gradient(135deg,#06b6d4,#0ea5e9); color:#fff; }
                .fbadge:hover { transform:translateY(-2px); filter:brightness(1.1); }
                .voice-note { line-height:1.4; }
                .i-num { width:30px; height:30px; background:var(--purple-1); color:white; border-radius:50%; display:flex; align-items:center; justify-content:center; font-size:12px; font-weight:800; position:absolute; left:-10px; top:-10px; box-shadow:0 4px 10px rgba(108,76,224,0.3); }
                .premium-add-btn { flex:1; position:relative; overflow:hidden; display:flex; align-items:center; justify-content:center; gap:10px; padding:18px 12px; border-radius:18px; font-family:'Inter',sans-serif; font-size:14px; font-weight:800; cursor:pointer; transition:all 0.3s cubic-bezier(0.4,0,0.2,1); border:none; z-index:1; }
                .premium-add-btn:hover { transform:translateY(-4px); }
                .premium-add-btn svg { width:18px; height:18px; }
                .btn-manual { background:linear-gradient(135deg,#f8fafc,#f1f5f9); color:#3b82f6; border:2px dashed #cbd5e1; }
                .btn-manual:hover { border-style:solid; border-color:#3b82f6; color:#2563eb; background:#eff6ff; }
                .btn-inventory { background:linear-gradient(135deg,#fffbeb,#fef3c7); color:#d97706; border:2px solid #fde68a; }
                .btn-inventory:hover { border-color:#f59e0b; color:#b45309; }
                .btn-voice { background:linear-gradient(135deg,#4f46e5,#7c3aed); color:#fff; border:none; box-shadow:0 8px 25px rgba(79,70,229,0.35); width:100%; padding:20px; font-size:15px; }
                .btn-voice:hover { box-shadow:0 12px 35px rgba(79,70,229,0.45); }
                .voice-pulse { animation:voicePulse 1.5s infinite; background:linear-gradient(135deg,#dc2626,#ef4444); color:#fff; border:none; width:100%; padding:20px; font-size:15px; }
                @keyframes voicePulse { 0%{transform:scale(0.98);box-shadow:0 0 0 0 rgba(239,68,68,0.7);}70%{transform:scale(1);box-shadow:0 0 0 15px rgba(239,68,68,0);}100%{transform:scale(0.98);box-shadow:0 0 0 0 rgba(239,68,68,0);} }

                /* Responsive */
                @media (max-width: 1100px) {
                  .form-outer { grid-template-columns:1fr; padding:16px 16px 110px; }
                  .right-col { position:static; }
                  .details-grid { grid-template-columns:repeat(2, 1fr); }
                  .doc-tabs { grid-template-columns:repeat(3,1fr); gap:10px; overflow:hidden; }
                  .dtab { padding:12px 6px; min-width:0; }
                  .dt-icon { font-size:20px; }
                  .dt-label { font-size:10px; }
                  .cd-row { gap:10px; }
                  .ic-row { grid-template-columns:1fr 1fr; gap:10px; }
                  .card { padding:14px; border-radius:16px; }
                  .bottom-bar { padding:10px 12px calc(14px + var(--safe-b)); left:0; }
                  .bb-save { padding:12px 18px; font-size:13px; }
                  .page-hdr { padding:16px 12px; }
                  .ph-title { font-size:20px; }
                  .fbadge { padding:6px 10px; font-size:10px; flex:1; justify-content:center; }
                  .fi { padding:10px 12px; font-size:13px; }
                  .pay-grid { gap:8px; }
                  .p-mode { min-width:60px; font-size:11.5px; }
                  .new-invoice-page, .form-outer, .card, .doc-tabs, .dtab,
                  .c-details, .cd-row, .fi, .fs, .inv-pill, .bottom-bar { max-width:100%; }
                  .cust-search-row { display:flex; gap:8px; align-items:center; width:100%; }
                  .cust-search-row .fi { flex:1; min-width:0; }
                }
                @media (min-width:1101px) {
                  .bottom-bar { display:flex; left: 288px; right: 0; bottom: 0; padding: 14px 32px; justify-content: space-between; z-index: 90; }
                  .desktop-save-btn { display:flex !important; }
                }
                .desktop-save-btn { display:none; }
                @media (max-width:540px) {
                  .details-grid { grid-template-columns:1fr; }
                  .doc-tabs { gap:6px; }
                  .cd-row { grid-template-columns:1fr; }
                  .ic-row { grid-template-columns:1fr 1fr; }
                  .pay-grid { gap:8px; }
                  .p-mode { min-width:60px; font-size:11.5px; }
                  .inv-pill { padding:10px; }
                  .ip-num { font-size:11px; }
                }

                /* --- Quick Add Party Modal Styles --- */
                .qap-backdrop { position:fixed; inset:0; z-index:99999; background:rgba(13,15,28,.45); backdrop-filter:blur(6px); display:flex; align-items:flex-end; justify-content:center; }
                .qap-sheet { position:relative; z-index:100000; width:100%; max-width:480px; background:#fff; border-radius:28px 28px 0 0; box-shadow:0 20px 60px rgba(13,15,28,.18); overflow:hidden; animation:qapUp .35s cubic-bezier(.22,1,.36,1) both; max-height: 90vh; display: flex; flex-direction: column; }
                @media (min-width: 768px) {
                  .qap-backdrop { align-items: center; padding: 24px 24px 24px 280px; }
                  .qap-sheet { border-radius: 24px; max-width: 560px; max-height: 85vh; }
                }
                @keyframes qapUp { from { transform:translateY(100%); opacity:0; } to { transform:translateY(0); opacity:1; } }
                .qap-header { position:relative; padding:24px 20px 20px; background:linear-gradient(135deg,#312e81 0%,#4f46e5 50%,#6d28d9 100%); overflow:hidden; flex-shrink: 0; }
                .qap-header::before { content:''; position:absolute; top:-60px; right:-40px; width:180px; height:180px; border-radius:50%; background:rgba(255,255,255,0.07); }
                .qap-header::after { content:''; position:absolute; bottom:-40px; left:-20px; width:120px; height:120px; border-radius:50%; background:rgba(255,255,255,0.05); }
                .qap-handle { width:36px; height:4px; border-radius:2px; background:rgba(255,255,255,0.3); margin:0 auto 18px; }
                .qap-title-row { display:flex; align-items:flex-start; justify-content:space-between; position:relative; z-index:1; }
                .qap-icon-wrap { width:44px; height:44px; border-radius:13px; background:rgba(255,255,255,0.15); border:1px solid rgba(255,255,255,0.2); display:flex; align-items:center; justify-content:center; flex-shrink:0; }
                .qap-icon-wrap svg { width:22px; height:22px; color:#fff; }
                .qap-titles { flex:1; margin-left:12px; }
                .qap-title { font-size:21px; font-weight:900; color:#fff; letter-spacing:-.4px; line-height:1.1; }
                .qap-sub { font-size:12px; color:rgba(255,255,255,.55); margin-top:4px; font-weight:600; }
                .qap-close { width:32px; height:32px; border-radius:50%; background:rgba(255,255,255,0.12); border:1px solid rgba(255,255,255,0.15); display:flex; align-items:center; justify-content:center; cursor:pointer; transition:all .15s; flex-shrink:0; margin-top:2px; }
                .qap-close:hover { background:rgba(255,255,255,0.22); }
                .qap-close svg { width:14px; height:14px; color:rgba(255,255,255,.8); }
                .qap-steps { display:flex; align-items:center; gap:6px; margin-top:16px; position:relative; z-index:1; }
                .qap-step-dot { height:4px; border-radius:2px; background:rgba(255,255,255,0.25); transition:all .3s; }
                .qap-step-dot.done { background:#fff; flex:1.5; }
                .qap-step-dot.active { background:#fff; flex:2; }
                .qap-step-dot.todo { flex:1; }
                .qap-body { padding:20px 20px 0; overflow-y: auto; flex: 1; }
                .qap-phone-suggest { display:flex; align-items:center; gap:8px; background:#eef0ff; border:1px solid rgba(79,70,229,.2); border-radius:10px; padding:10px 13px; margin-bottom:16px; cursor:pointer; transition:background .15s; }
                .qap-phone-suggest:hover { background:#e5e7ff; }
                .qap-phone-suggest svg { width:16px; height:16px; color:#4f46e5; flex-shrink:0; }
                .qap-phone-suggest-text { font-size:13px; font-weight:700; color:#4f46e5; }
                .qap-phone-suggest-sub { font-size:11px; color:#7b7fa0; margin-top:1px; }
                .qap-sec-label { font-size:10px; font-weight:800; color:#b8bbd0; text-transform:uppercase; letter-spacing:1px; margin:16px 0 8px; }
                .qap-sec-label:first-child { margin-top:0; }
                .qap-field { display:flex; align-items:center; gap:10px; background:#f0f2f8; border:1.5px solid #e0e3f0; border-radius:14px; padding:13px 15px; margin-bottom:10px; transition:all .18s; position:relative; }
                .qap-field:focus-within { border-color:#4f46e5; background:#fff; box-shadow:0 0 0 4px rgba(79,70,229,.08); }
                .qap-field.filled { border-color:rgba(79,70,229,.3); background:#fff; }
                .qap-field.error { border-color:#ef4444!important; background:#fff0f0!important; box-shadow:0 0 0 4px rgba(239,68,68,.07)!important; }
                .qap-field.valid { border-color:#10b981!important; }
                .qap-field-icon { width:36px; height:36px; border-radius:10px; display:flex; align-items:center; justify-content:center; flex-shrink:0; transition:background .15s; }
                .qap-field:focus-within .qap-field-icon { background:#eef0ff; }
                .qap-field-icon svg { width:17px; height:17px; color:#b8bbd0; transition:color .15s; }
                .qap-field:focus-within .qap-field-icon svg { color:#4f46e5; }
                .qap-field.valid .qap-field-icon svg { color:#10b981; }
                .qap-field-inner { flex:1; min-width:0; }
                .qap-field-lbl { font-size:10px; font-weight:800; color:#7b7fa0; text-transform:uppercase; letter-spacing:.6px; margin-bottom:4px; display:block; transition:color .15s; }
                .qap-field:focus-within .qap-field-lbl { color:#4f46e5; }
                .qap-field.valid .qap-field-lbl { color:#10b981; }
                .qap-field-lbl .req { color:#ef4444; }
                .qap-field input, .qap-field select, .qap-field textarea { width:100%; border:none; outline:none; background:none; font-family:'Plus Jakarta Sans',sans-serif; font-size:14px; font-weight:700; color:#0d0f1c; }
                .qap-field input::placeholder, .qap-field textarea::placeholder { color:#b8bbd0; font-weight:600; }
                .qap-field select { cursor:pointer; appearance:none; color:#0d0f1c; }
                .qap-field textarea { resize:none; min-height:60px; line-height:1.5; }
                .qap-field-check { width:22px; height:22px; border-radius:50%; background:#e8faf3; display:none; align-items:center; justify-content:center; flex-shrink:0; }
                .qap-field-check svg { width:11px; height:11px; color:#10b981; }
                .qap-field.valid .qap-field-check { display:flex; }
                .qap-field-err { font-size:11px; font-weight:700; color:#ef4444; margin-top:-6px; margin-bottom:8px; padding:0 4px; display:none; }
                .qap-field.error + .qap-field-err { display:block; }
                .qap-sel-arrow { flex-shrink:0; }
                .qap-sel-arrow svg { width:14px; height:14px; color:#b8bbd0; }
                .qap-row-2 { display:grid; grid-template-columns:1fr 1fr; gap:10px; }
                .qap-opt-tag { font-size:9px; font-weight:700; background:#e0e3f0; color:#7b7fa0; padding:2px 7px; border-radius:99px; margin-left:5px; text-transform:uppercase; letter-spacing:.3px; }
                .qap-toggle-row { display:flex; align-items:center; justify-content:space-between; background:#f0f2f8; border:1.5px solid #e0e3f0; border-radius:14px; padding:12px 15px; margin-bottom:10px; }
                .qap-toggle-info { display:flex; align-items:center; gap:10px; }
                .qap-toggle-icon { width:36px; height:36px; border-radius:10px; background:#fffbeb; display:flex; align-items:center; justify-content:center; }
                .qap-toggle-icon svg { width:17px; height:17px; color:#f59e0b; }
                .qap-toggle-text { font-size:13px; font-weight:700; color:#0d0f1c; }
                .qap-toggle-sub { font-size:11px; color:#b8bbd0; }
                .qap-tswitch { position:relative; width:44px; height:24px; flex-shrink:0; }
                .qap-tswitch input { opacity:0; width:0; height:0; }
                .qap-tslider { position:absolute; inset:0; background:#e0e3f0; border-radius:12px; cursor:pointer; transition:background .2s; }
                .qap-tslider::before { content:''; position:absolute; width:18px; height:18px; left:3px; top:3px; background:#fff; border-radius:50%; transition:transform .2s; box-shadow:0 1px 3px rgba(0,0,0,.2); }
                .qap-tswitch input:checked + .qap-tslider { background:#4f46e5; }
                .qap-tswitch input:checked + .qap-tslider::before { transform:translateX(20px); }
                .qap-credit-field { display:none; }
                .qap-credit-field.show { display:flex; }
                .qap-footer { padding:16px 20px 32px; display:flex; gap:10px; border-top:1px solid #e0e3f0; background:#fff; margin-top:16px; flex-shrink: 0; }
                .qap-cancel-btn { flex:1; padding:14px; border-radius:14px; background:#f0f2f8; border:1.5px solid #e0e3f0; font-family:'Plus Jakarta Sans',sans-serif; font-size:14px; font-weight:800; color:#7b7fa0; cursor:pointer; transition:all .15s; }
                .qap-cancel-btn:hover { background:#e0e3f0; color:#0d0f1c; }
                .qap-save-btn { flex:2.2; padding:14px; border-radius:14px; background:linear-gradient(135deg,#4f46e5,#6d28d9); border:none; font-family:'Plus Jakarta Sans',sans-serif; font-size:14px; font-weight:900; color:#fff; cursor:pointer; display:flex; align-items:center; justify-content:center; gap:8px; box-shadow:0 4px 20px rgba(79,70,229,.4),inset 0 1px 0 rgba(255,255,255,.15); transition:all .18s; letter-spacing:-.1px; }
                .qap-save-btn:hover { transform:translateY(-1px); box-shadow:0 8px 28px rgba(79,70,229,.5); }
                .qap-save-btn svg { width:16px; height:16px; }
                .qap-recent-chips { display:flex; flex-wrap:wrap; gap:6px; margin-bottom:14px; }
                .qap-recent-chip { display:flex; align-items:center; gap:6px; background:#fff; border:1.5px solid #e0e3f0; border-radius:99px; padding:5px 12px 5px 8px; cursor:pointer; transition:all .15s; }
                .qap-recent-chip:hover { border-color:#4f46e5; background:#eef0ff; }
                .qap-chip-av { width:22px; height:22px; border-radius:50%; display:flex; align-items:center; justify-content:center; font-size:10px; font-weight:900; color:#fff; flex-shrink:0; }
                .qap-chip-name { font-size:12px; font-weight:700; color:#3a3d58; }

                /* HTML5 QR Code Custom Styles */
                #reader-invoice { border: none !important; }
                #reader-invoice a { color: #4f46e5; text-decoration: none; font-weight: 800; font-size: 13px; display: inline-block; margin: 10px 0; }
                #reader-invoice button { background: linear-gradient(135deg, #4f46e5, #6d28d9); color: white; border: none; padding: 10px 18px; border-radius: 12px; font-weight: 800; font-family: 'Plus Jakarta Sans', sans-serif; cursor: pointer; margin: 4px; box-shadow: 0 4px 15px rgba(79,70,229,0.3); transition: transform 0.2s; }
                #reader-invoice button:hover { transform: translateY(-2px); box-shadow: 0 6px 20px rgba(79,70,229,0.4); }
                #reader-invoice select { padding: 10px; border-radius: 10px; border: 1.5px solid #e0e3f0; font-family: 'Plus Jakarta Sans', sans-serif; font-weight: 600; outline: none; background: #f0f2f8; color: #0d0f1c; margin: 6px; width: calc(100% - 12px); max-width: 100%; }
                #reader-invoice select:focus { border-color: #4f46e5; box-shadow: 0 0 0 4px rgba(79,70,229,0.1); }
                #reader-invoice span { font-size: 13px; color: #475569; font-weight: 600; display: block; margin: 8px 0; }
                #reader-invoice img { border-radius: 12px; margin: 10px auto; max-width: 100%; box-shadow: 0 4px 20px rgba(0,0,0,0.08); }
            `}} />

            {/* Header Content */}
            <header className="page-hdr">
                <div className="flex flex-col justify-center items-center text-center gap-1">
                    <h1 className="ph-title text-slate-900">{editInvoiceId ? `Edit Invoice #${invoiceNumber}` : t.newInvoice}</h1>
                    <p className="ph-sub">{editInvoiceId ? 'Update and save invoice changes' : 'Generate a digital GST bill in seconds'}</p>
                </div>

                <div className="stepper">
                    <div className="step-item done"><div className="s-dot"><FaCheck /></div><div className="s-lbl">Details</div></div>
                    <div className="s-line"></div>
                    <div className="step-item active"><div className="s-dot">2</div><div className="s-lbl">Items</div></div>
                    <div className="s-line"></div>
                    <div className="step-item"><div className="s-dot">3</div><div className="s-lbl">Payment</div></div>
                    <div className="s-line"></div>
                    <div className="step-item"><div className="s-dot">4</div><div className="s-lbl">Save</div></div>
                </div>
            </header>

            <form onSubmit={handleSubmit} onKeyDown={(e) => { if (e.key === 'Enter' && (e.target as HTMLElement).tagName !== 'TEXTAREA') e.preventDefault(); }} className="form-outer">
                {/* Left Column */}
                <div className="left-col pb-28">
                    {/* Document Type */}
                    <div className="card">
                        <div className="c-title"><div className="c-icon" style={{ background: '#ede9fe', color: '#6d28d9' }}><FaFileInvoice /></div> Document Type</div>
                        <div className="doc-tabs">
                            <div className={`dtab ${docType === DOC_TYPES.TAX_INVOICE ? 'active' : ''}`} onClick={() => setDocType(DOC_TYPES.TAX_INVOICE)}><span className="dt-icon">🧾</span><span className="dt-label">Tax Invoice</span></div>
                            <div className={`dtab ${docType === DOC_TYPES.BILL_OF_SUPPLY ? 'active' : ''}`} onClick={() => setDocType(DOC_TYPES.BILL_OF_SUPPLY)}><span className="dt-icon">📋</span><span className="dt-label">Bill Supply</span></div>
                            <div className={`dtab ${docType === DOC_TYPES.DELIVERY_CHALLAN ? 'active' : ''}`} onClick={() => setDocType(DOC_TYPES.DELIVERY_CHALLAN)}><span className="dt-icon">🚚</span><span className="dt-label">Del. Challan</span></div>
                            <div className={`dtab ${docType === DOC_TYPES.PROFORMA_INVOICE ? 'active' : ''}`} onClick={() => setDocType(DOC_TYPES.PROFORMA_INVOICE)}><span className="dt-icon">📄</span><span className="dt-label">Proforma Invoice</span></div>
                            <div className={`dtab ${docType === DOC_TYPES.E_WAY_BILL ? 'active' : ''}`} onClick={() => setDocType(DOC_TYPES.E_WAY_BILL)}><span className="dt-icon">🛣️</span><span className="dt-label">E-Way Bill</span></div>
                            <div className="dtab" onClick={() => router.push('/dashboard/quotations/new')}><span className="dt-icon">📝</span><span className="dt-label">Quotation</span></div>
                        </div>
                    </div>

                    {/* Customer & Invoice Info */}
                    <div className={`card transition-all duration-500 ${aiHighlight === 'customer' ? 'ring-4 ring-indigo-500 shadow-[0_0_35px_rgba(99,102,241,0.5)] scale-[1.01] bg-indigo-50/20' : ''}`}>
                        <div className="c-title"><div className="c-icon" style={{ background: '#e0f2fe', color: '#0ea5e9' }}><FaUserPlus /></div> Customer & Details</div>
                        <div className="details-grid" style={{ overflow: 'visible' }}>
                            <div>
                                <label className="fl">Invoice #</label>
                                <div className="inv-pill" style={{ height: '46px', padding: '0 14px' }} onClick={() => toast('Auto-generated number')}>
                                    <span className="ip-num truncate">{invoiceNumber}</span>
                                    <FaCogs className="text-slate-300 shrink-0 ml-2" />
                                </div>
                            </div>
                            <div style={{ minWidth: 0, position: 'relative' }}>
                                <label className="fl">{t.customer} *</label>
                                <div className="flex items-center gap-2">
                                    <input
                                        className={`fi text-slate-900 flex-1 transition-all ${aiHighlight === 'customer' ? 'border-2 border-indigo-500 shadow-[0_0_15px_rgba(99,102,241,0.4)] bg-white font-bold' : ''}`}
                                        style={{ minWidth: 0, height: '46px' }}
                                        autoComplete="off"
                                        placeholder="Enter or select customer"
                                        value={customers.find((c: any) => c.id === customerId)?.name || newCustName}
                                        onFocus={() => setShowCustList(true)}
                                        onBlur={() => setTimeout(() => setShowCustList(false), 180)}
                                        onChange={e => {
                                            setShowCustList(true);
                                            const valClean = e.target.value.trim().toLowerCase();
                                            const found = safeCustomers.find((c: any) => c.name.trim().toLowerCase() === valClean);
                                            if (found) {
                                                setCustomerId(found.id);
                                                setNewCustName(found.name);
                                            } else {
                                                setCustomerId('');
                                                setNewCustName(e.target.value);
                                            }
                                        }}
                                    />
                                    <button type="button" onClick={openCustomerModal} className="new-btn flex-shrink-0 flex items-center justify-center w-[46px] h-[46px]"><FaPlus /></button>
                                </div>
                                {showCustList && (() => {
                                    const q = (customers.find((c: any) => c.id === customerId)?.name || newCustName || '').toLowerCase().trim();
                                    const savedMatches = safeCustomers.filter((c: any) =>
                                        !q || c.name.toLowerCase().includes(q) || (c.phone && c.phone.includes(q))
                                    );
                                    const hisaabOnlyMatches = (hisaabParties || []).filter((h: any) => {
                                        const hName = (h?.name || '').trim().toLowerCase();
                                        const hPhone = (h?.phone || '').replace(/\D/g, '').slice(-10);
                                        if (!hName) return false;
                                        const alreadyInSaved = safeCustomers.some((c: any) =>
                                            c.name.trim().toLowerCase() === hName ||
                                            (hPhone.length === 10 && (c.phone || '').replace(/\D/g, '').slice(-10) === hPhone)
                                        );
                                        if (alreadyInSaved) return false;
                                        return !q || hName.includes(q) || (h.phone && h.phone.includes(q));
                                    });
                                    if (savedMatches.length === 0 && hisaabOnlyMatches.length === 0) return null;
                                    return (
                                        <div className="absolute left-0 right-12 top-full mt-1 bg-white border border-slate-200 rounded-xl shadow-lg z-40 max-h-56 overflow-y-auto">
                                            <div className="flex items-center justify-between px-3 py-1.5 border-b border-slate-100 bg-slate-50 text-[10px] font-bold text-slate-500 uppercase">
                                                <span>Saved Customers</span>
                                                <button type="button" onMouseDown={(e) => { e.preventDefault(); setShowCustList(false); }} className="text-slate-400 hover:text-slate-700 px-1">✕</button>
                                            </div>
                                            {savedMatches.slice(0, 10).map((c: any) => {
                                                const bal = getCustomerBalance(c.id);
                                                return (
                                                    <div
                                                        key={c.id}
                                                        onMouseDown={(e) => {
                                                            e.preventDefault();
                                                            setCustomerId(c.id);
                                                            setNewCustName(c.name);
                                                            setShowCustList(false);
                                                        }}
                                                        className="px-3 py-2 text-sm font-semibold text-slate-800 hover:bg-indigo-50 cursor-pointer flex items-center justify-between gap-2 border-b border-slate-50 last:border-none"
                                                    >
                                                        <div className="min-w-0 flex-1">
                                                            <div className="truncate">{c.name}</div>
                                                            {c.phone && <div className="text-[11px] text-slate-400">{c.phone}</div>}
                                                        </div>
                                                        {bal > 0 && (
                                                            <span className="text-[11px] font-bold text-red-600 bg-red-50 px-2 py-0.5 rounded-full shrink-0">
                                                                ₹{bal.toLocaleString('en-IN')} due
                                                            </span>
                                                        )}
                                                    </div>
                                                );
                                            })}
                                            {hisaabOnlyMatches.slice(0, 5).map((h: any, idx: number) => {
                                                const hDue = Math.max(Number(h.balance || 0), 0);
                                                return (
                                                    <div
                                                        key={`hisaab-${h.id || idx}`}
                                                        onMouseDown={async (e) => {
                                                            e.preventDefault();
                                                            setShowCustList(false);
                                                            const cleanPhone = (h.phone || '').replace(/\D/g, '').slice(-10);
                                                            const created = await addCustomer({
                                                                id: generateId(),
                                                                name: h.name,
                                                                phone: cleanPhone,
                                                                type: 'Grahak',
                                                                opening_balance: hDue,
                                                                created_at: new Date().toISOString()
                                                            });
                                                            if (created?.id) {
                                                                setCustomerId(created.id);
                                                                setNewCustName(created.name || h.name);
                                                            } else {
                                                                setCustomerId('');
                                                                setNewCustName(h.name);
                                                                setNewCustPhone(cleanPhone);
                                                                setNewCustOb(hDue > 0 ? String(hDue) : '');
                                                            }
                                                        }}
                                                        className="px-3 py-2 text-sm font-semibold text-slate-800 hover:bg-indigo-50 cursor-pointer flex items-center justify-between gap-2 border-b border-slate-50 last:border-none"
                                                    >
                                                        <div className="min-w-0 flex-1">
                                                            <div className="truncate flex items-center gap-1.5">
                                                                <span>{h.name}</span>
                                                                <span className="text-[9px] font-bold uppercase px-1.5 py-0.5 rounded bg-amber-100 text-amber-700">Hisaab</span>
                                                            </div>
                                                            {h.phone && <div className="text-[11px] text-slate-400">{h.phone}</div>}
                                                        </div>
                                                        {hDue > 0 && (
                                                            <span className="text-[11px] font-bold text-red-600 bg-red-50 px-2 py-0.5 rounded-full shrink-0">
                                                                ₹{hDue.toLocaleString('en-IN')} due
                                                            </span>
                                                        )}
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    );
                                })()}
                            </div>
                            <div className="fg"><label className="fl">Invoice Date</label><input type="date" className="fi text-slate-900" style={{ height: '46px' }} value={invoiceDate} onChange={e => setInvoiceDate(e.target.value)} /></div>
                            <div className="fg"><label className="fl">Due Date</label><input type="date" className="fi text-slate-900" style={{ height: '46px' }} value={dueDate} onChange={e => setDueDate(e.target.value)} /></div>
                        </div>

                        {selectedCustomer && (
                            <>
                                <div className="cprev">
                                    <div className="c-av">{selectedCustomer.name[0]}</div>
                                    <div>
                                        <div className="c-name">{selectedCustomer.name}</div>
                                        <div className="text-[11px] text-slate-400 font-bold">{selectedCustomer.phone || selectedCustomer.gstin || 'Registered Party'}</div>
                                    </div>
                                    <div className={`c-bal ${getCustomerBalance(selectedCustomer.id) > 0 ? 'text-red-500' : 'text-slate-500'}`}>
                                        ₹{getCustomerBalance(selectedCustomer.id).toLocaleString('en-IN')} due
                                    </div>
                                </div>
                                {selectedCustomer.credit_limit > 0 && getCustomerBalance(selectedCustomer.id) > selectedCustomer.credit_limit && (
                                    <div className="mt-2 p-3 bg-red-50 border border-red-200 rounded-xl flex items-start gap-3">
                                        <div className="text-red-500 mt-0.5">⚠️</div>
                                        <div>
                                            <div className="text-sm font-bold text-red-700">Credit Limit Cross Ho Gayi!</div>
                                            <div className="text-xs text-red-600 mt-0.5">Inki limit ₹{selectedCustomer.credit_limit.toLocaleString('en-IN')} hai, lekin abhi ₹{getCustomerBalance(selectedCustomer.id).toLocaleString('en-IN')} ka udhaar baki hai.</div>
                                        </div>
                                    </div>
                                )}
                            </>
                        )}

                        <div className="flex items-center gap-2 p-3 bg-indigo-50 rounded-xl border border-indigo-100">
                            <label className="oswitch">
                                <input type="checkbox" checked={isInterState} onChange={e => setIsInterState(e.target.checked)} />
                                <span className="oslider"></span>
                            </label>
                            <div className="opt-info">
                                <span className="opt-lbl">Inter-state Sale (IGST)</span>
                                <span className="opt-sub">Enable if customer is from another state</span>
                            </div>
                        </div>
                    </div>

                    {/* Items Section */}
                    <div className={`scroll-body transition-all duration-500 ${aiHighlight === 'items' ? 'ring-4 ring-purple-500 shadow-[0_0_35px_rgba(168,85,247,0.5)] rounded-2xl bg-purple-50/20 p-2' : ''}`}>
                        <style dangerouslySetInnerHTML={{
                            __html: `
                          :root {
                            --bg: #f2f4fb; --white: #fff; --ink: #0d0f1c; --ink2: #2e3250; --ink3: #6b6f90; --ink4: #a8adcc;
                            --border: #e0e4f4; --border2: #ccd0e8; --indigo: #4f46e5; --indigo-lt: #eef0ff; --indigo-dk: #3730a3;
                            --green: #10b981; --green-lt: #e6f9f2; --red: #ef4444; --red-lt: #fff0f0; --amber: #f59e0b; --amber-lt: #fffbeb;
                            --purple: #8b5cf6; --purple-lt: #f5f3ff; --cyan: #06b6d4; --cyan-lt: #ecfeff;
                            --r: 14px; --rsm: 10px; --rxs: 7px; --sh: 0 2px 10px rgba(13,15,28,.07); --shmd: 0 6px 24px rgba(13,15,28,.11);
                          }
                          .scroll-body { flex:1; overflow-y:visible; padding:14px 0 8px; display:flex; flex-direction:column; gap:10px; }
                          .item-card { background:var(--white); border-radius:18px; border:1px solid var(--border); box-shadow:var(--sh); overflow:hidden; transition:all 0.3s ease; }
                          .card-header-new { display:flex; align-items:center; justify-content:space-between; padding:12px 14px 10px; background:linear-gradient(135deg,rgba(79,70,229,.04),rgba(79,70,229,.01)); border-bottom:1px solid var(--border); cursor:pointer; }
                          .item-num { display:flex; align-items:center; gap:8px; }
                          .num-badge { width:26px; height:26px; border-radius:7px; background:var(--indigo); color:#fff; font-size:12px; font-weight:800; display:flex; align-items:center; justify-content:center; }
                          .item-label { font-size:13px; font-weight:700; color:var(--ink2); }
                          .card-body-new { padding:14px; }
                          .product-field { display:flex; align-items:center; gap:10px; background:var(--bg); border:1.5px solid var(--border2); border-radius:var(--r); padding:11px 14px; margin-bottom:12px; transition:all .18s; }
                          .product-field:focus-within { border-color:var(--indigo); background:#fff; box-shadow:0 0 0 3px rgba(79,70,229,.08); }
                          .product-field svg { width:16px; height:16px; color:var(--ink4); flex-shrink:0; }
                          .product-input { flex:1; border:none; outline:none; background:none; font-family:'Outfit',sans-serif; font-size:14px; font-weight:600; color:var(--ink); width: 100%; }
                          .product-input::placeholder { color:var(--ink4); }
                          .mic-btn { width:28px; height:28px; border-radius:7px; background:var(--indigo-lt); display:flex; align-items:center; justify-content:center; cursor:pointer; flex-shrink:0; }
                          .mic-btn svg { width:13px; height:13px; color:var(--indigo); }
                          .fields-grid { display:grid; grid-template-columns:1fr 1fr; gap:10px; margin-bottom:12px; }
                          .field-label { font-size:10px; font-weight:700; color:var(--ink4); text-transform:uppercase; letter-spacing:.6px; margin-bottom:5px; display:flex; align-items:center; gap:4px; }
                          .field-label svg { width:11px; height:11px; }
                          .field-input { background:var(--bg); border:1.5px solid var(--border2); border-radius:var(--rsm); padding:10px 12px; font-family:'DM Mono',monospace; font-size:14px; font-weight:500; color:var(--ink); width:100%; outline:none; transition:all .15s; }
                          .field-input:focus { border-color:var(--indigo); background:#fff; box-shadow:0 0 0 3px rgba(79,70,229,.07); }
                          .field-select { background:var(--bg); border:1.5px solid var(--border2); border-radius:var(--rsm); padding:10px 12px; font-family:'Outfit',sans-serif; font-size:14px; font-weight:600; color:var(--ink); width:100%; outline:none; cursor:pointer; appearance:none; background-image:url("data:image/svg+xml,%3Csvg width='12' height='7' viewBox='0 0 12 7' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%23a8adcc' stroke-width='1.5' fill='none' stroke-linecap='round'/%3E%3C/svg%3E"); background-repeat:no-repeat; background-position:right 12px center; padding-right:32px; transition:all .15s; }
                          .field-select:focus { border-color:var(--indigo); background:#fff; }
                          .dtab { display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; gap: 6px; padding: 12px; border-radius: 14px; border: 2px solid var(--border); background: var(--faint); cursor: pointer; transition: 0.2s; }
                          .dtab.active { background: #eef2ff; border-color: var(--indigo); color: var(--indigo); font-weight: 700; }
                          .dt-icon { font-size: 24px; }
                          .dt-label { font-size: 11px; font-weight: 600; color: var(--ink3); line-height: 1.2; text-transform: uppercase; letter-spacing: 0.3px; }
                          .dtab.active .dt-label { color: var(--indigo); }
                          
                          .c-details { display: grid; grid-template-columns: 1fr; gap: 16px; margin-top: 16px; }
                          .cd-row { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
                          
                          .items-list { margin-top: 20px; display: flex; flex-direction: column; gap: 16px; }
                          .item-card { background: #fff; border: 1.5px solid var(--border2); border-radius: var(--rlg); overflow: visible; position: relative; transition: all 0.2s; }
                          .item-card:focus-within { border-color: var(--indigo); box-shadow: 0 4px 15px rgba(79,70,229,0.08); z-index: 10; }
                          .ic-header { display: flex; align-items: center; justify-content: space-between; padding: 14px 16px; background: var(--bg); border-bottom: 1.5px solid var(--border2); cursor: pointer; border-radius: var(--rlg) var(--rlg) 0 0; }
                          .ic-title { display: flex; align-items: center; gap: 10px; }
                          .ic-idx { width: 28px; height: 28px; border-radius: 8px; background: var(--indigo); color: #fff; display: flex; align-items: center; justify-content: center; font-size: 13px; font-weight: 800; }
                          .ic-name { font-size: 15px; font-weight: 700; color: var(--ink); }
                          
                          .ic-body { padding: 16px; display: flex; flex-direction: column; gap: 16px; }
                          .ic-row { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
                          .fg { display: flex; flex-direction: column; gap: 6px; }
                          .fl { font-size: 11px; font-weight: 700; color: var(--ink3); text-transform: uppercase; letter-spacing: 0.5px; }
                          .fi { background: #f8fafc; border: 1.5px solid var(--border2); border-radius: var(--rsm); padding: 10px 12px; font-family: 'DM Mono', monospace; font-size: 14px; font-weight: 600; color: var(--ink); width: 100%; outline: none; transition: all 0.2s; }
                          .fi:focus { border-color: var(--indigo); background: #fff; }
                          .fs { background: #f8fafc; border: 1.5px solid var(--border2); border-radius: var(--rsm); padding: 10px 12px; font-family: 'Outfit', sans-serif; font-size: 14px; font-weight: 600; color: var(--ink); width: 100%; outline: none; appearance: none; background-image: url("data:image/svg+xml,%3Csvg width='12' height='7' viewBox='0 0 12 7' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%23a8adcc' stroke-width='1.5' fill='none' stroke-linecap='round'/%3E%3C/svg%3E"); background-repeat: no-repeat; background-position: right 12px center; padding-right: 32px; }
                          
                          @media (max-width: 600px) {
                            .cd-row { grid-template-columns: 1fr; }
                            .doc-tabs { grid-template-columns: repeat(3, 1fr); gap: 8px; }
                            .dtab { padding: 10px 4px; }
                            .dt-icon { font-size: 20px; }
                            .dt-label { font-size: 10px; }
                          }
                          
                          @media (min-width: 601px) and (max-width: 900px) {
                            .doc-tabs { grid-template-columns: repeat(3, 1fr); }
                          }
                          .amount-strip { display:flex; align-items:center; justify-content:space-between; background:linear-gradient(135deg,rgba(79,70,229,.06),rgba(79,70,229,.02)); border:1px solid rgba(79,70,229,.15); border-radius:var(--rsm); padding:10px 14px; margin-top:12px; cursor:pointer; }
                          .amount-label { font-size:11px; font-weight:700; color:var(--indigo); text-transform:uppercase; letter-spacing:.5px; }
                          .amount-val { font-family:'DM Mono',monospace; font-size:18px; font-weight:600; color:var(--indigo); letter-spacing:-.5px; }
                          .gst-note { font-size:10px; color:var(--ink4); font-weight:600; margin-top:1px; }
                          
                          .details-dropdown {
                              display: grid;
                              grid-template-rows: 0fr;
                              transition: grid-template-rows 0.3s ease-out;
                          }
                          .details-dropdown.expanded {
                              grid-template-rows: 1fr;
                          }
                          .details-dropdown-inner {
                              overflow: hidden;
                          }

                          .quick-actions { display:grid; grid-template-columns:repeat(2, 1fr); gap:8px; margin-bottom: 20px; }
                          @media(min-width: 768px) { .quick-actions { grid-template-columns:repeat(3, 1fr); } }
                          .qa-card { border-radius:12px; padding:12px 6px; display:flex; flex-direction:column; align-items:center; text-align:center; gap:6px; cursor:pointer; border:1.5px solid transparent; transition:all .18s; }
                          .qa-card:hover { transform:translateY(-2px); }
                          .qa-card:active { transform:scale(.98); }
                          .qa-card.scanner { display:none; background:linear-gradient(135deg,#e0f2fe,#f0f9ff); border-color:rgba(6,182,212,.25); }
                          @media(min-width: 768px) { .qa-card.scanner { display:flex; } }
                          .qa-card.scanner:hover { box-shadow:0 6px 15px rgba(6,182,212,.15); }
                          .qa-card.camera { background:linear-gradient(135deg,#f5f3ff,#ede9fe); border-color:rgba(139,92,246,.25); }
                          .qa-card.camera:hover { box-shadow:0 6px 15px rgba(139,92,246,.15); }
                          .qa-card.inventory { background:linear-gradient(135deg,#fffbeb,#fef3c7); border-color:rgba(245,158,11,.25); }
                          .qa-card.inventory:hover { box-shadow:0 6px 15px rgba(245,158,11,.15); }
                          .qa-icon { width:34px; height:34px; border-radius:10px; display:flex; align-items:center; justify-content:center; flex-shrink:0; }
                          .qa-icon svg { width:16px; height:16px; }
                          .qi-cyan { background:rgba(6,182,212,.15); } .qi-cyan svg { color:var(--cyan); }
                          .qi-purple { background:rgba(139,92,246,.15); } .qi-purple svg { color:var(--purple); }
                          .qi-amber { background:rgba(245,158,11,.15); } .qi-amber svg { color:var(--amber); }
                          .qa-title { font-size:11px; font-weight:800; color:var(--ink); letter-spacing:-.1px; line-height:1.2; }
                          .qa-sub { display:none; }
                          
                          .bottom-actions { background:var(--white); border-top:1px solid var(--border); padding:12px 14px 20px; flex-shrink:0; box-shadow:0 -4px 20px rgba(13,15,28,.07); margin: 20px -16px -16px; border-radius: 0 0 24px 24px; }
                          .total-strip { display:flex; align-items:center; justify-content:space-between; background:var(--bg); border:1px solid var(--border); border-radius:var(--rsm); padding:10px 14px; margin-bottom:12px; }
                          .total-label { font-size:12px; font-weight:700; color:var(--ink3); }
                          .total-val { font-family:'DM Mono',monospace; font-size:20px; font-weight:600; color:var(--indigo); letter-spacing:-.5px; }
                          .total-items { font-size:11px; color:var(--ink4); font-weight:600; }
                          .btn-row { display:flex; gap:8px; align-items:stretch; }
                          .btn-cancel { display:flex; flex-direction:column; align-items:center; justify-content:center; gap:3px; padding:12px 14px; border-radius:var(--r); background:var(--red-lt); border:1.5px solid rgba(239,68,68,.2); cursor:pointer; transition:all .15s; flex-shrink:0; min-width:68px; }
                          .btn-cancel:hover { background:#fecaca; border-color:var(--red); }
                          .btn-cancel:active { transform:scale(.97); }
                          .btn-cancel svg { width:16px; height:16px; color:var(--red); }
                          .btn-cancel span { font-size:10px; font-weight:800; color:var(--red); }
                          .btn-preview { display:flex; flex-direction:column; align-items:center; justify-content:center; gap:3px; flex:1; padding:12px 14px; border-radius:var(--r); background:var(--bg); border:1.5px solid var(--border2); cursor:pointer; transition:all .15s; }
                          .btn-preview:hover { border-color:var(--indigo); background:var(--indigo-lt); }
                          .btn-preview:active { transform:scale(.98); }
                          .btn-preview svg { width:16px; height:16px; color:var(--ink3); }
                          .btn-preview span { font-size:11px; font-weight:800; color:var(--ink3); }
                          .btn-preview:hover svg,.btn-preview:hover span { color:var(--indigo); }
                          .btn-save { flex:2; display:flex; align-items:center; justify-content:center; gap:8px; padding:14px 18px; border-radius:var(--r); background:linear-gradient(135deg,#4f46e5,#6366f1); border:none; cursor:pointer; font-family:'Outfit',sans-serif; font-size:15px; font-weight:800; color:#fff; letter-spacing:-.2px; box-shadow:0 4px 20px rgba(79,70,229,.4),inset 0 1px 0 rgba(255,255,255,.15); transition:all .18s; }
                          .btn-save:hover { transform:translateY(-1px); box-shadow:0 6px 24px rgba(79,70,229,.5); }
                          .btn-save:active { transform:scale(.98); }
                          .btn-save svg { width:17px; height:17px; }
                          .btn-save:disabled { opacity: 0.7; cursor: not-allowed; }

                                /* Custom Invoice Add Product Theme */
                                .invoice-theme-wrapper {
                                    --primary:#6C4FE0;
                                    --primary-dark:#5636C4;
                                    --primary-tint:#F1EDFD;
                                    --green:#1CB57C;
                                    --green-tint:#E4F8F0;
                                    --amber:#D98A0F;
                                    --amber-tint:#FCF1DD;
                                    --bg:#F5F4FA;
                                    --surface:#FFFFFF;
                                    --border:#EBE8F5;
                                    --border-strong:#DCD7EF;
                                    --text-primary:#1E1B33;
                                    --text-secondary:#6B6580;
                                    --text-muted:#9E98B4;
                                    --safe-bottom:env(safe-area-inset-bottom,0px);
                                }
                                .invoice-theme-wrapper * { box-sizing:border-box; -webkit-tap-highlight-color:transparent; }
                                .invoice-theme-wrapper .field-label{font-family:'Sora',sans-serif; font-size:11.5px; font-weight:600; color:var(--text-muted); letter-spacing:0.4px; text-transform:uppercase; margin-bottom:7px;}
                                .invoice-theme-wrapper .field-box{
                                    height:48px; border-radius:12px;
                                    background:var(--surface);
                                    border:1.5px solid var(--primary);
                                    display:flex; align-items:center; gap:10px;
                                    padding:0 14px;
                                    font-size:14.5px; color:var(--text-primary);
                                    margin-bottom: 12px;
                                    transition: box-shadow 0.2s;
                                }
                                .invoice-theme-wrapper .field-box:focus-within{
                                    box-shadow:0 0 0 4px var(--primary-tint);
                                }
                                .invoice-theme-wrapper .field-box svg.box-icon{width:17px;height:17px; stroke:var(--text-muted); flex-shrink:0;}

                                .invoice-theme-wrapper .autocomplete{
                                    margin-bottom:12px;
                                    background:var(--surface);
                                    border:1px solid var(--border);
                                    border-radius:16px;
                                    box-shadow:0 14px 34px rgba(40,25,90,0.14);
                                    overflow:hidden;
                                    position:relative;
                                    z-index: 20;
                                }
                                .invoice-theme-wrapper .ac-hint{
                                    padding:10px 16px 8px;
                                    font-size:11.5px; color:var(--text-muted);
                                    border-bottom:1px solid var(--border);
                                }
                                .invoice-theme-wrapper .ac-row{
                                    display:flex; align-items:center; gap:12px;
                                    padding:12px 16px;
                                    border-bottom:1px solid var(--border);
                                    cursor:pointer;
                                    transition: background 0.15s;
                                }
                                .invoice-theme-wrapper .ac-row:last-child{border-bottom:none;}
                                .invoice-theme-wrapper .ac-row:hover, .invoice-theme-wrapper .ac-row.active{background:var(--primary-tint);}
                                .invoice-theme-wrapper .ac-icon{
                                    width:36px;height:36px;border-radius:10px;
                                    background:var(--primary-tint);
                                    display:flex;align-items:center;justify-content:center;
                                    flex-shrink:0;
                                }
                                .invoice-theme-wrapper .ac-icon svg{width:17px;height:17px; stroke:var(--primary-dark);}
                                .invoice-theme-wrapper .ac-main{flex:1; min-width:0;}
                                .invoice-theme-wrapper .ac-name{font-size:14px; font-weight:500; color:var(--text-primary);
                                    white-space:nowrap; overflow:hidden; text-overflow:ellipsis;}
                                .invoice-theme-wrapper .ac-name mark{background:none; color:var(--primary-dark); font-weight:600;}
                                .invoice-theme-wrapper .ac-meta{font-size:12px; color:var(--text-muted); margin-top:2px;}
                                .invoice-theme-wrapper .ac-price{font-size:14px; font-weight:600; color:var(--text-primary); flex-shrink:0;}
                                .invoice-theme-wrapper .ac-add{
                                    width:28px;height:28px;border-radius:8px;
                                    background:var(--primary); border:none;
                                    display:flex;align-items:center;justify-content:center;
                                    flex-shrink:0;
                                    cursor:pointer;
                                }
                                .invoice-theme-wrapper .ac-add svg{width:14px;height:14px; stroke:#fff;}

                                .invoice-theme-wrapper .ac-footer{
                                    display:flex; align-items:center; justify-content:center; gap:6px;
                                    padding:11px;
                                    font-size:13px; font-weight:600; color:var(--primary-dark);
                                    background:var(--primary-tint);
                                    cursor:pointer;
                                }
                                .invoice-theme-wrapper .ac-footer svg{width:15px;height:15px; stroke:var(--primary-dark);}

                                /* Sheet CSS */
                                .invoice-theme-wrapper .scrim{
                                    position:absolute; inset:0; z-index:1;
                                    background:
                                      linear-gradient(180deg, rgba(20,15,45,0.18), rgba(20,15,45,0.55)),
                                      repeating-linear-gradient(45deg, rgba(237,235,247,0.75) 0 16px, rgba(230,227,242,0.75) 16px 32px);
                                    backdrop-filter: blur(4px);
                                }
                                .invoice-theme-wrapper .sheet{
                                    position:relative; z-index:20;
                                    width:100%;
                                    max-height:85vh;
                                    background:var(--surface);
                                    border-radius:24px 24px 0 0;
                                    display:flex; flex-direction:column;
                                    box-shadow:0 -10px 40px rgba(30,20,70,0.25);
                                }
                                @media (min-width: 768px) {
                                    .invoice-theme-wrapper .sheet {
                                        max-width: 540px;
                                        border-radius: 24px;
                                        box-shadow: 0 20px 60px rgba(30,20,70,0.25);
                                    }
                                }
                                .invoice-theme-wrapper .sheet-handle{
                                    width:38px;height:4px;border-radius:2px;
                                    background:var(--border-strong);
                                    margin:10px auto 4px;
                                    flex-shrink:0;
                                }
                                .invoice-theme-wrapper .sheet-head{
                                    display:flex; align-items:flex-start; gap:12px;
                                    padding:14px 20px 16px;
                                    border-bottom:1px solid var(--border);
                                    flex-shrink:0;
                                }
                                .invoice-theme-wrapper .sheet-icon{
                                    width:42px;height:42px;border-radius:12px;
                                    background:var(--primary-tint);
                                    display:flex;align-items:center;justify-content:center;
                                    flex-shrink:0;
                                }
                                .invoice-theme-wrapper .sheet-icon svg{width:20px;height:20px; stroke:var(--primary-dark);}
                                .invoice-theme-wrapper .sheet-title{font-family:'Sora',sans-serif; font-size:16px; font-weight:600; color:var(--text-primary);}
                                .invoice-theme-wrapper .sheet-sub{font-size:12.5px; color:var(--text-secondary); margin-top:3px;}
                                .invoice-theme-wrapper .sheet-close{
                                    margin-left:auto; width:30px;height:30px;border-radius:9px;
                                    background:var(--bg);
                                    display:flex;align-items:center;justify-content:center;
                                    flex-shrink:0; cursor:pointer;
                                }
                                .invoice-theme-wrapper .sheet-close svg{width:15px;height:15px; stroke:var(--text-secondary);}

                                .invoice-theme-wrapper .sheet-search{
                                    display:flex; align-items:center; gap:9px;
                                    margin:14px 20px; height:46px;
                                    background:var(--bg);
                                    border:1px solid var(--border);
                                    border-radius:13px;
                                    padding:0 14px;
                                    flex-shrink:0;
                                }
                                .invoice-theme-wrapper .sheet-search svg.search-icon{width:17px;height:17px; stroke:var(--text-muted); flex-shrink:0;}
                                .invoice-theme-wrapper .sheet-search input{
                                    border:none; background:none; outline:none;
                                    font-size:14px; color:var(--text-primary); width:100%;
                                    font-family:'Inter',sans-serif;
                                }
                                .invoice-theme-wrapper .sheet-search input::placeholder{color:var(--text-muted);}
                                .invoice-theme-wrapper .qty-chip{
                                    flex-shrink:0; display:flex; align-items:center; gap:8px;
                                    background:var(--surface); border:1px solid var(--border-strong);
                                    border-radius:9px; padding:4px 8px; font-size:13px; font-weight:600; color:var(--text-primary);
                                }

                                .invoice-theme-wrapper .sheet-list{
                                    flex:1; overflow-y:auto;
                                    padding:2px 20px 8px;
                                }
                                .invoice-theme-wrapper .prod-row{
                                    display:flex; align-items:center; gap:12px;
                                    padding:12px 0;
                                    border-bottom:1px solid var(--border);
                                    cursor:pointer;
                                }
                                .invoice-theme-wrapper .prod-row:last-child{border-bottom:none;}
                                .invoice-theme-wrapper .prod-main{flex:1; min-width:0;}
                                .invoice-theme-wrapper .prod-name{font-size:14.5px; font-weight:500; color:var(--text-primary);}
                                .invoice-theme-wrapper .prod-meta{
                                    display:flex; align-items:center; gap:6px;
                                    margin-top:5px;
                                }
                                .invoice-theme-wrapper .prod-price{font-size:13px; font-weight:600; color:var(--text-primary);}
                                .invoice-theme-wrapper .prod-dot{width:3px;height:3px;border-radius:50%; background:var(--text-muted);}
                                .invoice-theme-wrapper .prod-unit{font-size:12px; color:var(--text-secondary);}
                                .invoice-theme-wrapper .gst-badge{
                                    font-size:10.5px; font-weight:600; color:var(--amber);
                                    background:var(--amber-tint);
                                    padding:2px 7px; border-radius:6px;
                                }
                                .invoice-theme-wrapper .gst-badge.zero{color:var(--text-muted); background:var(--bg);}
                                .invoice-theme-wrapper .prod-add{
                                    width:32px;height:32px;border-radius:50%;
                                    background:var(--primary-tint); border:none;
                                    display:flex;align-items:center;justify-content:center;
                                    flex-shrink:0; cursor:pointer;
                                }
                                .invoice-theme-wrapper .prod-add svg{width:15px;height:15px; stroke:var(--primary-dark);}

                                .invoice-theme-wrapper .sheet-footer{
                                    padding:12px 20px calc(14px + var(--safe-bottom));
                                    border-top:1px solid var(--border);
                                    background:var(--surface);
                                    flex-shrink:0;
                                }
                                .invoice-theme-wrapper .btn-primary{
                                    width:100%; height:50px; border:none; border-radius:14px;
                                    background:linear-gradient(120deg,var(--primary),var(--primary-dark));
                                    color:#fff; font-family:'Sora',sans-serif; font-size:14.5px; font-weight:600;
                                    display:flex; align-items:center; justify-content:center; gap:8px;
                                    cursor:pointer;
                                }
                                .invoice-theme-wrapper .btn-primary svg{width:17px;height:17px; stroke:#fff;}
                            `}} />

                        {selectedItems.map((item, idx) => {
                            const qty = Number(item.quantity) || 1;
                            const price = Number(item.unit_price) || 0;
                            const disc = Number(item.discount_pct || 0);
                            const gstPct = Number(item.gst_rate) || 0;

                            const base = qty * price;
                            const discAmt = base * (disc / 100);
                            const afterDisc = base - discAmt;
                            const gstAmt = afterDisc * (gstPct / 100);
                            const total = afterDisc + gstAmt;

                            const isExpanded = expandedItemIndex === idx;

                            return (
                                <div key={idx} className="item-card">
                                    <div className="card-header-new" onClick={() => setExpandedItemIndex(isExpanded ? null : idx)}>
                                        <div className="item-num">
                                            <div className="num-badge">{idx + 1}</div>
                                            <span className="item-label">{item.product_name || (t.productName || 'Product / Service')}</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <svg className={`w-5 h-5 text-gray-400 transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" /></svg>
                                        </div>
                                    </div>

                                    <div className="card-body-new invoice-theme-wrapper">
                                        <div className="field-label">{t.productName || 'Product / service'}</div>
                                        <div className="field-box">
                                            <svg className="box-icon" viewBox="0 0 24 24" fill="none" strokeWidth="2"><circle cx="11" cy="11" r="7" /><path d="m21 21-4.3-4.3" /></svg>
                                            <input
                                                className="flex-1 bg-transparent border-none outline-none text-[14.5px] text-[var(--text-primary)] min-w-0 font-['Inter',sans-serif]"
                                                type="text"
                                                placeholder={(t.productName || 'Product or service name') + "..."}
                                                value={item.product_name || ''}
                                                onFocus={() => setExpandedItemIndex(idx)}
                                                onChange={e => updateItem(idx, 'product_name', e.target.value)}
                                            />
                                            <div className="mic-btn" onClick={startVoiceBilling}>
                                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" /><path d="M19 10v2a7 7 0 0 1-14 0v-2" /></svg>
                                            </div>
                                        </div>

                                        {isExpanded && item.product_name && (
                                            <div className="autocomplete">
                                                {(() => {
                                                    const matches = safeProducts.filter(p => p.name.toLowerCase().includes(item.product_name.toLowerCase())).slice(0, 4);
                                                    return (
                                                        <>
                                                            {matches.length > 0 && <div className="ac-hint">{matches.length} matches for "{item.product_name}"</div>}
                                                            {matches.map(p => (
                                                                <div key={p.id} className="ac-row" onClick={() => {
                                                                    updateItem(idx, 'product_id', p.id);
                                                                    updateItem(idx, 'product_name', p.name);
                                                                    updateItem(idx, 'unit_price', p.price);
                                                                    if (p.unit) updateItem(idx, 'unit', p.unit);
                                                                    updateItem(idx, 'gst_rate', p.gst_rate);
                                                                }}>
                                                                    <div className="ac-icon"><svg viewBox="0 0 24 24" fill="none" strokeWidth="2"><path d="M20.5 12H4M4 12l6-6M4 12l6 6" /></svg></div>
                                                                    <div className="ac-main">
                                                                        <div className="ac-name">{p.name}</div>
                                                                        <div className="ac-meta">{p.unit || 'PCS'} · GST {p.gst_rate || 0}%</div>
                                                                    </div>
                                                                    <div className="ac-price">₹{p.price}</div>
                                                                    <button type="button" className="ac-add" aria-label="Add" onClick={(e) => {
                                                                        e.stopPropagation();
                                                                        updateItem(idx, 'product_id', p.id);
                                                                        updateItem(idx, 'product_name', p.name);
                                                                        updateItem(idx, 'unit_price', p.price);
                                                                        if (p.unit) updateItem(idx, 'unit', p.unit);
                                                                        updateItem(idx, 'gst_rate', p.gst_rate);
                                                                    }}><svg viewBox="0 0 24 24" fill="none" strokeWidth="2.4"><path d="M12 5v14M5 12h14" /></svg></button>
                                                                </div>
                                                            ))}
                                                            {matches.length === 0 && (
                                                                <div className="ac-footer" onClick={() => setExpandedItemIndex(idx)}>
                                                                    <svg viewBox="0 0 24 24" fill="none" strokeWidth="2.2"><path d="M12 5v14M5 12h14" /></svg>
                                                                    Naya product "{item.product_name}" banayein
                                                                </div>
                                                            )}
                                                        </>
                                                    );
                                                })()}
                                            </div>
                                        )}

                                        <div className={`details-dropdown ${isExpanded ? 'expanded' : ''}`}>
                                            <div className="details-dropdown-inner">
                                                <div className="fields-grid">
                                                    <div className="field">
                                                        <div className="field-label">
                                                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2" /><rect x="9" y="3" width="6" height="4" rx="1" /></svg>
                                                            {t.qty || 'Qty'}
                                                        </div>
                                                        <input className="field-input" type="number" min="1" value={item.quantity} onChange={e => updateItem(idx, 'quantity', e.target.value)} />
                                                    </div>
                                                    <div className="field">
                                                        <div className="field-label">
                                                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="7" width="20" height="14" rx="2" /><path d="M16 3H8a2 2 0 00-2 2v2h12V5a2 2 0 00-2-2z" /></svg>
                                                            {t.unit || 'Unit'}
                                                        </div>
                                                        <select className="field-select" value={item.unit} onChange={e => updateItem(idx, 'unit', e.target.value.toUpperCase())}>
                                                            {['PCS', 'NOS', 'KG', 'GM', 'LTR', 'ML', 'MTR', 'CM', 'MM', 'BOX', 'BAG', 'PKT', 'ROLL', 'PAIR', 'FEET', 'SQM', 'TABLETS', 'BOTTLES', 'CANS', 'DOZEN'].map(u => <option key={u} value={u}>{u}</option>)}
                                                        </select>
                                                    </div>
                                                </div>

                                                <div className="fields-grid">
                                                    <div className="field">
                                                        <div className="field-label">
                                                            {t.price || 'Price'} (₹)
                                                        </div>
                                                        <input className="field-input" type="number" min="0" value={item.unit_price || 0} onChange={e => updateItem(idx, 'unit_price', e.target.value)} />
                                                    </div>
                                                    <div className="field">
                                                        <div className="field-label">
                                                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="1" y="4" width="22" height="16" rx="2" /><path d="M1 10h22" /></svg>
                                                            {t.gst || 'GST'} %
                                                        </div>
                                                        <select className="field-select" value={item.gst_rate} onChange={e => updateItem(idx, 'gst_rate', e.target.value)}>
                                                            {[0, 5, 12, 18, 28].map(r => <option key={r} value={r}>{r}% GST</option>)}
                                                        </select>
                                                    </div>
                                                </div>

                                                <div className="flex justify-end mt-4">
                                                    <button type="button" onClick={(e) => { e.stopPropagation(); removeItem(idx); }} className="text-red-500 text-[11px] font-bold flex items-center gap-1 opacity-80 hover:opacity-100 bg-red-50 px-3 py-1.5 rounded-lg border border-red-100">
                                                        <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 6h18M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6M10 11v6M14 11v6M9 6V4a1 1 0 011-1h4a1 1 0 011 1v2" /></svg>
                                                        Remove Item
                                                    </button>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="amount-strip" onClick={() => setExpandedItemIndex(isExpanded ? null : idx)}>
                                            <div>
                                                <div className="amount-label">{t.itemAmount || 'Item Amount'} (Incl. GST)</div>
                                                <div className="gst-note">GST: ₹{gstAmt.toFixed(2)} · Base: ₹{afterDisc.toFixed(2)}</div>
                                            </div>
                                            <div className="amount-val">₹{total.toFixed(2)}</div>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}

                        {/* Standalone Add New Item Button */}
                        <div className="flex justify-center mt-3 mb-1">
                            <button type="button" onClick={() => { addItem(); setExpandedItemIndex(selectedItems.length); }} className="flex items-center gap-2 bg-indigo-50 text-indigo-700 px-6 py-2.5 rounded-full font-bold text-sm border border-indigo-100 shadow-sm active:scale-95 transition-transform">
                                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 5v14M5 12h14" /></svg>
                                {t.addNewItem || 'Add New Item'}
                            </button>
                        </div>

                        {expandedItemIndex !== null && (
                            <div className="animate-in fade-in slide-in-from-top-4 duration-300">
                                <div style={{ fontSize: '10px', fontWeight: 700, color: 'var(--ink4)', textTransform: 'uppercase', letterSpacing: '.8px', padding: '2px 2px 0', marginTop: '6px', marginBottom: '8px' }}>
                                    {t.moreOptions || 'More Options'}
                                </div>

                                <div className="quick-actions">
                                    <div className="qa-card scanner" onClick={() => scannerInputRef.current?.focus()}>
                                        <div className="qa-icon qi-cyan">
                                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                <path d="M3 7V5a2 2 0 012-2h2M17 3h2a2 2 0 012 2v2M21 17v2a2 2 0 01-2 2h-2M7 21H5a2 2 0 01-2-2v-2" /><line x1="7" y1="12" x2="7" y2="12.01" /><line x1="10" y1="10" x2="10" y2="14" /><line x1="13" y1="9" x2="13" y2="14" /><line x1="16" y1="11" x2="16" y2="14" />
                                            </svg>
                                        </div>
                                        <div className="qa-title">{t.usbScanner || 'USB Scanner'}</div>
                                        <input ref={scannerInputRef} type="text" className="opacity-0 absolute w-0 h-0" value={scannerInput} onChange={e => setScannerInput(e.target.value)} onKeyDown={handleScannerInput} />
                                    </div>

                                    <div className="qa-card camera" onClick={() => setShowCameraScanner(true)}>
                                        <div className="qa-icon qi-purple">
                                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z" /><circle cx="12" cy="13" r="4" /></svg>
                                        </div>
                                        <div className="qa-title">Barcode Scanner</div>
                                    </div>

                                    <div className="qa-card inventory" onClick={() => setShowQuickAdd(true)}>
                                        <div className="qa-icon qi-amber">
                                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 7H4a2 2 0 00-2 2v10a2 2 0 002 2h16a2 2 0 002-2V9a2 2 0 00-2-2z" /><path d="M16 3H8a2 2 0 00-2 2v2h12V5a2 2 0 00-2-2z" /><path d="M12 12v5M9.5 14.5l2.5-2.5 2.5 2.5" /></svg>
                                        </div>
                                        <div className="qa-title">{t.inventory || 'Inventory'}</div>
                                    </div>
                                </div>
                            </div>
                        )}

                        <datalist id="product-list">
                            {safeProducts.map(p => <option key={p.id} value={p.name}>{p.price ? `₹${p.price}` : ''}</option>)}
                        </datalist>

                        <datalist id="unit-list">
                            {['PCS', 'NOS', 'KG', 'GM', 'LTR', 'ML', 'MTR', 'CM', 'MM', 'BOX', 'BAG', 'PKT', 'ROLL', 'PAIR', 'FEET', 'SQM', 'TABLETS', 'BOTTLES', 'CANS', 'DOZEN'].map(u => <option key={u} value={u} />)}
                        </datalist>
                    </div>

                    {/* Totals Summary */}
                    <div className="totals-box mb-6">
                        <div className="space-y-4">
                            <div className="flex justify-between items-center opacity-60"><span className="text-xs">{t.subtotal}</span><span className="t-val">₹{totals.subtotal.toFixed(2)}</span></div>
                            <div className="flex justify-between items-center opacity-60"><span className="text-xs">{t.discountLabel || 'Discount'}</span><span className="t-val text-green-400">- ₹{totals.discountAmt.toFixed(2)}</span></div>
                            <div className="flex justify-between items-center opacity-60"><span className="text-xs">{t.gstTotal || 'GST Total'}</span><span className="t-val">₹{totals.gst.toFixed(2)}</span></div>
                            <div className="flex justify-between items-center opacity-60"><span className="text-xs">{t.otherCharges || 'Other Charges'}</span><span className="t-val">₹{(Number(extraCharge) + Number(shippingCharge)).toFixed(2)}</span></div>
                            <div className="border-t border-white/10 pt-4 mt-2">
                                <span className="text-[10px] font-black uppercase text-indigo-300 tracking-widest block">{t.totalAmount}</span>
                                <span className="grand-total">₹{totals.grandTotal.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
                            </div>
                        </div>
                    </div>

                    {/* Extra Charges */}
                    <div className="card mb-6">
                        <div className="c-title"><div className="c-icon" style={{ background: '#fff7ed', color: '#c2410c' }}><FaTruck /></div> {t.discountShippingTitle || 'Discount & Shipping'}</div>
                        <div className="grid grid-cols-2 gap-4 mb-4">
                            <div><label className="fl">{t.discountPercentage || 'Discount (%)'}</label><input type="number" className="fi text-slate-900" value={discountPct} onChange={e => setDiscountPct(e.target.value)} /></div>
                            <div><label className="fl">{t.extraFee || 'Extra Fee (₹)'}</label><input type="number" className="fi text-slate-900" value={extraCharge} onChange={e => setExtraCharge(e.target.value)} /></div>
                        </div>
                        <div><label className="fl">{t.shippingCharge || 'Shipping (₹)'}</label><input type="number" className="fi text-slate-900" value={shippingCharge} onChange={e => setShippingCharge(e.target.value)} /></div>
                    </div>

                    {/* Payment Info */}
                    <div className="card mb-6">
                        <div className="c-title"><div className="c-icon" style={{ background: '#fef9c3', color: '#854d0e' }}><FaReceipt /></div> {t.paymentDetails || 'Payment Details'}</div>
                        <div className="pay-grid mb-6">
                            {['Cash', 'UPI', 'Bank', 'Credit'].map(m => (
                                <div key={m} className={`p-mode ${paymentMode === m ? 'active' : ''}`} onClick={() => setPaymentMode(m)}>{m}</div>
                            ))}
                        </div>
                        <div className="fg">
                            <label className="fl">Amount Received (₹)</label>
                            <input type="number" className="fi text-green-600 font-black text-lg" value={paidAmount} onChange={e => setPaidAmount(e.target.value)} placeholder="0.00" />
                        </div>
                        {totals.grandTotal > (Number(paidAmount) || 0) && (
                            <div className="p-3 bg-red-50 border border-red-100 rounded-xl text-[11px] font-bold text-red-600">⚠️ Balance Due: ₹{(totals.grandTotal - (Number(paidAmount) || 0)).toFixed(2)}</div>
                        )}
                    </div>

                    {/* Notes & Terms */}
                    <div className="card mb-6">
                        <div className="c-title"><div className="c-icon" style={{ background: '#f1f5f9', color: '#64748b' }}><FaReceipt /></div> {t.termsNotes}</div>
                        <textarea className="fi min-h-[100px] bg-slate-50 border-dashed text-slate-900" value={notes} onChange={e => setNotes(e.target.value)} placeholder="Terms & conditions or personal message..."></textarea>
                    </div>
                    {/* E-Way Bill Section */}
                    <div className="card border border-indigo-100 shadow-md mb-6">
                        <div className="c-title flex justify-between items-center cursor-pointer mb-0 pb-0 border-b-0" onClick={() => setShowEwayBill(!showEwayBill)}>
                            <div className="flex items-center"><div className="c-icon" style={{ background: '#e0e7ff', color: '#4f46e5' }}><FaTruck /></div> E-Way Bill Details</div>
                            <div>
                                <label className="oswitch pointer-events-none" style={{ margin: 0 }}>
                                    <input type="checkbox" checked={showEwayBill} readOnly />
                                    <span className="oslider"></span>
                                </label>
                            </div>
                        </div>
                        {showEwayBill && (
                            <div className="mt-4 pt-4 border-t border-slate-100">
                                <div className="flex justify-between items-center bg-indigo-50/50 p-3 rounded-lg mb-4 border border-indigo-100 border-dashed">
                                    <div>
                                        <h4 className="text-sm font-bold text-indigo-900 mb-0.5">Auto Generate from Govt Portal</h4>
                                        <p className="text-xs text-indigo-700/70 m-0">Ensure vehicle number and distance are filled before generating.</p>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={handleGenerateEwayBill}
                                        disabled={isGeneratingEWB}
                                        className={`flex items-center gap-2 px-4 py-2 rounded-lg font-semibold text-xs shadow-sm transition-all ${isGeneratingEWB ? 'bg-slate-200 text-slate-500 cursor-not-allowed' : 'bg-indigo-600 text-white hover:bg-indigo-700 hover:shadow-md'}`}
                                    >
                                        {isGeneratingEWB ? (
                                            <><span className="animate-spin inline-block w-3 h-3 border-2 border-slate-500 border-t-transparent rounded-full"></span> Generating...</>
                                        ) : (
                                            <><FaTruck className="w-3 h-3" /> Auto Generate EWB</>
                                        )}
                                    </button>
                                </div>
                                <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
                                    <div className="col-span-2 lg:col-span-1">
                                        <label className="text-xs font-semibold text-slate-600 mb-1 block">E-Way Bill Number</label>
                                        <input type="text" className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 uppercase" placeholder="12 Digit EWB No" value={ewayBill.no} onChange={e => setEwayBill({ ...ewayBill, no: e.target.value })} />
                                    </div>
                                    <div className="col-span-2 lg:col-span-1">
                                        <label className="text-xs font-semibold text-slate-600 mb-1 block">E-Way Bill Date</label>
                                        <input type="date" className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" value={ewayBill.date} onChange={e => setEwayBill({ ...ewayBill, date: e.target.value })} />
                                    </div>
                                    <div className="col-span-2 lg:col-span-1">
                                        <label className="text-xs font-semibold text-slate-600 mb-1 block">Vehicle Number</label>
                                        <input type="text" className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 uppercase" placeholder="e.g. RJ01AB1234" value={ewayBill.vehicleNo} onChange={e => setEwayBill({ ...ewayBill, vehicleNo: e.target.value.toUpperCase() })} />
                                    </div>
                                    <div>
                                        <label className="text-xs font-semibold text-slate-600 mb-1 block">Transporter Name</label>
                                        <input type="text" className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Name" value={ewayBill.transporterName} onChange={e => setEwayBill({ ...ewayBill, transporterName: e.target.value })} />
                                    </div>
                                    <div>
                                        <label className="text-xs font-semibold text-slate-600 mb-1 block">Transporter ID (GSTIN)</label>
                                        <input type="text" className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 uppercase" placeholder="GSTIN" value={ewayBill.transporterId} onChange={e => setEwayBill({ ...ewayBill, transporterId: e.target.value.toUpperCase() })} />
                                    </div>
                                    <div>
                                        <label className="text-xs font-semibold text-slate-600 mb-1 block">Distance (Km)</label>
                                        <input type="number" className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="0" value={ewayBill.distance} onChange={e => setEwayBill({ ...ewayBill, distance: e.target.value })} />
                                    </div>
                                    <div>
                                        <label className="text-xs font-semibold text-slate-600 mb-1 block">Transport Mode</label>
                                        <select className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" value={ewayBill.mode} onChange={e => setEwayBill({ ...ewayBill, mode: e.target.value })}>
                                            <option value="Road">Road</option>
                                            <option value="Rail">Rail</option>
                                            <option value="Air">Air</option>
                                            <option value="Ship">Ship</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="text-xs font-semibold text-slate-600 mb-1 block">Place of Delivery</label>
                                        <input type="text" className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="City / Place" value={ewayBill.deliveryPlace} onChange={e => setEwayBill({ ...ewayBill, deliveryPlace: e.target.value })} />
                                    </div>
                                    <div>
                                        <label className="text-xs font-semibold text-slate-600 mb-1 block">Delivery Pincode</label>
                                        <input type="text" className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="6 Digit PIN" maxLength={6} value={ewayBill.deliveryPincode} onChange={e => setEwayBill({ ...ewayBill, deliveryPincode: e.target.value.replace(/\D/g, '') })} />
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                {/* Right Column */}
                <div className="right-col pb-24">

                    {/* PDF Size Preview */}
                    <div className="card mb-6">
                        <div
                            className="flex justify-between items-center cursor-pointer pb-1"
                            onClick={() => {
                                setShowPrintFormat(!showPrintFormat);
                                if (!showPrintFormat) {
                                    setTimeout(() => {
                                        document.getElementById('pdf-live-demo')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                                    }, 100);
                                }
                            }}
                        >
                            <div className="c-title mb-0" style={{ borderBottom: 'none', paddingBottom: 0 }}>
                                <div className="c-icon" style={{ background: '#e0e7ff', color: '#4f46e5' }}><FaFileInvoice /></div>
                                Print Format
                                <span className="ml-2 text-[10px] bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded-full font-bold">{selectedPdfSize}</span>
                            </div>
                            <div className={`p-1 rounded-full bg-slate-50 text-slate-400 text-xs transition-transform ${showPrintFormat ? 'rotate-180' : ''}`}>
                                ▼
                            </div>
                        </div>

                        {showPrintFormat && (
                            <div className="animate-in slide-in-from-top-2 duration-200 border-t border-slate-100 pt-3 mt-2">
                                <div className="grid grid-cols-3 gap-2 mb-2">
                                    {[
                                        { id: 'A4', name: 'A4', icon: '📄' },
                                        { id: 'A5', name: 'A5', icon: '📝' },
                                        { id: 'THERMAL', name: 'Receipt', icon: '🖨️' },
                                    ].map((size) => (
                                        <button
                                            key={size.id}
                                            type="button"
                                            onClick={() => {
                                                setSelectedPdfSize(size.id);
                                                setTimeout(() => {
                                                    document.getElementById('pdf-live-demo')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                                                }, 100);
                                            }}
                                            className={`flex flex-col items-center justify-center gap-1 p-2 rounded-xl border-2 transition-all ${selectedPdfSize === size.id
                                                ? 'border-indigo-500 bg-indigo-50 text-indigo-700 shadow-sm'
                                                : 'border-slate-100 text-slate-500 hover:border-slate-200 hover:bg-slate-50'
                                                }`}
                                        >
                                            <span className="text-xl">{size.icon}</span>
                                            <span className="text-[10px] font-bold uppercase">{size.name}</span>
                                        </button>
                                    ))}
                                </div>

                                {/* Live Demo Graphic */}
                                <div id="pdf-live-demo" className="mt-4 p-4 bg-slate-100 rounded-xl border border-slate-300 flex justify-center items-center overflow-hidden relative shadow-inner" style={{ minHeight: '220px' }}>
                                    {selectedPdfSize === 'A4' && (
                                        <div className="bg-white shadow-lg border border-slate-200 flex flex-col relative" style={{ width: '140px', height: '198px', padding: '10px' }}>
                                            {/* Header */}
                                            <div className="flex justify-between items-start mb-2 border-b border-slate-100 pb-2">
                                                <div>
                                                    <div className="text-[6px] font-black text-slate-800">{businessProfile?.name || 'Your Business'}</div>
                                                    <div className="text-[4px] text-slate-500">{businessProfile?.phone || 'Phone Number'}</div>
                                                </div>
                                                <div className="text-[5px] font-bold text-indigo-600 border border-indigo-200 px-1 rounded">{docType === 'QUOTATION' ? 'ESTIMATE' : 'TAX INVOICE'}</div>
                                            </div>
                                            {/* Bill To */}
                                            <div className="mb-2">
                                                <div className="text-[4px] text-slate-400">BILL TO</div>
                                                <div className="text-[5px] font-bold text-slate-700">{selectedCustomer?.name || newCustName || 'Customer Name'}</div>
                                            </div>
                                            {/* Table */}
                                            <div className="border border-slate-200 rounded-sm overflow-hidden mb-2">
                                                <div className="bg-slate-100 flex text-[4px] font-bold p-1 text-slate-700">
                                                    <div className="flex-1">Item</div>
                                                    <div className="w-4 text-center">Qty</div>
                                                    <div className="w-8 text-right">Amt</div>
                                                </div>
                                                {(selectedItems.length ? selectedItems.slice(0, 2) : [{ product_name: 'Sample Item', quantity: 1, unit_price: 100 }]).map((it, i) => (
                                                    <div key={i} className="flex text-[4.5px] p-1 border-t border-slate-100 text-slate-600">
                                                        <div className="flex-1 truncate">{it.product_name || 'Item Name'}</div>
                                                        <div className="w-4 text-center">{it.quantity}</div>
                                                        <div className="w-8 text-right">{(Number(it.quantity || 1) * Number(it.unit_price || 0)).toFixed(0)}</div>
                                                    </div>
                                                ))}
                                            </div>
                                            {/* Footer */}
                                            <div className="mt-auto flex justify-between items-end border-t border-slate-100 pt-1">
                                                <div className="h-6 w-6 border border-slate-200 bg-slate-50 flex items-center justify-center text-[3px] text-slate-400">UPI QR</div>
                                                <div className="text-right">
                                                    <div className="flex justify-between gap-2 text-[3.5px] text-slate-400"><span className="text-right">Total:</span> <span>₹{totals.grandTotal > 0 ? totals.grandTotal.toFixed(0) : '100'}</span></div>
                                                    <div className="flex justify-between gap-2 text-[3.5px] text-slate-500"><span className="text-right">Prev Bal:</span> <span>₹{(() => { const pBal = (!customerId && newCustName) ? Number(newCustOb || 0) : getCustomerBalance(customerId); return pBal.toFixed(0); })()}</span></div>
                                                    <div className="flex justify-between gap-2 text-[4.5px] font-black text-slate-800 mt-0.5 border-t border-slate-100 pt-0.5"><span className="text-right">Net Bal:</span> <span>₹{(() => { const pBal = (!customerId && newCustName) ? Number(newCustOb || 0) : getCustomerBalance(customerId); const cBal = Math.max(totals.grandTotal - Number(paidAmount || 0), 0); return (pBal + cBal).toFixed(0); })()}</span></div>
                                                </div>
                                            </div>
                                        </div>
                                    )}

                                    {selectedPdfSize === 'A5' && (
                                        <div className="bg-white shadow-lg border border-slate-200 flex flex-col relative" style={{ width: '140px', height: '99px', padding: '8px' }}>
                                            {/* Header */}
                                            <div className="flex justify-between items-center mb-1">
                                                <div className="text-[5.5px] font-black text-slate-800">{businessProfile?.name || 'Your Business'}</div>
                                                <div className="text-[4px] font-bold text-indigo-600">{docType === 'QUOTATION' ? 'ESTIMATE' : 'INVOICE'}</div>
                                            </div>
                                            {/* Bill To */}
                                            <div className="mb-1">
                                                <div className="text-[4.5px] font-bold text-slate-700">To: {selectedCustomer?.name || newCustName || 'Customer'}</div>
                                            </div>
                                            {/* Table */}
                                            <div className="border border-slate-200 rounded-sm overflow-hidden mb-1">
                                                <div className="bg-slate-100 flex text-[3.5px] font-bold px-1 py-0.5 text-slate-700">
                                                    <div className="flex-1">Item Name</div>
                                                    <div className="w-6 text-right">Amt</div>
                                                </div>
                                                {(selectedItems.length ? selectedItems.slice(0, 1) : [{ product_name: 'Sample Item', quantity: 1, unit_price: 100 }]).map((it, i) => (
                                                    <div key={i} className="flex text-[4px] px-1 py-0.5 border-t border-slate-100 text-slate-600">
                                                        <div className="flex-1 truncate">{it.product_name || 'Item Name'} x{it.quantity}</div>
                                                        <div className="w-6 text-right">{(Number(it.quantity || 1) * Number(it.unit_price || 0)).toFixed(0)}</div>
                                                    </div>
                                                ))}
                                            </div>
                                            {/* Footer */}
                                            <div className="mt-auto flex justify-between items-end border-t border-slate-100 pt-1">
                                                <div className="h-5 w-5 border border-slate-200 bg-slate-50 flex items-center justify-center text-[3px] text-slate-400">QR</div>
                                                <div className="text-right">
                                                    <div className="flex justify-between gap-1 text-[3.5px] text-slate-500"><span className="text-right">Total:</span> <span>₹{totals.grandTotal > 0 ? totals.grandTotal.toFixed(0) : '100'}</span></div>
                                                    <div className="flex justify-between gap-1 text-[3.5px] text-slate-500"><span className="text-right">Prev:</span> <span>₹{(() => { const pBal = (!customerId && newCustName) ? Number(newCustOb || 0) : getCustomerBalance(customerId); return pBal.toFixed(0); })()}</span></div>
                                                    <div className="text-[5.5px] font-black text-slate-800 mt-0.5 border-t border-slate-100 pt-0.5">₹{(() => { const pBal = (!customerId && newCustName) ? Number(newCustOb || 0) : getCustomerBalance(customerId); const cBal = Math.max(totals.grandTotal - Number(paidAmount || 0), 0); return (pBal + cBal).toFixed(0); })()}</div>
                                                </div>
                                            </div>
                                        </div>
                                    )}

                                    {selectedPdfSize === 'THERMAL' && (
                                        <div className="bg-white shadow-sm border border-slate-300 flex flex-col relative" style={{ width: '80px', minHeight: '160px', padding: '10px 6px', borderBottom: '2px dashed #cbd5e1' }}>
                                            {/* Header */}
                                            <div className="text-center mb-1">
                                                <div className="text-[6px] font-black text-slate-800">{businessProfile?.name || 'Your Business'}</div>
                                                <div className="text-[4px] text-slate-500">Ph: {businessProfile?.phone || 'Phone'}</div>
                                            </div>
                                            <div className="text-center text-[5px] font-bold border-y border-dashed border-slate-300 py-1 mb-1 text-slate-700">
                                                {docType === 'QUOTATION' ? 'ESTIMATE' : 'TAX INVOICE'}
                                            </div>
                                            <div className="text-[4px] mb-1 font-bold text-slate-600">To: {selectedCustomer?.name || newCustName || 'Customer'}</div>
                                            {/* Items */}
                                            <div className="border-b border-dashed border-slate-300 pb-1 mb-1">
                                                <div className="flex justify-between text-[4px] font-bold text-slate-700 mb-0.5"><span>Item</span><span>Amt</span></div>
                                                {(selectedItems.length ? selectedItems.slice(0, 3) : [{ product_name: 'Sample Item', quantity: 1, unit_price: 100 }]).map((it, i) => (
                                                    <div key={i} className="flex justify-between text-[4px] mt-0.5 text-slate-600">
                                                        <span className="truncate w-10">{it.product_name || 'Item Name'} x{it.quantity}</span>
                                                        <span>{(Number(it.quantity || 1) * Number(it.unit_price || 0)).toFixed(0)}</span>
                                                    </div>
                                                ))}
                                            </div>
                                            {/* Total */}
                                            <div className="flex justify-between text-[4px] font-bold text-slate-700">
                                                <span>TOTAL</span>
                                                <span>₹{totals.grandTotal > 0 ? totals.grandTotal.toFixed(0) : '100'}</span>
                                            </div>
                                            <div className="flex justify-between text-[4px] text-slate-500">
                                                <span>PREV</span>
                                                <span>₹{(() => { const pBal = (!customerId && newCustName) ? Number(newCustOb || 0) : getCustomerBalance(customerId); return pBal.toFixed(0); })()}</span>
                                            </div>
                                            <div className="flex justify-between text-[5px] font-black border-t border-dashed border-slate-300 pt-0.5 mt-0.5 mb-2 text-slate-800">
                                                <span>NET</span>
                                                <span>₹{(() => { const pBal = (!customerId && newCustName) ? Number(newCustOb || 0) : getCustomerBalance(customerId); const cBal = Math.max(totals.grandTotal - Number(paidAmount || 0), 0); return (pBal + cBal).toFixed(0); })()}</span>
                                            </div>
                                            <div className="mt-auto text-center">
                                                <div className="h-8 w-8 border border-slate-200 bg-slate-50 mx-auto flex items-center justify-center text-[4px] text-slate-400 mb-1">UPI QR</div>
                                                <div className="text-[4px] text-slate-500">Thank You!</div>
                                            </div>
                                        </div>
                                    )}
                                </div>
                                <div className="text-center mt-2 text-[10px] text-slate-400 font-medium">
                                    {selectedPdfSize === 'A4' && 'Standard Print (210 x 297mm)'}
                                    {selectedPdfSize === 'A5' && 'Half-Size Print (148 x 210mm)'}
                                    {selectedPdfSize === 'THERMAL' && 'Receipt Printer (80mm width)'}
                                </div>
                            </div>
                        )}
                    </div>


                    {/* Advanced Options */}
                    <div className="card mb-6">
                        <div className="c-title"><div className="c-icon" style={{ background: '#fef2f2', color: '#ef4444' }}>⚙️</div> Options</div>

                        <div className="opt-row">
                            <div className="opt-info"><span className="opt-lbl">Show GST Breakup</span><span className="opt-sub">CGST / SGST alag-alag</span></div>
                            <label className="oswitch"><input type="checkbox" checked={options.showGstBreakup} onChange={e => setOptions({ ...options, showGstBreakup: e.target.checked })} /><span className="oslider"></span></label>
                        </div>

                        <div className="opt-row">
                            <div className="opt-info"><span className="opt-lbl">WhatsApp Share</span><span className="opt-sub">Save hote hi auto-share</span></div>
                            <label className="oswitch"><input type="checkbox" checked={options.whatsappShare} onChange={e => setOptions({ ...options, whatsappShare: e.target.checked })} /><span className="oslider"></span></label>
                        </div>

                        <div className="opt-row">
                            <div className="opt-info"><span className="opt-lbl">E-Invoice (IRN)</span><span className="opt-sub">Auto generate karo</span></div>
                            <label className="oswitch"><input type="checkbox" checked={options.eInvoice} onChange={e => setOptions({ ...options, eInvoice: e.target.checked })} /><span className="oslider"></span></label>
                        </div>

                        <div className="opt-row">
                            <div className="opt-info"><span className="opt-lbl">Email Invoice</span><span className="opt-sub">Customer ko email bhejo</span></div>
                            <label className="oswitch"><input type="checkbox" checked={options.emailInvoice} onChange={e => setOptions({ ...options, emailInvoice: e.target.checked })} /><span className="oslider"></span></label>
                        </div>

                        <div className="opt-row">
                            <div className="opt-info"><span className="opt-lbl">Recurring</span><span className="opt-sub">Monthly auto-generate</span></div>
                            <label className="oswitch"><input type="checkbox" checked={options.recurring} onChange={e => setOptions({ ...options, recurring: e.target.checked })} /><span className="oslider"></span></label>
                        </div>
                    </div>

                    <button type="button" className={`desktop-save-btn bb-save w-full justify-center transition-all duration-500 mt-2 ${aiHighlight === 'totals' ? 'animate-bounce shadow-[0_0_25px_rgba(16,185,129,0.8)]' : ''}`} onClick={handleSubmit} disabled={isSubmitting} style={{ padding: '16px', fontSize: '16px', position: 'sticky', bottom: '20px', zIndex: 50, boxShadow: '0 10px 30px rgba(15, 23, 42, 0.25)' }}>
                        {isSubmitting ? <span className="animate-spin h-5 w-5 border-2 border-white rounded-full mr-2"></span> : <FaSave className="text-xl" />}
                        {isSubmitting ? 'Saving...' : editInvoiceId ? 'Update Invoice' : 'Save Invoice'}
                    </button>

                </div>
            </form>

            <div className={`bottom-bar transition-all duration-500 ${aiHighlight === 'totals' ? 'ring-4 ring-emerald-500 shadow-[0_0_40px_rgba(16,185,129,0.6)] scale-[1.02] bg-emerald-50/50' : ''}`}>
                <div className="flex flex-col">
                    <div className="gt-label">GRAND TOTAL</div>
                    <div className="gt-amt">₹{totals.grandTotal.toFixed(2)}</div>
                </div>
                <button type="button" className={`bb-save transition-all ${aiHighlight === 'totals' ? 'animate-bounce shadow-[0_0_25px_rgba(16,185,129,0.8)]' : ''}`} onClick={handleSubmit} disabled={isSubmitting}>
                    {isSubmitting ? <span className="animate-spin h-4 w-4 border-2 border-white rounded-full mr-2"></span> : <FaSave className="text-lg" />}
                    {isSubmitting ? 'Saving...' : editInvoiceId ? 'Update Invoice' : 'Save Invoice'}
                </button>
            </div>

            {/* Quick Add Panel - Voice + Type */}
            {showQuickAdd && typeof document !== 'undefined' && createPortal(
                <div className="fixed inset-0 z-[99999] invoice-theme-wrapper flex items-end md:items-center justify-center p-0 md:p-6">
                    <div className="scrim absolute inset-0" onClick={() => setShowQuickAdd(false)}></div>
                    <div className="sheet relative z-20 w-full md:max-w-lg md:mx-auto animate-in slide-in-from-bottom" onClick={e => e.stopPropagation()}>
                        <div className="sheet-handle"></div>
                        <div className="sheet-head">
                            <div className="sheet-icon"><svg viewBox="0 0 24 24" fill="none" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round"><path d="M13 2 4 14h6l-1 8 9-12h-6l1-8z" /></svg></div>
                            <div>
                                <div className="sheet-title">Quick add product</div>
                                <div className="sheet-sub">{isListening ? '🎙️ Listening...' : 'Type karein ya voice se add karein'}</div>
                            </div>
                            <div className="sheet-close" onClick={() => setShowQuickAdd(false)}><svg viewBox="0 0 24 24" fill="none" strokeWidth="2"><path d="M18 6 6 18M6 6l12 12" /></svg></div>
                        </div>

                        <div className="sheet-search">
                            <svg className="search-icon" viewBox="0 0 24 24" fill="none" strokeWidth="2"><circle cx="11" cy="11" r="7" /><path d="m21 21-4.3-4.3" /></svg>
                            <input
                                autoFocus
                                type="text"
                                value={quickSearch}
                                onChange={e => setQuickSearch(e.target.value)}
                                onKeyDown={e => { if (e.key === 'Enter' && quickSearch.trim()) { quickAddProduct(quickSearch.trim(), quickQty); setShowQuickAdd(false); } }}
                                placeholder="Product ka naam likhein"
                            />
                            <div className="qty-chip">
                                <input type="number" min="1" value={quickQty} onChange={e => setQuickQty(Number(e.target.value) || 1)} className="w-8 bg-transparent border-none outline-none text-center p-0 m-0 text-inherit" />
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" /><path d="M19 10v2a7 7 0 0 1-14 0v-2M12 19v4" /></svg>
                            </div>
                        </div>

                        <div className="sheet-list">
                            {(useStore.getState().products || [])
                                .filter((p: any) => p?.id && p?.name && p?.status !== 'INACTIVE')
                                .filter((p: any) => !quickSearch || p.name.toLowerCase().includes(quickSearch.toLowerCase()))
                                .slice(0, 10)
                                .map((p: any) => (
                                    <div key={p.id} className="prod-row" onClick={() => { quickAddProduct(p.name, quickQty); setShowQuickAdd(false); }}>
                                        <div className="prod-main">
                                            <div className="prod-name">{p.name}</div>
                                            <div className="prod-meta">
                                                <span className="prod-price">₹{p.price}</span>
                                                <span className="prod-dot"></span>
                                                <span className="prod-unit">{p.unit || 'PCS'}</span>
                                                <span className={`gst-badge ${p.gst_rate === 0 ? 'zero' : ''}`}>GST {p.gst_rate || 0}%</span>
                                            </div>
                                        </div>
                                        <button type="button" className="prod-add" aria-label="Add" onClick={(e) => { e.stopPropagation(); quickAddProduct(p.name, quickQty); setShowQuickAdd(false); }}>
                                            <svg viewBox="0 0 24 24" fill="none" strokeWidth="2.4"><path d="M12 5v14M5 12h14" /></svg>
                                        </button>
                                    </div>
                                ))}
                            {quickSearch && (useStore.getState().products || []).filter((p: any) => p?.name?.toLowerCase().includes(quickSearch.toLowerCase())).length === 0 && (
                                <div className="text-center text-slate-400 py-6 text-sm">No product found for "{quickSearch}"</div>
                            )}
                        </div>

                        <div className="sheet-footer">
                            <button type="button" className="btn-primary" onClick={() => { if (quickSearch.trim()) { quickAddProduct(quickSearch.trim(), quickQty); setShowQuickAdd(false); } }}>
                                <svg viewBox="0 0 24 24" fill="none" strokeWidth="2.3"><path d="M20 6 9 17l-5-5" /></svg>Add product
                            </button>
                        </div>
                    </div>
                </div>,
                document.body
            )}

            {/* Quick Add Modal, AI Scanning Portal, etc. */}
            {isScanning && (
                <div className="fixed inset-0 bg-slate-900/95 backdrop-blur-2xl z-[200] flex flex-col items-center justify-center text-white">
                    <div className="relative w-64 h-80 border-2 border-indigo-400/50 rounded-3xl mb-10 overflow-hidden shadow-[0_0_80px_rgba(91,94,244,0.3)]">
                        <div className="absolute top-0 left-0 w-full h-1 bg-indigo-400 animate-[scan_3s_linear_infinite]"></div>
                    </div>
                    <h2 className="text-2xl font-black italic">AI MAGIC SCAN™ {scanProgress}%</h2>
                    <p className="text-[10px] text-slate-500 mt-2 uppercase tracking-[5px]">Synthesizing Data Vectors</p>
                    <style jsx>{` @keyframes scan { 0% { top: 0; } 100% { top: 100%; } } `}</style>
                </div>
            )}

            {showCustomerModal && (
                <div className="qap-backdrop">
                    <div className="qap-sheet">
                        <div className="qap-header">
                            <div className="qap-handle"></div>
                            <div className="qap-title-row">
                                <div className="qap-icon-wrap">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
                                        <circle cx="12" cy="7" r="4" />
                                        <path d="M12 11v2M16 13l-4 2-4-2" />
                                    </svg>
                                </div>
                                <div className="qap-titles">
                                    <div className="qap-title">{t.newCustomerSheetTitle || 'Add New Customer'}</div>
                                    <div className="qap-sub">{t.newCustomerSheetSubtitle || 'Fill customer details and save'}</div>
                                </div>
                                <button type="button" className="qap-close" onClick={() => setShowCustomerModal(false)}>
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M18 6L6 18M6 6l12 12" /></svg>
                                </button>
                            </div>
                            <div className="qap-steps">
                                <div className="qap-step-dot done"></div>
                                <div className="qap-step-dot active"></div>
                                <div className="qap-step-dot todo"></div>
                            </div>
                        </div>

                        <div className="qap-body no-scrollbar">
                            <div className="qap-phone-suggest" onClick={() => toast('Phone book access feature coming soon', { icon: '📱' })}>
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M17 2H7a2 2 0 00-2 2v16a2 2 0 002 2h10a2 2 0 002-2V4a2 2 0 00-2-2z" />
                                    <path d="M12 18h.01" />
                                    <path d="M9 7h6M9 11h4" />
                                </svg>
                                <div>
                                    <div className="qap-phone-suggest-text">{t.phoneBookPrompt || '📱 Select from Phone Book'}</div>
                                    <div className="qap-phone-suggest-sub">{t.phoneBookSub || 'Pick name and number directly from contacts'}</div>
                                </div>
                            </div>

                            <div className="qap-sec-label">{t.recentCustomers || 'Recent Customers'}</div>
                            <div className="qap-recent-chips">
                                {safeCustomers.slice(0, 6).map((c: any, i: number) => {
                                    const colors = [
                                        'linear-gradient(135deg,#4f46e5,#7c3aed)',
                                        'linear-gradient(135deg,#10b981,#059669)',
                                        'linear-gradient(135deg,#f59e0b,#d97706)',
                                        'linear-gradient(135deg,#ef4444,#dc2626)'
                                    ];
                                    const chipDue = getCustomerBalance(c.id);
                                    return (
                                        <div key={c.id} className="qap-recent-chip" onClick={() => {
                                            prefillModalFromCustomer(c);
                                            toast.success(`${c.name} selected${chipDue > 0 ? ` • Pending: ₹${chipDue.toLocaleString('en-IN')}` : ''}`);
                                        }}>
                                            <div className="qap-chip-av" style={{ background: colors[i % colors.length] }}>{c.name[0]?.toUpperCase()}</div>
                                            <span className="qap-chip-name">{c.name.split(' ')[0]}</span>
                                            {chipDue > 0 && (
                                                <span style={{ fontSize: 10, fontWeight: 800, color: '#dc2626', background: '#fee2e2', padding: '1px 6px', borderRadius: 99 }}>
                                                    ₹{chipDue.toLocaleString('en-IN')}
                                                </span>
                                            )}
                                        </div>
                                    );
                                })}
                            </div>

                            {(() => {
                                const qName = newCustName.trim().toLowerCase();
                                const qPhone = newCustPhone.replace(/\D/g, '').slice(-10);
                                const matchedExisting = editingModalCustId
                                    ? safeCustomers.find((c: any) => c.id === editingModalCustId)
                                    : (qName || qPhone.length === 10)
                                        ? safeCustomers.find((c: any) =>
                                            (qPhone.length === 10 && (c.phone || '').replace(/\D/g, '').slice(-10) === qPhone) ||
                                            (qName && c.name.trim().toLowerCase() === qName)
                                        )
                                        : null;
                                if (!matchedExisting) return null;
                                const existingDue = getCustomerBalance(matchedExisting.id);
                                return (
                                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, padding: '10px 12px', marginBottom: 14, borderRadius: 12, background: existingDue > 0 ? '#fef2f2' : '#eef2ff', border: `1.5px solid ${existingDue > 0 ? '#fecaca' : '#c7d2fe'}` }}>
                                        <div style={{ minWidth: 0 }}>
                                            <div style={{ fontSize: 12, fontWeight: 800, color: '#0f172a' }}>{matchedExisting.name}</div>
                                            <div style={{ fontSize: 11, fontWeight: 700, color: existingDue > 0 ? '#dc2626' : '#4f46e5' }}>
                                                {existingDue > 0 ? `Pending Amount: ₹${existingDue.toLocaleString('en-IN')} due` : 'Existing Customer (₹0 pending)'}
                                            </div>
                                        </div>
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setCustomerId(matchedExisting.id);
                                                setNewCustName(matchedExisting.name);
                                                setShowCustomerModal(false);
                                                resetModalCustomerFields();
                                                toast.success(`✓ ${matchedExisting.name} selected`);
                                            }}
                                            style={{ background: '#4f46e5', color: '#fff', border: 'none', borderRadius: 8, padding: '7px 12px', fontSize: 11, fontWeight: 800, cursor: 'pointer', flexShrink: 0 }}
                                        >
                                            Select
                                        </button>
                                    </div>
                                );
                            })()}

                            <div className="qap-sec-label">{t.requiredInfo || 'Required Information'}</div>

                            <div className={`qap-field ${newCustName.length >= 2 ? 'valid filled' : (newCustName.length > 0 ? 'error' : '')}`}>
                                <div className="qap-field-icon" style={{ background: newCustName.length >= 2 ? '' : 'var(--indigo-lt)' }}>
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>
                                </div>
                                <div className="qap-field-inner">
                                    <span className="qap-field-lbl">{t.nameLabel || 'Name'} <span className="req">*</span></span>
                                    <input type="text" placeholder={t.nameLabel || 'Name'} value={newCustName} onChange={e => {
                                        const val = e.target.value;
                                        setNewCustName(val);
                                        if (editingModalCustId) {
                                            const ed = safeCustomers.find((c: any) => c.id === editingModalCustId);
                                            if (ed && ed.name.trim().toLowerCase() !== val.trim().toLowerCase()) {
                                                setEditingModalCustId(null);
                                            }
                                        }
                                    }} />
                                </div>
                                <div className="qap-field-check">
                                    <svg viewBox="0 0 12 12" fill="none"><path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
                                </div>
                            </div>
                            <div className="qap-field-err" style={{ display: (newCustName.length > 0 && newCustName.length < 2) ? 'block' : 'none' }}>⚠ {t.nameLabel || 'Name'} required</div>

                            <div className={`qap-field ${newCustPhone.length === 10 ? 'valid filled' : (newCustPhone.length > 0 ? 'error' : '')}`}>
                                <div className="qap-field-icon">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.8 19.79 19.79 0 012 1.18 2 2 0 014 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 14z" /></svg>
                                </div>
                                <div className="qap-field-inner">
                                    <span className="qap-field-lbl">{t.phoneNumberLabel || 'Phone Number'} <span className="qap-opt-tag">{t.optional || 'Optional'}</span></span>
                                    <input type="tel" placeholder="10 digit mobile number" value={newCustPhone} maxLength={10} onChange={e => setNewCustPhone(e.target.value.replace(/\D/g, ''))} />
                                </div>
                                <div className="qap-field-check">
                                    <svg viewBox="0 0 12 12" fill="none"><path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
                                </div>
                            </div>
                            <div className="qap-field-err" style={{ display: (newCustPhone.length > 0 && newCustPhone.length < 10) ? 'block' : 'none' }}>⚠ Invalid phone</div>

                            <div className="qap-row-2">
                                <div className="qap-field" style={{ marginBottom: 0 }}>
                                    <div className="qap-field-icon">
                                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="7" width="20" height="14" rx="2" /><path d="M16 3H8a2 2 0 00-2 2v2h12V5a2 2 0 00-2-2z" /></svg>
                                    </div>
                                    <div className="qap-field-inner">
                                        <span className="qap-field-lbl">{t.typeLabel || 'Type'}</span>
                                        <select value={newCustType} onChange={e => setNewCustType(e.target.value)}>
                                            <option value="Grahak">Customer</option>
                                            <option value="Supplier">Supplier</option>
                                            <option value="Dono">Both</option>
                                        </select>
                                    </div>
                                    <div className="qap-sel-arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6" /></svg></div>
                                </div>

                                <div className="qap-field" style={{ marginBottom: 0 }}>
                                    <div className="qap-field-icon">
                                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0118 0z" /><circle cx="12" cy="10" r="3" /></svg>
                                    </div>
                                    <div className="qap-field-inner">
                                        <span className="qap-field-lbl">{t.stateLabel || 'State'}</span>
                                        <select value={newCustState} onChange={e => setNewCustState(e.target.value)}>
                                            <option>Rajasthan</option>
                                            <option>Gujarat</option>
                                            <option>Maharashtra</option>
                                            <option>Delhi</option>
                                            <option>UP</option>
                                            <option>MP</option>
                                            <option>Punjab</option>
                                        </select>
                                    </div>
                                    <div className="qap-sel-arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6" /></svg></div>
                                </div>
                            </div>

                            <div className="qap-sec-label" style={{ marginTop: 16 }}>{t.otherInfo || 'Other Information'} <span className="qap-opt-tag">{t.optional || 'Optional'}</span></div>

                            <div className={`qap-field ${newCustGstin.length === 15 ? 'valid filled' : ''}`}>
                                <div className="qap-field-icon">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="1" y="4" width="22" height="16" rx="2" /><path d="M1 10h22" /></svg>
                                </div>
                                <div className="qap-field-inner">
                                    <span className="qap-field-lbl">GSTIN <span className="qap-opt-tag">{t.optional || 'Optional'}</span></span>
                                    <input type="text" placeholder="22AAAAA0000A1Z5" value={newCustGstin} maxLength={15} onChange={e => setNewCustGstin(e.target.value.toUpperCase())} style={{ textTransform: 'uppercase' }} />
                                </div>
                                <div className="qap-field-check">
                                    <svg viewBox="0 0 12 12" fill="none"><path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
                                </div>
                            </div>

                            <div className="qap-field">
                                <div className="qap-field-icon">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></svg>
                                </div>
                                <div className="qap-field-inner">
                                    <span className="qap-field-lbl">Email <span className="qap-opt-tag">{t.optional || 'Optional'}</span></span>
                                    <input type="email" placeholder="email@example.com" value={newCustEmail} onChange={e => setNewCustEmail(e.target.value)} />
                                </div>
                            </div>

                            <div className="qap-field">
                                <div className="qap-field-icon" style={{ alignSelf: 'flex-start', marginTop: 2 }}>
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" /><polyline points="9 22 9 12 15 12 15 22" /></svg>
                                </div>
                                <div className="qap-field-inner">
                                    <span className="qap-field-lbl">{t.address || 'Address'} <span className="qap-opt-tag">{t.optional || 'Optional'}</span></span>
                                    <textarea placeholder={t.address || 'Address'} value={newCustAddress} onChange={e => setNewCustAddress(e.target.value)}></textarea>
                                </div>
                            </div>

                            <div className="qap-sec-label">Credit Limit</div>
                            <div className="qap-toggle-row">
                                <div className="qap-toggle-info">
                                    <div className="qap-toggle-icon">
                                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="1" y="4" width="22" height="16" rx="2" /><path d="M1 10h22" /></svg>
                                    </div>
                                    <div>
                                        <div className="qap-toggle-text">Set Credit Limit</div>
                                        <div className="qap-toggle-sub">Maximum allowed due amount</div>
                                    </div>
                                </div>
                                <label className="qap-tswitch">
                                    <input type="checkbox" checked={showCreditLimit} onChange={e => setShowCreditLimit(e.target.checked)} />
                                    <span className="qap-tslider"></span>
                                </label>
                            </div>

                            <div className={`qap-field qap-credit-field ${showCreditLimit ? 'show' : ''}`}>
                                <div className="qap-field-icon">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="1" x2="12" y2="23" /><path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6" /></svg>
                                </div>
                                <div className="qap-field-inner">
                                    <span className="qap-field-lbl">Credit Limit (₹)</span>
                                    <input type="number" placeholder="Eg: 20000" value={newCustLimit} onChange={e => setNewCustLimit(e.target.value)} />
                                </div>
                            </div>

                            <div className="qap-field" style={{ marginBottom: 4 }}>
                                <div className="qap-field-icon">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6" /></svg>
                                </div>
                                <div className="qap-field-inner">
                                    <span className="qap-field-lbl">{t.balanceAmount || 'Opening Balance'} (₹) <span className="qap-opt-tag">{t.optional || 'Optional'}</span></span>
                                    <input type="number" placeholder="0" value={newCustOb} onChange={e => setNewCustOb(e.target.value)} />
                                </div>
                            </div>
                            <div style={{ fontSize: 11, color: '#b8bbd0', padding: '0 4px', marginBottom: 16, fontWeight: 600 }}>
                                💡 If customer has previous pending balance, enter it here
                            </div>

                        </div>

                        <div className="qap-footer">
                            <button type="button" className="qap-cancel-btn" onClick={() => setShowCustomerModal(false)}>{t.cancel || 'Cancel'}</button>
                            <button type="button" className="qap-save-btn" onClick={handleAddCustomer}>
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                                    <path d="M19 21H5a2 2 0 01-2-2V5a2 2 0 012-2h11l5 5v11a2 2 0 01-2 2z" />
                                    <path d="M17 21v-8H7v8M7 3v5h8" />
                                </svg>
                                {t.save || 'Save'}
                            </button>
                        </div>
                    </div>
                </div>
            )}

            <input ref={fileInputRef} type="file" className="hidden" accept="image/*" onChange={onFileChange} />
            {showLoginPrompt && <LoginPrompt message="Login to cloud for full safe mode sync." returnUrl="/dashboard/invoices/new" />}
            {/* HTML PREVIEW MODAL */}
            {showPreviewModal && (
                <div style={{ position: 'fixed', inset: 0, zIndex: 9999, background: '#f1f5f9', display: 'flex', flexDirection: 'column' }}>
                    <div style={{ padding: '16px 20px', background: '#0f172a', display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: '#fff', flexShrink: 0 }}>
                        <span style={{ fontWeight: 800, fontSize: '16px' }}>Invoice Preview</span>
                        <button onClick={() => setShowPreviewModal(false)} style={{ background: 'rgba(239,68,68,0.2)', border: '1px solid rgba(239,68,68,0.3)', padding: '8px 16px', borderRadius: '8px', color: '#f87171', fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}>✕ Close</button>
                    </div>

                    <div style={{ flex: 1, overflowY: 'auto', padding: '20px' }}>
                        <div style={{ background: '#fff', padding: '30px', borderRadius: '16px', maxWidth: '800px', margin: '0 auto', boxShadow: '0 10px 30px rgba(0,0,0,0.08)', fontFamily: 'Arial, sans-serif' }}>
                            <div style={{ textAlign: 'center', marginBottom: '30px', borderBottom: '2px solid #e2e8f0', paddingBottom: '20px' }}>
                                <h1 style={{ fontSize: '28px', fontWeight: 900, color: '#0f172a', margin: '0 0 5px 0', textTransform: 'uppercase' }}>{businessProfile?.name || 'Your Business Name'}</h1>
                                {businessProfile?.address && <p style={{ margin: '0', color: '#475569', fontSize: '14px' }}>{businessProfile.address}</p>}
                                {businessProfile?.phone && <p style={{ margin: '5px 0 0 0', color: '#475569', fontSize: '14px' }}>Phone: {businessProfile.phone}</p>}
                                {businessProfile?.gstin && <p style={{ margin: '5px 0 0 0', color: '#475569', fontSize: '14px', fontWeight: 'bold' }}>GSTIN: {businessProfile.gstin}</p>}
                            </div>

                            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '20px', marginBottom: '30px' }}>
                                <div style={{ flex: '1 1 200px' }}>
                                    <h3 style={{ fontSize: '12px', textTransform: 'uppercase', color: '#94a3b8', margin: '0 0 10px 0', fontWeight: 800 }}>Billed To:</h3>
                                    <h2 style={{ fontSize: '18px', color: '#0f172a', margin: '0 0 5px 0', fontWeight: 700 }}>{selectedCustomer?.name || newCustName || 'Cash Customer'}</h2>
                                    {(selectedCustomer?.phone || newCustPhone) && <p style={{ margin: '0 0 5px 0', color: '#475569', fontSize: '14px' }}>Phone: {selectedCustomer?.phone || newCustPhone}</p>}
                                    {(selectedCustomer?.address || newCustAddress) && <p style={{ margin: '0 0 5px 0', color: '#475569', fontSize: '14px' }}>{selectedCustomer?.address || newCustAddress}</p>}
                                    {(selectedCustomer?.gstin || newCustGstin) && <p style={{ margin: '5px 0 0 0', color: '#475569', fontSize: '14px' }}>GSTIN: {selectedCustomer?.gstin || newCustGstin}</p>}
                                </div>
                                <div style={{ textAlign: 'right', flex: '1 1 200px' }}>
                                    <h1 style={{ fontSize: 'clamp(18px, 5vw, 24px)', color: '#3b82f6', margin: '0 0 15px 0', fontWeight: 900, textTransform: 'uppercase' }}>{docType.replace('_', ' ')}</h1>
                                    <p style={{ margin: '0 0 5px 0', color: '#475569', fontSize: '14px' }}><strong>Invoice No:</strong> {invoiceNumber || 'Auto-generated'}</p>
                                    <p style={{ margin: '0 0 5px 0', color: '#475569', fontSize: '14px' }}><strong>Date:</strong> {invoiceDate}</p>
                                </div>
                            </div>

                            <div style={{ overflowX: 'auto', width: '100%', marginBottom: '30px' }}>
                                <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '450px' }}>
                                    <thead>
                                        <tr style={{ background: '#f8fafc', borderBottom: '2px solid #cbd5e1' }}>
                                            <th style={{ padding: '12px', textAlign: 'left', color: '#0f172a', fontSize: '13px', width: '5%' }}>#</th>
                                            <th style={{ padding: '12px', textAlign: 'left', color: '#0f172a', fontSize: '13px', width: '45%' }}>Item Description</th>
                                            <th style={{ padding: '12px', textAlign: 'center', color: '#0f172a', fontSize: '13px', width: '15%' }}>Qty</th>
                                            <th style={{ padding: '12px', textAlign: 'right', color: '#0f172a', fontSize: '13px', width: '15%' }}>Rate</th>
                                            <th style={{ padding: '12px', textAlign: 'right', color: '#0f172a', fontSize: '13px', width: '20%' }}>Amount</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {selectedItems.filter(i => i.product_name).map((item, idx) => {
                                            const qty = Number(item.quantity) || 1;
                                            const rate = Number(item.unit_price) || 0;
                                            const amt = qty * rate;
                                            return (
                                                <tr key={idx} style={{ borderBottom: '1px solid #e2e8f0' }}>
                                                    <td style={{ padding: '12px', color: '#475569', fontSize: '14px' }}>{idx + 1}</td>
                                                    <td style={{ padding: '12px', color: '#0f172a', fontSize: '14px', fontWeight: 600 }}>{item.product_name}</td>
                                                    <td style={{ padding: '12px', textAlign: 'center', color: '#475569', fontSize: '14px' }}>{qty} {item.unit}</td>
                                                    <td style={{ padding: '12px', textAlign: 'right', color: '#475569', fontSize: '14px' }}>₹{rate.toFixed(2)}</td>
                                                    <td style={{ padding: '12px', textAlign: 'right', color: '#0f172a', fontSize: '14px', fontWeight: 700 }}>₹{amt.toFixed(2)}</td>
                                                </tr>
                                            );
                                        })}
                                    </tbody>
                                </table>
                            </div>

                            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                                <div style={{ width: '300px' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid #e2e8f0', color: '#475569', fontSize: '14px' }}>
                                        <span>Subtotal:</span>
                                        <span style={{ fontWeight: 600, color: '#0f172a' }}>₹{totals.subtotal.toFixed(2)}</span>
                                    </div>
                                    {options.showGstBreakup && totals.gst > 0 && (
                                        <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid #e2e8f0', color: '#475569', fontSize: '14px' }}>
                                            <span>Tax Amount (GST):</span>
                                            <span style={{ fontWeight: 600, color: '#0f172a' }}>+ ₹{totals.gst.toFixed(2)}</span>
                                        </div>
                                    )}
                                    {Number(discountPct) > 0 && (
                                        <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid #e2e8f0', color: '#ef4444', fontSize: '14px' }}>
                                            <span>Discount ({discountPct}%):</span>
                                            <span style={{ fontWeight: 600 }}>- ₹{totals.discountAmt.toFixed(2)}</span>
                                        </div>
                                    )}
                                    {Number(extraCharge) > 0 && (
                                        <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid #e2e8f0', color: '#475569', fontSize: '14px' }}>
                                            <span>Extra Charges:</span>
                                            <span style={{ fontWeight: 600, color: '#0f172a' }}>+ ₹{Number(extraCharge).toFixed(2)}</span>
                                        </div>
                                    )}
                                    {Number(shippingCharge) > 0 && (
                                        <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid #e2e8f0', color: '#475569', fontSize: '14px' }}>
                                            <span>Shipping:</span>
                                            <span style={{ fontWeight: 600, color: '#0f172a' }}>+ ₹{Number(shippingCharge).toFixed(2)}</span>
                                        </div>
                                    )}
                                    <div style={{ display: 'flex', justifyContent: 'space-between', padding: '15px 0', color: '#0f172a', fontSize: '20px', fontWeight: 900 }}>
                                        <span>Total:</span>
                                        <span style={{ color: '#3b82f6' }}>₹{totals.grandTotal.toFixed(2)}</span>
                                    </div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid #e2e8f0', color: '#10b981', fontSize: '14px' }}>
                                        <span>Received ({paymentMode}):</span>
                                        <span style={{ fontWeight: 600 }}>- ₹{Number(paidAmount || 0).toFixed(2)}</span>
                                    </div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid #e2e8f0', color: '#475569', fontSize: '14px' }}>
                                        <span>Previous Balance:</span>
                                        <span style={{ fontWeight: 600 }}>₹{(() => {
                                            if (!customerId && newCustName) {
                                                return Number(newCustOb || 0);
                                            }
                                            return getCustomerBalance(customerId);
                                        })().toFixed(2)}</span>
                                    </div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', color: '#0f172a', fontSize: '16px', fontWeight: 800 }}>
                                        <span>Current Balance:</span>
                                        <span>₹{(() => {
                                            const pBal = !customerId && newCustName ? Number(newCustOb || 0) : getCustomerBalance(customerId);
                                            const currentInvoiceBal = Math.max(totals.grandTotal - Number(paidAmount || 0), 0);
                                            return (pBal + currentInvoiceBal).toFixed(2);
                                        })()}</span>
                                    </div>
                                </div>
                            </div>

                            {notes && (
                                <div style={{ marginTop: '30px', padding: '15px', background: '#f8fafc', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
                                    <h4 style={{ margin: '0 0 5px 0', fontSize: '12px', color: '#64748b', textTransform: 'uppercase' }}>Notes / Terms</h4>
                                    <p style={{ margin: '0', fontSize: '13px', color: '#334155', whiteSpace: 'pre-wrap' }}>{notes}</p>
                                </div>
                            )}

                            <div style={{ marginTop: '30px', textAlign: 'center' }}>
                                <button onClick={() => setShowPreviewModal(false)} style={{ background: '#0f172a', border: 'none', padding: '12px 24px', borderRadius: '12px', color: '#fff', fontWeight: 800, cursor: 'pointer', fontSize: '16px', display: 'inline-flex', alignItems: 'center', gap: '8px', boxShadow: '0 4px 10px rgba(0,0,0,0.1)' }}>
                                    ✕ Close Preview
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
            {/* Scanner Modal */}
            {showCameraScanner && (
                <BarcodeScannerModal
                    elementId="reader-invoice"
                    title="📷 Mobile Scanner"
                    subtitle="Scan Barcode or QR Code"
                    onScan={processBarcode}
                    onClose={() => setShowCameraScanner(false)}
                />
            )}
        </div>
    );
}

export default function NewInvoicePage() {
    return (
        <Suspense fallback={<div className="flex items-center justify-center h-screen w-full"><div className="animate-pulse text-indigo-500 font-black text-xl tracking-widest uppercase">Loading...</div></div>}>
            <NewInvoiceContent />
        </Suspense>
    );
}

