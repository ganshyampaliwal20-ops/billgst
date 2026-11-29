import { Filesystem } from '@capacitor/filesystem';
import { Share } from '@capacitor/share';
import { FileOpener } from '@capacitor-community/file-opener';
import { LocalNotifications } from '@capacitor/local-notifications';
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import React from 'react';
import { toast } from 'react-hot-toast';

export function cn(...inputs) {
    return twMerge(clsx(inputs));
}

export const generateInvoiceNumber = () => {
    const date = new Date();
    const year = date.getFullYear().toString().slice(-2);
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
    return `INV-${year}${month}-${random}`;
};

export const formatDate = (date) => {
    if (!date) return '';
    const d = new Date(date);
    return d.toLocaleDateString('en-IN');
};

export const formatDateTime = (date) => {
    if (!date) return '';
    const d = new Date(date);
    return d.toLocaleString('en-IN');
};

export const debounce = (func, wait) => {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
};

export const formatCurrency = (amount) => {
    if (amount === undefined || amount === null || isNaN(amount)) return '₹0';
    return '₹' + new Intl.NumberFormat('en-IN', {
        maximumFractionDigits: 2
    }).format(amount);
};

export const formatCompactNumber = (number) => {
    if (number === undefined || number === null) return '₹0';

    const absNumber = Math.abs(number);
    let formatted = '';

    if (absNumber >= 10000000) {
        formatted = (number / 10000000).toFixed(2) + ' Cr';
    } else if (absNumber >= 100000) {
        formatted = (number / 100000).toFixed(2) + ' Lk';
    } else if (absNumber >= 1000) {
        formatted = (number / 1000).toFixed(1) + ' K';
    } else {
        formatted = number.toLocaleString('en-IN');
    }

    return '₹' + formatted;
};

export const optimizeImage = (file, maxWidth = 800, maxHeight = 800, quality = 0.7) => {
    return new Promise((resolve, reject) => {
        if (!file || !file.type.startsWith('image/')) {
            reject(new Error('Kripya valid image file select karein.'));
            return;
        }

        const img = new Image();
        const url = URL.createObjectURL(file);
        
        img.onload = () => {
            URL.revokeObjectURL(url); // Clean up memory
            const canvas = document.createElement('canvas');
            let width = img.width;
            let height = img.height;

            if (width > height) {
                if (width > maxWidth) {
                    height *= maxWidth / width;
                    width = maxWidth;
                }
            } else {
                if (height > maxHeight) {
                    width *= maxHeight / height;
                    height = maxHeight;
                }
            }

            canvas.width = width;
            canvas.height = height;
            const ctx = canvas.getContext('2d');
            if (!ctx) {
                reject(new Error('Canvas context could not be created'));
                return;
            }
            ctx.drawImage(img, 0, 0, width, height);
            
            try {
                const dataUrl = canvas.toDataURL('image/jpeg', quality);
                resolve(dataUrl);
            } catch (err) {
                reject(err);
            }
        };

        img.onerror = () => {
            URL.revokeObjectURL(url);
            reject(new Error('Image load karne mein error aaya. File corrupt ho sakti hai.'));
        };

        img.src = url;
    });
};

export const isNativeApp = () => {
    return typeof window !== 'undefined' && window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform();
};

export const getNativePlugin = (pluginName) => {
    if (isNativeApp() && window.Capacitor.Plugins) {
        return window.Capacitor.Plugins[pluginName];
    }
    return null;
};

