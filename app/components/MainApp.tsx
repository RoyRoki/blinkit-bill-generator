"use client";

import { useState, useEffect } from "react";
import { Bill, generateUniqueBills } from "@/app/lib/billGenerator";
import BillCard from "@/app/components/BillCard";
import DownloadManager from "@/app/components/DownloadManager";

export default function MainApp() {
  const [bills, setBills] = useState<Bill[]>([]);

  useEffect(() => {
    setBills(generateUniqueBills(5));
  }, []);

  return (
    <div className="min-h-screen bg-[#f4f4f4] pb-32">
      {/* Top header */}
      <div className="sticky top-0 z-40 bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-2xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-[#F5A623] rounded-lg flex items-center justify-center">
              <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor">
                <path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96C5 16.1 6.9 18 9 18h12v-2H9.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63H19c.75 0 1.41-.41 1.75-1.03l3.58-6.49A1 1 0 0023.45 5H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z"/>
              </svg>
            </div>
            <span className="text-[16px] font-bold text-black">Blinkit Bill Generator</span>
          </div>
          <span className="text-xs text-gray-400 bg-gray-100 px-2 py-1 rounded-full">
            {bills.length} bills
          </span>
        </div>
      </div>

      {/* Bills list */}
      <div className="max-w-2xl mx-auto px-4 py-6 space-y-4">
        {bills.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-gray-400">
            <svg className="w-12 h-12 mb-3 opacity-40" viewBox="0 0 24 24" fill="currentColor">
              <path d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z"/>
            </svg>
            <p className="text-sm">Generating bills…</p>
          </div>
        ) : (
          bills.map((bill, i) => (
            <div key={bill.id} className="bg-white rounded-2xl shadow-sm overflow-hidden border border-gray-100">
              {/* Bill number header */}
              <div className="px-4 py-2 bg-[#FFF8ED] border-b border-[#F5A623]/20 flex items-center justify-between">
                <span className="text-xs font-semibold text-[#F5A623]">BILL #{i + 1}</span>
                <span className="text-xs text-gray-400">{bill.orderNumber}</span>
              </div>
              <BillCard bill={bill} index={i} />
            </div>
          ))
        )}
      </div>

      <DownloadManager onBillsGenerated={setBills} currentBills={bills} />
    </div>
  );
}
