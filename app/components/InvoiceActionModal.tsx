/* eslint-disable */
'use client';

import React, { useState } from 'react';
import Link from 'next/link';

export default function InvoiceActionModal({ 
  invoice, 
  onClose,
  onWhatsApp,
  onViewPdf,
  onDownloadPdf,
  onDelete,
  paymentAmount,
  setPaymentAmount,
  onRecordPayment,
  isSubmittingPayment,
  t = {}
}: any) {
  const [toastMsg, setToastMsg] = useState('');
  const [showToast, setShowToast] = useState(false);
  const [isPdfModalOpen, setIsPdfModalOpen] = useState(false);

  let toastTimer: any;
  const triggerToast = (msg: string) => {
    setToastMsg(msg);
    setShowToast(true);
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => setShowToast(false), 2200);
  };

  const totalAmount = Number(invoice?.total_amount || 0);
  const paidAmount = Number(invoice?.paid_amount || 0);
  const balDue = Math.max(totalAmount - paidAmount, 0);
  const isPaid = (invoice?.status || '').toLowerCase() === 'paid' || (totalAmount > 0 && balDue <= 0);
  const paidPct = Math.min((paidAmount / (totalAmount || 1)) * 100, 100);

  const formattedDate = (invoice?.invoice_date || invoice?.created_at) 
    ? new Date(invoice.invoice_date || invoice.created_at).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })
    : '';

  return (
    <div className="invoice-action-wrapper" onClick={onClose}>
      <style dangerouslySetInnerHTML={{ __html: `
        .invoice-action-wrapper {
          --bg-modal: #0f172a;
          --surface-1: #1e293b;
          --surface-2: #243247;
          --border: rgba(255, 255, 255, 0.08);
          --border-focus: rgba(99, 102, 241, 0.5);
          --text-main: #f8fafc;
          --text-muted: #94a3b8;
          --text-dim: #64748b;
          --brand-indigo: #4f46e5;
          --brand-indigo-light: #6366f1;
          --brand-green: #10b981;
          --brand-green-dark: #059669;
          --brand-wa: #25d366;
          --brand-red: #ef4444;
          --brand-amber: #f59e0b;
        }

        .invoice-action-wrapper {
          background: rgba(15, 23, 42, 0.75);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 16px;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
          color: var(--text-main);
          position: fixed;
          top: 0; left: 0; right: 0; bottom: 0;
          z-index: 9999;
          overflow-y: auto;
        }

        .invoice-action-wrapper * { box-sizing: border-box; }

        .modal-container {
          width: 100%;
          max-width: 390px;
          background: var(--bg-modal);
          border: 1px solid var(--border);
          border-radius: 20px;
          overflow: hidden;
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.6), 0 0 0 1px rgba(255, 255, 255, 0.05);
          animation: modalPop 0.22s cubic-bezier(0.16, 1, 0.3, 1);
          margin: auto;
        }

        @keyframes modalPop {
          from { transform: scale(0.96) translateY(12px); opacity: 0; }
          to { transform: scale(1) translateY(0); opacity: 1; }
        }

        /* Top Header Box - Compact & Sleek */
        .inv-summary-card {
          padding: 16px 18px 14px;
          background: linear-gradient(145deg, #1e293b 0%, #151f32 100%);
          border-bottom: 1px solid var(--border);
          position: relative;
        }

        .inv-summary-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 10px;
        }

        .inv-meta-left {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .inv-badge-num {
          font-family: 'JetBrains Mono', monospace, sans-serif;
          font-size: 13px;
          font-weight: 700;
          color: #e2e8f0;
          background: rgba(255, 255, 255, 0.06);
          padding: 3px 8px;
          border-radius: 6px;
          border: 1px solid rgba(255, 255, 255, 0.06);
        }

        .inv-date-text {
          font-size: 11.5px;
          color: var(--text-dim);
          font-weight: 500;
        }

        .close-icon-btn {
          width: 28px;
          height: 28px;
          border-radius: 50%;
          border: none;
          background: rgba(255, 255, 255, 0.08);
          color: var(--text-muted);
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: background 0.15s, color 0.15s;
        }
        .close-icon-btn:hover {
          background: rgba(255, 255, 255, 0.16);
          color: #fff;
        }

        .inv-summary-main {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
        }

        .inv-cust-info {
          max-width: 60%;
        }

        .inv-cust-name {
          font-size: 14px;
          font-weight: 700;
          color: #fff;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          margin-bottom: 2px;
        }

        .inv-cust-type {
          font-size: 11px;
          font-weight: 600;
          color: var(--text-muted);
          display: inline-block;
          background: rgba(255, 255, 255, 0.05);
          padding: 1px 7px;
          border-radius: 4px;
        }

        .inv-amount-block {
          text-align: right;
        }

        .inv-amount-label {
          font-size: 10px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: var(--text-dim);
          margin-bottom: 2px;
        }

        .inv-amount-val {
          font-size: 24px;
          font-weight: 800;
          color: #fff;
          line-height: 1.1;
          letter-spacing: -0.02em;
        }

        .status-pill-mini {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          font-size: 11px;
          font-weight: 700;
          padding: 3px 9px;
          border-radius: 999px;
          margin-top: 5px;
        }

        .status-pill-mini.due {
          background: rgba(239, 68, 68, 0.15);
          color: #fca5a5;
          border: 1px solid rgba(239, 68, 68, 0.3);
        }

        .status-pill-mini.due .dot {
          width: 5px;
          height: 5px;
          border-radius: 50%;
          background: #ef4444;
          box-shadow: 0 0 6px rgba(239, 68, 68, 0.8);
        }

        .status-pill-mini.paid {
          background: rgba(16, 185, 129, 0.15);
          color: #6ee7b7;
          border: 1px solid rgba(16, 185, 129, 0.3);
        }

        .status-pill-mini.paid .dot {
          width: 5px;
          height: 5px;
          border-radius: 50%;
          background: #10b981;
          box-shadow: 0 0 6px rgba(16, 185, 129, 0.8);
        }

        /* Body Content */
        .modal-body {
          padding: 14px 16px 16px;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        /* Primary Action Row: WhatsApp & PDF */
        .primary-actions-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 10px;
        }

        .action-btn-main {
          height: 44px;
          border-radius: 12px;
          border: none;
          font-size: 13px;
          font-weight: 700;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          transition: transform 0.12s, box-shadow 0.15s, filter 0.15s;
          color: #fff;
          padding: 0 12px;
        }

        .action-btn-main:active {
          transform: scale(0.97);
        }

        .action-btn-main.whatsapp {
          background: linear-gradient(135deg, #25d366 0%, #16a34a 100%);
          box-shadow: 0 4px 14px rgba(37, 211, 102, 0.25);
        }
        .action-btn-main.whatsapp:hover {
          filter: brightness(1.08);
        }

        .action-btn-main.pdf {
          background: linear-gradient(135deg, #4f46e5 0%, #3730a3 100%);
          box-shadow: 0 4px 14px rgba(79, 70, 229, 0.3);
        }
        .action-btn-main.pdf:hover {
          filter: brightness(1.08);
        }

        /* Secondary Actions Row: Edit, Duplicate, Delete (All in ONE row!) */
        .secondary-actions-row {
          display: grid;
          grid-template-columns: 1fr 1fr 1fr;
          gap: 8px;
        }

        .tool-btn {
          height: 40px;
          border-radius: 10px;
          border: 1px solid var(--border);
          background: var(--surface-1);
          color: var(--text-main);
          font-size: 12px;
          font-weight: 600;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          transition: background 0.15s, border-color 0.15s, transform 0.12s;
          text-decoration: none;
        }

        .tool-btn:hover {
          background: var(--surface-2);
          border-color: rgba(255, 255, 255, 0.16);
        }

        .tool-btn:active {
          transform: scale(0.96);
        }

        .tool-btn.delete {
          color: #f87171;
          background: rgba(239, 68, 68, 0.08);
          border-color: rgba(239, 68, 68, 0.2);
        }
        .tool-btn.delete:hover {
          background: rgba(239, 68, 68, 0.15);
          border-color: rgba(239, 68, 68, 0.35);
        }

        /* Record Payment Section - Compact & Clean */
        .payment-box {
          background: var(--surface-1);
          border: 1px solid var(--border);
          border-radius: 14px;
          padding: 12px 14px;
        }

        .payment-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 9px;
        }

        .payment-title-left {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 12.5px;
          font-weight: 700;
          color: var(--text-main);
        }

        .payment-due-badge {
          font-size: 11.5px;
          font-weight: 700;
          color: #fca5a5;
          background: rgba(239, 68, 68, 0.12);
          padding: 2px 8px;
          border-radius: 6px;
          border: 1px solid rgba(239, 68, 68, 0.25);
        }

        .payment-form-row {
          display: flex;
          gap: 8px;
          align-items: center;
        }

        .input-wrap {
          flex: 1;
          position: relative;
          display: flex;
          align-items: center;
        }

        .currency-prefix {
          position: absolute;
          left: 10px;
          color: var(--text-dim);
          font-weight: 700;
          font-size: 14px;
          pointer-events: none;
        }

        .payment-amount-input {
          width: 100%;
          height: 38px;
          background: #090d16;
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: 9px;
          padding: 0 10px 0 24px;
          font-size: 13.5px;
          font-weight: 600;
          color: #fff;
          outline: none;
          transition: border-color 0.15s, box-shadow 0.15s;
        }

        .payment-amount-input:focus {
          border-color: var(--brand-indigo-light);
          box-shadow: 0 0 0 2px rgba(99, 102, 241, 0.2);
        }

        .payment-amount-input::placeholder {
          color: var(--text-dim);
          font-size: 12px;
          font-weight: 500;
        }

        .save-pay-btn {
          height: 38px;
          padding: 0 16px;
          background: linear-gradient(135deg, #10b981 0%, #059669 100%);
          border: none;
          border-radius: 9px;
          color: #fff;
          font-size: 13px;
          font-weight: 700;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          flex-shrink: 0;
          transition: transform 0.12s, filter 0.15s;
          box-shadow: 0 2px 8px rgba(16, 185, 129, 0.25);
        }

        .save-pay-btn:active {
          transform: scale(0.96);
        }

        .save-pay-btn:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        /* Quick fill pill */
        .quick-fill-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-top: 8px;
          padding-top: 6px;
          border-top: 1px solid rgba(255, 255, 255, 0.04);
        }

        .quick-fill-chip {
          background: rgba(99, 102, 241, 0.1);
          border: 1px solid rgba(99, 102, 241, 0.25);
          color: #a5b4fc;
          font-size: 11px;
          font-weight: 600;
          padding: 2px 8px;
          border-radius: 6px;
          cursor: pointer;
          transition: background 0.15s;
        }
        .quick-fill-chip:hover {
          background: rgba(99, 102, 241, 0.2);
        }

        .paid-full-badge {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          padding: 10px;
          background: rgba(16, 185, 129, 0.1);
          border: 1px solid rgba(16, 185, 129, 0.2);
          border-radius: 10px;
          color: #34d399;
          font-size: 12.5px;
          font-weight: 700;
        }

        /* Dismiss button */
        .dismiss-btn {
          width: 100%;
          height: 38px;
          background: transparent;
          border: 1px solid var(--border);
          border-radius: 10px;
          color: var(--text-muted);
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
          transition: background 0.15s, color 0.15s;
        }

        .dismiss-btn:hover {
          background: rgba(255, 255, 255, 0.05);
          color: #fff;
        }

        /* Toast notification */
        .toast-pill {
          position: fixed;
          bottom: 24px;
          left: 50%;
          transform: translateX(-50%) translateY(20px);
          background: #1e293b;
          border: 1px solid rgba(255, 255, 255, 0.12);
          color: #fff;
          font-size: 12.5px;
          font-weight: 600;
          padding: 10px 18px;
          border-radius: 999px;
          opacity: 0;
          pointer-events: none;
          transition: opacity 0.2s, transform 0.2s;
          z-index: 10001;
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.5);
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .toast-pill.show {
          opacity: 1;
          transform: translateX(-50%) translateY(0);
        }

        /* Submodal for PDF View / Download Choice */
        .pdf-choice-overlay {
          position: fixed;
          inset: 0;
          background: rgba(15, 23, 42, 0.7);
          backdrop-filter: blur(4px);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 16px;
          z-index: 10000;
          opacity: 0;
          pointer-events: none;
          transition: opacity 0.2s;
        }
        .pdf-choice-overlay.show {
          opacity: 1;
          pointer-events: auto;
        }

        .pdf-choice-card {
          width: 100%;
          max-width: 320px;
          background: #1e293b;
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 18px;
          padding: 20px;
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.5);
        }

        .pdf-choice-title {
          font-size: 16px;
          font-weight: 700;
          color: #fff;
          margin: 0 0 4px 0;
        }

        .pdf-choice-sub {
          font-size: 12px;
          color: var(--text-muted);
          margin: 0 0 16px 0;
        }

        .pdf-option-btn {
          width: 100%;
          padding: 12px 14px;
          border-radius: 11px;
          border: 1px solid var(--border);
          background: rgba(255, 255, 255, 0.04);
          color: #fff;
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 8px;
          transition: background 0.15s, border-color 0.15s;
        }
        .pdf-option-btn:hover {
          background: rgba(255, 255, 255, 0.09);
          border-color: rgba(255, 255, 255, 0.18);
        }

        .pdf-option-icon {
          width: 32px;
          height: 32px;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .pdf-option-btn.view .pdf-option-icon {
          background: rgba(245, 158, 11, 0.15);
          color: #fbbf24;
        }

        .pdf-option-btn.download .pdf-option-icon {
          background: rgba(99, 102, 241, 0.2);
          color: #818cf8;
        }
      `}} />

      <div className="modal-container" onClick={(e) => e.stopPropagation()}>
        {/* 1. Sleek Compact Header */}
        <div className="inv-summary-card">
          <div className="inv-summary-top">
            <div className="inv-meta-left">
              <span className="inv-badge-num">{invoice?.invoice_number ? '#' + invoice.invoice_number : '#INV'}</span>
              {formattedDate && <span className="inv-date-text">{formattedDate}</span>}
            </div>
            <button className="close-icon-btn" onClick={onClose} title="Close">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
            </button>
          </div>

          <div className="inv-summary-main">
            <div className="inv-cust-info">
              <div className="inv-cust-name">{invoice?.customer?.name || 'Cash Sale'}</div>
              <span className="inv-cust-type">
                {invoice?.type === 'QUOTATION' ? (t.quotation || 'Quotation') : (invoice?.customer?.name ? (t.customer || 'Customer') : (t.cashSale || 'Cash Sale'))}
              </span>
            </div>

            <div className="inv-amount-block">
              <div className="inv-amount-label">{t.totalAmount || 'Total'}</div>
              <div className="inv-amount-val">₹{totalAmount.toLocaleString('en-IN', { maximumFractionDigits: 2 })}</div>
              <div className={`status-pill-mini ${isPaid ? 'paid' : 'due'}`}>
                <span className="dot"></span>
                {isPaid ? (t.paidInFull || 'Paid') : `Due: ₹${balDue.toLocaleString('en-IN', { maximumFractionDigits: 2 })}`}
              </div>
            </div>
          </div>
        </div>

        {/* 2. Modal Body */}
        <div className="modal-body">
          {/* Main Action Row: WhatsApp & PDF (View/Download) */}
          <div className="primary-actions-row">
            <button 
              className="action-btn-main whatsapp" 
              onClick={(e) => onWhatsApp ? onWhatsApp(e) : triggerToast(t.openingWhatsApp || 'WhatsApp opening…')}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 3.4z" />
                <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0zm5 0a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0zM9.5 13.5c.5 1 1.5 1.5 2.5 1.5s2-.5 2.5-1.5" />
              </svg>
              <span>{t.whatsappShare || 'WhatsApp'}</span>
            </button>

            <button 
              className="action-btn-main pdf" 
              onClick={() => setIsPdfModalOpen(true)}
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="16" y1="13" x2="8" y2="13" />
                <line x1="16" y1="17" x2="8" y2="17" />
                <polyline points="10 9 9 9 8 9" />
              </svg>
              <span>{t.pdfViewDownload || 'PDF (View / Save)'}</span>
            </button>
          </div>

          {/* Secondary Actions in ONE Row: Edit | Duplicate | Delete (E-Way Bill removed!) */}
          <div className="secondary-actions-row">
            <Link 
              href={invoice?.id ? `/dashboard/invoices/new?editId=${invoice.id}` : '#'} 
              style={{ textDecoration: 'none', display: 'contents' }}
            >
              <button className="tool-btn" title="Edit">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                  <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                </svg>
                <span>{t.editInvoice || 'Edit'}</span>
              </button>
            </Link>

            <Link 
              href={invoice?.id ? `/dashboard/invoices/new?duplicateId=${invoice.id}` : '#'} 
              style={{ textDecoration: 'none', display: 'contents' }}
            >
              <button className="tool-btn" title="Duplicate">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="9" y="9" width="13" height="13" rx="2" />
                  <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                </svg>
                <span>{t.duplicateInvoice || 'Duplicate'}</span>
              </button>
            </Link>

            <button 
              className="tool-btn delete" 
              onClick={() => onDelete ? onDelete() : triggerToast(t.deleteInvoice || 'Delete Invoice')} 
              title="Delete"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="3 6 5 6 21 6" />
                <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                <path d="M10 11v6" />
                <path d="M14 11v6" />
              </svg>
              <span>{t.deleteInvoice || 'Delete'}</span>
            </button>
          </div>

          {/* 3. Record Payment Section - Compact & Modern */}
          <div className="payment-box">
            {isPaid ? (
              <div className="paid-full-badge">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg>
                <span>{t.paidInFull || 'Full Payment Received'} (₹{totalAmount.toLocaleString('en-IN', { maximumFractionDigits: 2 })})</span>
              </div>
            ) : (
              <>
                <div className="payment-header">
                  <div className="payment-title-left">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="1" y="4" width="22" height="16" rx="2" />
                      <line x1="1" y1="10" x2="23" y2="10" />
                    </svg>
                    <span>{t.recordPayment || 'Record Payment'}</span>
                  </div>
                  <span className="payment-due-badge">Due: ₹{balDue.toLocaleString('en-IN', { maximumFractionDigits: 2 })}</span>
                </div>

                <div className="payment-form-row">
                  <div className="input-wrap">
                    <span className="currency-prefix">₹</span>
                    <input 
                      className="payment-amount-input" 
                      type="number" 
                      placeholder={t.amountReceivedPlaceholder || "Amount Received"}
                      value={paymentAmount || ''}
                      onChange={e => setPaymentAmount && setPaymentAmount(e.target.value)}
                      disabled={isSubmittingPayment}
                    />
                  </div>
                  <button 
                    className="save-pay-btn" 
                    onClick={onRecordPayment}
                    disabled={isSubmittingPayment || !paymentAmount || Number(paymentAmount) <= 0}
                  >
                    {isSubmittingPayment ? '...' : (t.save || 'Save')}
                  </button>
                </div>

                <div className="quick-fill-row">
                  <button 
                    type="button" 
                    className="quick-fill-chip"
                    onClick={() => setPaymentAmount && setPaymentAmount(String(balDue))}
                  >
                    ⚡ Full Due: ₹{balDue.toLocaleString('en-IN', { maximumFractionDigits: 2 })}
                  </button>
                  <span style={{ fontSize: '11px', color: '#64748b' }}>
                    {paidAmount > 0 ? `Paid: ₹${paidAmount.toLocaleString('en-IN')}` : 'No payment yet'}
                  </span>
                </div>
              </>
            )}
          </div>

          {/* 4. Close Button */}
          <button className="dismiss-btn" onClick={onClose}>
            {t.cancel || 'Close'}
          </button>
        </div>
      </div>

      {/* Choice Modal for PDF: View or Download */}
      <div 
        className={`pdf-choice-overlay ${isPdfModalOpen ? 'show' : ''}`} 
        onClick={(e) => { if (e.target === e.currentTarget) setIsPdfModalOpen(false); }}
      >
        <div className="pdf-choice-card">
          <h3 className="pdf-choice-title">{t.invoicePdf || 'Invoice PDF'}</h3>
          <p className="pdf-choice-sub">{t.pdfViewDownloadSubtitle || 'Kya aap PDF dekhna chahte hain ya download karna?'}</p>

          <button 
            className="pdf-option-btn view" 
            onClick={() => { 
              setIsPdfModalOpen(false); 
              if (onViewPdf) onViewPdf(); 
              else triggerToast(t.openingPdf || 'Opening PDF...'); 
            }}
          >
            <div className="pdf-option-icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" /></svg>
            </div>
            <div>
              <div style={{ fontWeight: 700 }}>{t.viewPdf || 'View PDF'}</div>
              <div style={{ fontSize: '11.5px', color: '#94a3b8' }}>Open & preview directly</div>
            </div>
          </button>

          <button 
            className="pdf-option-btn download" 
            onClick={() => { 
              setIsPdfModalOpen(false); 
              if (onDownloadPdf) onDownloadPdf(); 
              else triggerToast(t.downloadingPdf || 'Downloading PDF...'); 
            }}
          >
            <div className="pdf-option-icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" /></svg>
            </div>
            <div>
              <div style={{ fontWeight: 700 }}>{t.downloadPdf || 'Download PDF'}</div>
              <div style={{ fontSize: '11.5px', color: '#94a3b8' }}>Save file to phone</div>
            </div>
          </button>

          <button 
            style={{ width: '100%', marginTop: '8px', padding: '10px', background: 'transparent', border: 'none', color: '#94a3b8', fontSize: '13px', fontWeight: 600, cursor: 'pointer' }}
            onClick={() => setIsPdfModalOpen(false)}
          >
            {t.cancel || 'Cancel'}
          </button>
        </div>
      </div>

      <div className={`toast-pill ${showToast ? 'show' : ''}`}>
        <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#10b981' }}></span>
        <span>{toastMsg}</span>
      </div>
    </div>
  );
}