// Unified File Downloader & Sharer for Web + Native Android
export const downloadAndShareFile = async (base64Data, fileName, mimeType = 'application/pdf', action = 'view', windowRef = null) => {
    if (typeof window === 'undefined') return;

    if (isNativeApp()) {
        // Using statically imported Capacitor plugins directly for reliability
        
        if (Filesystem) {
            try {
                // Save to DOCUMENTS for permanent storage
                const savedFile = await Filesystem.writeFile({
                    path: fileName,
                    data: base64Data,
                    directory: 'DOCUMENTS',
                });
                
                // Removed background cache clearer to prevent race conditions with FileOpener
                
                // Create file in CACHE for View/Share
                const uniqueFileName = `${Date.now()}_${fileName.replace(/[^a-zA-Z0-9.\-_]/g, '_')}`;
                const tempFile = await Filesystem.writeFile({
                    path: uniqueFileName,
                    data: base64Data,
                    directory: 'CACHE',
                });
                          // Only show download notification if action is download/save (prevent confusion on 'view')
                if (action === 'download' || action === 'save') {
                    if (LocalNotifications) {
                        LocalNotifications.requestPermissions().then(() => {
                            LocalNotifications.schedule({
                                notifications: [{
                                    title: '📥 File Downloaded',
                                    body: `${fileName} saved to Documents folder.`,
                                    id: Math.floor(Math.random() * 2000000000),
                                    schedule: { at: new Date(Date.now() + 500) },
                                    extra: { filePath: savedFile.uri, fileName: fileName, mimeType: mimeType }
                                }]
                            });
                        }).catch(notifErr => console.warn('LocalNotifications schedule error:', notifErr));
                    }
                }
  
                if (action === 'share') {
                    if (Share) {
                        try { await Share.share({ title: fileName, url: tempFile.uri, dialogTitle: 'Share File' }); } catch(e){}
                    }
                } else if (action === 'view' || action === 'download' || action === 'save') {
                    if (FileOpener) {
                        try { await FileOpener.open({ filePath: tempFile.uri, contentType: mimeType, openWithDefault: true }); } catch (e) {}
                    } else if (Share) {
                        // Fallback to share if FileOpener is missing
                        try { await Share.share({ title: fileName, url: tempFile.uri, dialogTitle: 'Open PDF' }); } catch(e){}
                    }
                }
                return true;
                return true;
            } catch (e) {
                console.error('Native File save error', e);
            }
        }
    }

    // Web Fallback
    try {
        const byteCharacters = atob(base64Data);
        const byteNumbers = new Array(byteCharacters.length);
        for (let i = 0; i < byteCharacters.length; i++) {
            byteNumbers[i] = byteCharacters.charCodeAt(i);
        }
        const byteArray = new Uint8Array(byteNumbers);
        const blob = new Blob([byteArray], { type: mimeType });
        const file = new File([blob], fileName, { type: mimeType });

        const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
        
        // On Mobile Web, 'view' or 'share' should open the Native Share Sheet because mobile browsers cannot view PDFs inline
        if (isMobile && (action === 'view' || action === 'share') && navigator.canShare && navigator.canShare({ files: [file] })) {
            if (windowRef) {
                try { windowRef.close(); } catch(e){}
            }
            try {
                await navigator.share({
                    files: [file],
                    title: fileName,
                    text: action === 'view' ? 'View PDF' : 'Here is your file'
                });
                return true;
            } catch (err) {
                // Ignore AbortError if user cancelled share sheet
            }
        }

        const url = URL.createObjectURL(blob);
        
        if (action === 'view') {
            if (windowRef) {
                // Desktop Web: Navigate the provided window
                windowRef.location.href = url;
            } else {
                if (isMobile) {
                    // Mobile fallback if share failed (downloads it)
                    const a = document.createElement('a');
                    a.href = url;
                    a.download = fileName;
                    document.body.appendChild(a);
                    a.click();
                    document.body.removeChild(a);
                } else {
                    const uniqueTarget = '_blank_' + Date.now();
                    const newWindow = window.open(url, uniqueTarget);
                    if (!newWindow) {
                        const a = document.createElement('a');
                        a.href = url;
                        a.download = fileName;
                        a.click();
                    }
                }
            }
            setTimeout(() => URL.revokeObjectURL(url), 60000);
            return true;
        }

        const a = document.createElement('a');
        a.href = url;
        a.download = fileName;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);

        toast.success((t) => React.createElement(
            'div',
            { style: { display: 'flex', alignItems: 'center', gap: '10px' } },
            React.createElement('span', null, 'File Downloaded'),
            React.createElement(
                'button',
                {
                    onClick: () => { window.open(url, '_blank'); toast.dismiss(t.id); },
                    style: { background: '#4f46e5', color: 'white', border: 'none', padding: '6px 12px', borderRadius: '4px', cursor: 'pointer', fontSize: '12px', fontWeight: 'bold' }
                },
                'View'
            )
        ), { duration: 8000, position: 'top-center' });

        setTimeout(() => URL.revokeObjectURL(url), 60000);

        // 1. Android / Web System Notification (via ServiceWorker for Mobile Chrome & TWA)
        if (typeof window !== 'undefined' && 'Notification' in window) {
            (async () => {
                try {
                    let permission = Notification.permission;
                    if (permission === 'default') {
                        permission = await Notification.requestPermission();
                    }
                    if (permission === 'granted') {
                        if ('serviceWorker' in navigator) {
                            try {
                                const reg = await navigator.serviceWorker.ready;
                                if (reg && reg.showNotification) {
                                    await reg.showNotification('📥 File Downloaded', {
                                        body: `${fileName} saved to your phone.`,
                                        icon: '/icon.png',
                                        badge: '/icon.png',
                                        tag: 'dl-' + fileName,
                                        vibrate: [200, 100, 200]
                                    });
                                    return;
                                }
                            } catch (swErr) {}
                        }
                        try {
                            new Notification('📥 File Downloaded', {
                                body: `${fileName} saved to your phone.`,
                                icon: '/icon.png'
                            });
                        } catch (e) {}
                    }
                } catch (nErr) {}
            })();
        }

        // 2. Open Android Native Share / Chooser so file is immediately accessible
        if (navigator.canShare && navigator.canShare({ files: [file] })) {
            try {
                await navigator.share({
                    files: [file],
                    title: fileName,
                    text: 'BillGST Download: ' + fileName
                });
            } catch (shareErr) {}
        }

        return true;
    } catch (e) {
        console.error('Web download error', e);
        return false;
    }
};

