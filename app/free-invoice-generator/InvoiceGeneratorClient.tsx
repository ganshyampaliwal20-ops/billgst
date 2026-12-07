'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { FaPlus, FaTrash, FaDownload, FaGooglePlay, FaMicrophone } from 'react-icons/fa';

interface LineItem {
  name: string;
  qty: number;
  price: number;
  gst: number;
}

export default function InvoiceGeneratorClient() {
  const [businessName, setBusinessName] = useState('Sharma Enterprises');
  const [businessGstin, setBusinessGstin] = useState('');
  const [businessPhone, setBusinessPhone] = useState('');
  const [customerName, setCustomerName] = useState('Cash Customer');
  const [customerPhone, setCustomerPhone] = useState('');
  const [invoiceNo, setInvoiceNo] = useState('INV-001');
  const [invoiceDate, setInvoiceDate] = useState(() => new Date().toISOString().split('T')[0]);
  const [items, setItems] = useState<LineItem[]>([
    { name: 'Sample Product / Service', qty: 1, price: 500, gst: 18 },
  ]);
  const [downloading, setDownloading] = useState(false);

  const totals = useMemo(() => {
    let subtotal = 0;
    let totalGst = 0;
    items.forEach((it) => {
      const lineSub = (Number(it.qty) || 0) * (Number(it.price) || 0);
      const lineGst = (lineSub * (Number(it.gst) || 0)) / 100;
      subtotal += lineSub;
      totalGst += lineGst;
    });
    return {
      subtotal,
      cgst: totalGst / 2,
      sgst: totalGst / 2,
      totalGst,
      grandTotal: subtotal + totalGst,
    };
  }, [items]);

  const fmt = (n: number) =>
    '₹' + new Intl.NumberFormat('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(n);

  const updateItem = (idx: number, field: keyof LineItem, value: string) => {
    setItems((prev) =>
      prev.map((it, i) =>
        i === idx
          ? {
              ...it,
              [field]: field === 'name' ? value : Math.max(0, parseFloat(value) || 0),
            }
          : it
      )
    );
  };

  const addRow = () => {
    setItems((prev) => [...prev, { name: '', qty: 1, price: 0, gst: 18 }]);
  };

  const removeRow = (idx: number) => {
    setItems((prev) => (prev.length > 1 ? prev.filter((_, i) => i !== idx) : prev));
  };

  const handleDownloadPdf = async () => {
    setDownloading(true);
    try {
      const { generateInvoicePDF } = await import('@/lib/pdf-generator');
      const invoicePayload = {
        invoice_number: invoiceNo || 'INV-001',
        invoice_date: invoiceDate,
        type: 'TAX_INVOICE',
        status: 'PAID',
        subtotal: totals.subtotal,
        cgst_amount: totals.cgst,
        sgst_amount: totals.sgst,
        igst_amount: 0,
        total_amount: totals.grandTotal,
        paid_amount: totals.grandTotal,
        customer: {
          name: customerName || 'Customer',
          phone: customerPhone,
        },
        items: items.map((it) => ({
          product_name: it.name || 'Item',
          quantity: Number(it.qty) || 1,
          unit_price: Number(it.price) || 0,
          gst_rate: Number(it.gst) || 0,
          unit: 'PCS',
        })),
      };
      const profile = {
        business_name: businessName || 'My Business',
        gstin: businessGstin,
        phone: businessPhone,
      };
      await generateInvoicePDF(invoicePayload, profile, true);
    } catch (err) {
      console.error('Free invoice PDF failed:', err);
      window.print();
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-200 shadow-lg p-5 sm:p-8 space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
          <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-500">Your Business Details</h2>
          <input
            type="text"
            value={businessName}
            onChange={(e) => setBusinessName(e.target.value)}
            placeholder="Your Shop / Business Name"
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm font-bold text-slate-900"
          />
          <div className="grid grid-cols-2 gap-2">
            <input
              type="text"
              value={businessGstin}
              onChange={(e) => setBusinessGstin(e.target.value.toUpperCase())}
              placeholder="GSTIN (Optional)"
              className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-900"
            />
            <input
              type="tel"
              value={businessPhone}
              onChange={(e) => setBusinessPhone(e.target.value)}
              placeholder="Phone (Optional)"
              className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-900"
            />
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
          <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-500">Customer & Bill Info</h2>
          <div className="grid grid-cols-2 gap-2">
            <input
              type="text"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              placeholder="Customer Name"
              className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-white text-sm font-bold text-slate-900"
            />
            <input
              type="tel"
              value={customerPhone}
              onChange={(e) => setCustomerPhone(e.target.value)}
              placeholder="WhatsApp / Mobile"
              className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-900"
            />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <input
              type="text"
              value={invoiceNo}
              onChange={(e) => setInvoiceNo(e.target.value)}
              placeholder="Invoice No."
              className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs font-bold text-slate-900"
            />
            <input
              type="date"
              value={invoiceDate}
              onChange={(e) => setInvoiceDate(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-900"
            />
          </div>
        </div>
      </div>

      {/* Items */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-500">Invoice Items</h2>
          <button
            type="button"
            onClick={addRow}
            className="inline-flex items-center gap-1.5 text-xs font-extrabold px-3 py-1.5 rounded-xl bg-indigo-50 text-indigo-700 border border-indigo-200 hover:bg-indigo-100"
          >
            <FaPlus size={10} /> Add Item
          </button>
        </div>

        <div className="space-y-2.5">
          {items.map((it, idx) => (
            <div key={idx} className="grid grid-cols-12 gap-2 items-center bg-slate-50 p-3 rounded-2xl border border-slate-200">
              <input
                type="text"
                value={it.name}
                onChange={(e) => updateItem(idx, 'name', e.target.value)}
                placeholder="Item / Product Name"
                className="col-span-12 sm:col-span-5 px-3 py-2 rounded-xl border border-slate-200 bg-white text-sm font-semibold text-slate-900"
              />
              <input
                type="number"
                min="1"
                value={it.qty}
                onChange={(e) => updateItem(idx, 'qty', e.target.value)}
                placeholder="Qty"
                className="col-span-3 sm:col-span-2 px-2.5 py-2 rounded-xl border border-slate-200 bg-white text-sm font-bold text-slate-900"
              />
              <input
                type="number"
                min="0"
                value={it.price}
                onChange={(e) => updateItem(idx, 'price', e.target.value)}
                placeholder="Price ₹"
                className="col-span-4 sm:col-span-2 px-2.5 py-2 rounded-xl border border-slate-200 bg-white text-sm font-bold text-slate-900"
              />
              <select
                value={it.gst}
                onChange={(e) => updateItem(idx, 'gst', e.target.value)}
                className="col-span-3 sm:col-span-2 px-2 py-2 rounded-xl border border-slate-200 bg-white text-xs font-bold text-slate-900"
              >
                <option value={0}>0% GST</option>
                <option value={5}>5% GST</option>
                <option value={12}>12% GST</option>
                <option value={18}>18% GST</option>
                <option value={28}>28% GST</option>
              </select>
              <button
                type="button"
                onClick={() => removeRow(idx)}
                aria-label="Remove item"
                className="col-span-2 sm:col-span-1 flex items-center justify-center py-2 text-rose-500 hover:bg-rose-50 rounded-xl"
              >
                <FaTrash size={14} />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Totals + Download CTA */}
      <div className="bg-slate-900 text-white rounded-2xl p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1.5 text-sm">
          <div className="text-slate-300">Subtotal: <strong className="text-white">{fmt(totals.subtotal)}</strong></div>
          <div className="text-slate-300">CGST + SGST: <strong className="text-emerald-300">{fmt(totals.totalGst)}</strong></div>
          <div className="text-xl sm:text-2xl font-black text-emerald-400 pt-1">
            Grand Total: {fmt(totals.grandTotal)}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <button
            type="button"
            onClick={handleDownloadPdf}
            disabled={downloading}
            className="px-5 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-sm flex items-center justify-center gap-2 transition shadow-lg disabled:opacity-60 cursor-pointer"
          >
            <FaDownload /> {downloading ? 'Generating PDF...' : 'Download Free PDF'}
          </button>
          <Link
            href="/register"
            className="px-5 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-sm flex items-center justify-center gap-2 transition"
          >
            <FaMicrophone /> Save & Voice Bill Free →
          </Link>
        </div>
      </div>

      <div className="rounded-2xl bg-indigo-50 border border-indigo-200 p-4 flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="text-xs sm:text-sm text-indigo-950 font-semibold text-center sm:text-left">
          Want automatic <strong>WhatsApp PDF sharing</strong>, <strong>previous udhaar balance on bills</strong>, and <strong>Voice AI billing</strong>?
        </div>
        <a
          href="https://play.google.com/store/apps/details?id=in.billgst.app"
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 px-4 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-extrabold inline-flex items-center gap-2 hover:bg-slate-800"
        >
          <FaGooglePlay className="text-emerald-400" /> Get BillGST App Free
        </a>
      </div>
    </div>
  );
}
