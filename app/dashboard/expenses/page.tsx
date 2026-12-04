"use client";
import React, { useState } from 'react';
import dynamic from 'next/dynamic';
import BusinessExpensesPage from './BusinessExpenses';

const PersonalExpenses = dynamic(() => import('./PersonalExpenses'), {
  loading: () => <div className="p-8 text-center text-gray-400">Loading Personal Expenses...</div>
});

export default function ExpensesWrapper() {
  const [tab, setTab] = useState<'business' | 'personal'>('business');
  const [isBusinessDetailOpen, setIsBusinessDetailOpen] = useState(false);

  const showModeToggle = !(tab === 'business' && isBusinessDetailOpen);

  return (
    <div className="w-full flex flex-col">
      <style dangerouslySetInnerHTML={{__html: `
        .expense-toggle-wrap {
          width: 100%;
          max-width: 400px;
          margin: 0 auto;
        }
        .expense-toggle {
          position: relative;
          display: grid;
          grid-template-columns: 1fr 1fr;
          background: #f8fafc;
          border: 1.5px solid #e2e8f0;
          border-radius: 12px;
          padding: 4px;
          box-shadow: 0 1px 4px rgba(15, 23, 42, 0.06);
        }
        .expense-toggle .thumb {
          position: absolute;
          top: 4px;
          bottom: 4px;
          left: 4px;
          width: calc(50% - 4px);
          border-radius: 8px;
          background: #0f172a;
          box-shadow: 0 2px 6px rgba(15, 23, 42, 0.18);
          transition: transform 0.35s cubic-bezier(0.4, 0, 0.2, 1);
          z-index: 0;
        }
        .expense-toggle.personal .thumb {
          transform: translateX(100%);
        }
        .expense-toggle button {
          position: relative;
          z-index: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          padding: 8px 10px;
          background: transparent;
          border: none;
          cursor: pointer;
          font-size: 13px;
          font-weight: 600;
          letter-spacing: 0.2px;
          color: #475569;
          border-radius: 8px;
          transition: color 0.3s ease;
          font-family: inherit;
        }
        .expense-toggle button.active {
          color: #ffffff;
          font-weight: 600;
        }
        .expense-toggle button:focus-visible {
          outline: 2px solid #f0b429;
          outline-offset: 2px;
        }
        .expense-toggle button .icon {
          width: 16px;
          height: 16px;
          flex: none;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .expense-toggle button .icon svg {
          width: 100%;
          height: 100%;
        }
        @media (min-width: 480px) {
          .expense-toggle button {
            font-size: 14px;
            padding: 10px 12px;
          }
        }
      `}} />

      {/* Tab Navigation (Exact User Design) - hidden when viewing customer ledger details */}
      {showModeToggle && (
        <div className="flex w-full justify-center items-center px-4 md:px-6 pt-2 pb-2 bg-transparent">
          <div className="expense-toggle-wrap">
            <div className={`expense-toggle ${tab === 'personal' ? 'personal' : 'business'}`}>
              <div className="thumb"></div>
              <button
                type="button"
                className={tab === 'business' ? 'active' : ''}
                onClick={() => setTab('business')}
              >
                <span className="icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="7" width="18" height="13" rx="2"></rect>
                    <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                  </svg>
                </span>
                Business Expenses
              </button>
              <button
                type="button"
                className={tab === 'personal' ? 'active' : ''}
                onClick={() => {
                  setIsBusinessDetailOpen(false);
                  setTab('personal');
                }}
              >
                <span className="icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                    <circle cx="12" cy="7" r="4"></circle>
                  </svg>
                </span>
                Personal Expenses
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Content Area */}
      <div className="flex-1 w-full">
        {tab === 'business' ? (
          <BusinessExpensesPage onDetailViewChange={setIsBusinessDetailOpen} />
        ) : (
          <PersonalExpenses />
        )}
      </div>
    </div>
  );
}