export const resolvePreviousBalance = (invoice) => {
    let prevBal = Number(invoice?.previous_balance || 0);
    if (prevBal > 0) return prevBal;

    if (typeof window !== 'undefined') {
        try {
            const storeModule = require('./store');
            const state = storeModule?.useStore?.getState?.();
            if (state) {
                const safeInvs = state.invoices || [];
                const custId = invoice?.customer?.id || invoice?.customer_id;
                const custPhone = (invoice?.customer?.phone || '').replace(/\D/g, '');
                const custName = (invoice?.customer?.name || '').trim().toLowerCase();

                if (custId || (custPhone && custPhone.length >= 10) || (custName && custName !== 'cash sale')) {
                    const cust = (state.customers || []).find((c) =>
                        (custId && c.id === custId) ||
                        (custPhone && custPhone.length >= 10 && (c.phone || '').replace(/\D/g, '') === custPhone) ||
                        (custName && custName !== 'cash sale' && (c.name || '').trim().toLowerCase() === custName)
                    );
                    let calculatedBal = Number(cust?.opening_balance || invoice?.customer?.opening_balance || 0);
                    const otherInvoices = safeInvs.filter((i) => {
                        if (i.id === invoice?.id) return false;
                        if (invoice?.invoice_number && i.invoice_number === invoice.invoice_number) return false;
                        const iStatus = (i.status || '').toUpperCase();
                        if (iStatus === 'PAID') return false;
                        const iType = (i.type || 'TAX_INVOICE').toUpperCase();
                        if (['QUOTATION', 'DELIVERY_CHALLAN', 'PROFORMA_INVOICE', 'E_WAY_BILL'].includes(iType)) return false;

                        const iCustId = i.customer?.id || i.customer_id;
                        const iPhone = (i.customer?.phone || '').replace(/\D/g, '');
                        const iName = (i.customer?.name || '').trim().toLowerCase();

                        if (custId && iCustId && custId === iCustId) return true;
                        if (custPhone && custPhone.length >= 10 && iPhone && custPhone === iPhone) return true;
                        if (custName && custName !== 'cash sale' && iName === custName) return true;
                        return false;
                    });
                    otherInvoices.forEach((i) => {
                        calculatedBal += Math.max(Number(i.total_amount || 0) - Number(i.paid_amount || 0), 0);
                    });
                    if (calculatedBal > 0) {
                        return calculatedBal;
                    }
                }
            }
        } catch (e) {
            // Ignore fallback error
        }
    }
    return prevBal;
};
