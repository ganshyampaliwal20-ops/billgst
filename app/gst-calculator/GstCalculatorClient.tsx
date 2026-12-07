'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { FaCalculator, FaCopy, FaCheck, FaFileInvoice, FaGooglePlay } from 'react-icons/fa';

const RATES = [0, 3, 5, 12, 18, 28];

export default function GstCalculatorClient() {
  const [amount, setAmount] = useState<string>('1000');
  const [gstRate, setGstRate] = useState<number>(18);
  const [mode, setMode] = useState<'exclusive' | 'inclusive'>('exclusive');
  const [supplyType, setSupplyType] = useState<'intra' | 'inter'>('intra');
  const [copied, setCopied] = useState(false);

  const result = useMemo(() => {
    const val = Math.max(0, parseFloat(amount) || 0);
    let baseAmount = 0;
    let totalGst = 0;
    let totalAmount = 0;

    if (mode === 'exclusive') {
      baseAmount = val;
      totalGst = (val * gstRate) / 100;
      totalAmount = val + totalGst;
    } else {
      totalAmount = val;
      baseAmount = val / (1 + gstRate / 100);
      totalGst = totalAmount - baseAmount;
    }

    const cgst = supplyType === 'intra' ? totalGst / 2 : 0;
    const sgst = supplyType === 'intra' ? totalGst / 2 : 0;
    const igst = supplyType === 'inter' ? totalGst : 0;

    return {
      baseAmount,
      totalGst,
      totalAmount,
      cgst,
      sgst,
      igst,
    };
  }, [amount, gstRate, mode, supplyType]);

  const fmt = (n: number) =>
    '₹' + new Intl.NumberFormat('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(n);

  const handleCopy = () => {
    const taxLines =
      supplyType === 'intra'
        ? `CGST (${gstRate / 2}%): ${fmt(result.cgst)}\nSGST (${gstRate / 2}%): ${fmt(result.sgst)}`
        : `IGST (${gstRate}%): ${fmt(result.igst)}`;
    const summary = `GST Calculation (${mode === 'exclusive' ? 'GST Exclusive' : 'GST Inclusive'})\nBase Amount: ${fmt(result.baseAmount)}\n${taxLines}\nTotal GST: ${fmt(result.totalGst)}\nTotal Amount: ${fmt(result.totalAmount)}\n\nCalculated free via BillGST.in`;
    navigator.clipboard?.writeText(summary).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-200 shadow-lg p-5 sm:p-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
        {/* Controls */}
        <div className="space-y-5">
          <div>
            <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-2">
              Calculation Type
            </label>
            <div className="grid grid-cols-2 gap-2 bg-slate-100 p-1.5 rounded-2xl">
              <button
                type="button"
                onClick={() => setMode('exclusive')}
                className={`py-2.5 px-3 rounded-xl text-xs sm:text-sm font-bold transition ${
                  mode === 'exclusive' ? 'bg-slate-900 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                GST Exclusive (+ GST)
              </button>
              <button
                type="button"
                onClick={() => setMode('inclusive')}
                className={`py-2.5 px-3 rounded-xl text-xs sm:text-sm font-bold transition ${
                  mode === 'inclusive' ? 'bg-slate-900 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                GST Inclusive (Included)
              </button>
            </div>
          </div>

          <div>
            <label htmlFor="gst-amount" className="block text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-2">
              {mode === 'exclusive' ? 'Net Amount (Without GST) ₹' : 'Total Amount (With GST) ₹'}
            </label>
            <input
              id="gst-amount"
              type="number"
              min="0"
              step="any"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="Enter amount (e.g. 1000)"
              className="w-full px-4 py-3.5 rounded-2xl border-2 border-slate-200 focus:border-indigo-600 outline-none text-lg font-extrabold text-slate-900 bg-slate-50"
            />
          </div>

          <div>
            <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-2">
              GST Tax Slab (%)
            </label>
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
              {RATES.map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setGstRate(r)}
                  className={`py-2.5 rounded-xl font-extrabold text-sm border transition ${
                    gstRate === r
                      ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-indigo-300'
                  }`}
                >
                  {r}%
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-2">
              Supply Type
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setSupplyType('intra')}
                className={`py-2.5 px-3 rounded-xl text-xs sm:text-sm font-bold border transition ${
                  supplyType === 'intra'
                    ? 'bg-indigo-50 text-indigo-700 border-indigo-400'
                    : 'bg-white text-slate-600 border-slate-200'
                }`}
              >
                Same State (CGST + SGST)
              </button>
              <button
                type="button"
                onClick={() => setSupplyType('inter')}
                className={`py-2.5 px-3 rounded-xl text-xs sm:text-sm font-bold border transition ${
                  supplyType === 'inter'
                    ? 'bg-indigo-50 text-indigo-700 border-indigo-400'
                    : 'bg-white text-slate-600 border-slate-200'
                }`}
              >
                Other State (IGST)
              </button>
            </div>
          </div>
        </div>

        {/* Result Card */}
        <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-7 flex flex-col justify-between gap-6">
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-emerald-400">
                <FaCalculator /> Live GST Breakup
              </span>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 transition"
              >
                {copied ? <FaCheck className="text-emerald-400" /> : <FaCopy />}
                {copied ? 'Copied!' : 'Copy'}
              </button>
            </div>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between items-center py-2 border-b border-white/10">
                <span className="text-slate-300">Actual Base Amount</span>
                <span className="font-bold text-base">{fmt(result.baseAmount)}</span>
              </div>

              {supplyType === 'intra' ? (
                <>
                  <div className="flex justify-between items-center py-2 border-b border-white/10">
                    <span className="text-slate-300">CGST ({gstRate / 2}%)</span>
                    <span className="font-bold text-emerald-300">{fmt(result.cgst)}</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-white/10">
                    <span className="text-slate-300">SGST ({gstRate / 2}%)</span>
                    <span className="font-bold text-emerald-300">{fmt(result.sgst)}</span>
                  </div>
                </>
              ) : (
                <div className="flex justify-between items-center py-2 border-b border-white/10">
                  <span className="text-slate-300">IGST ({gstRate}%)</span>
                  <span className="font-bold text-emerald-300">{fmt(result.igst)}</span>
                </div>
              )}

              <div className="flex justify-between items-center py-2 border-b border-white/10">
                <span className="text-slate-300">Total GST Amount ({gstRate}%)</span>
                <span className="font-extrabold text-amber-300">{fmt(result.totalGst)}</span>
              </div>

              <div className="flex justify-between items-center pt-3">
                <span className="text-base font-bold text-white">Grand Total</span>
                <span className="text-2xl sm:text-3xl font-black text-emerald-400">{fmt(result.totalAmount)}</span>
              </div>
            </div>
          </div>

          <div className="space-y-2.5 pt-2">
            <Link
              href="/free-invoice-generator"
              className="w-full py-3.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-extrabold text-sm flex items-center justify-center gap-2 transition shadow-lg"
            >
              <FaFileInvoice /> Make Free GST Invoice PDF Now
            </Link>
            <a
              href="https://play.google.com/store/apps/details?id=in.billgst.app"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 px-4 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition border border-white/15"
            >
              <FaGooglePlay className="text-emerald-400" /> Download BillGST Android App (Free)
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
