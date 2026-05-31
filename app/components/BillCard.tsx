"use client";

import { Bill } from "@/app/lib/billGenerator";

interface BillCardProps {
  bill: Bill;
  index: number;
}

function SignalBars({ level }: { level: number }) {
  return (
    <div className="flex items-end gap-[2px] h-3">
      {[1, 2, 3, 4, 5].map((b) => (
        <div
          key={b}
          className={`w-[3px] rounded-sm ${b <= level ? "bg-black" : "bg-black/25"}`}
          style={{ height: `${(b / 5) * 100}%` }}
        />
      ))}
    </div>
  );
}

function BatteryIcon({ level }: { level: number }) {
  return (
    <div className="flex items-center gap-0.5">
      <span className="text-[10px] text-black/70">{level}%</span>
      <div className="relative w-6 h-3 border border-black/40 rounded-[2px]">
        <div
          className={`absolute left-[1px] top-[1px] bottom-[1px] rounded-[1px] ${
            level > 20 ? "bg-black" : "bg-red-500"
          }`}
          style={{ width: `calc(${level}% - 2px)` }}
        />
        <div className="absolute -right-[3px] top-[3px] w-[2px] h-[4px] bg-black/40 rounded-r-[1px]" />
      </div>
    </div>
  );
}

export default function BillCard({ bill, index }: BillCardProps) {
  const fmt = (n: number) => `₹${Math.abs(n).toFixed(2)}`;

  return (
    <div
      id={`bill-${bill.id}`}
      className="bg-white w-full max-w-[360px] mx-auto font-sans text-[13px] text-black"
      style={{ fontFamily: "'Google Sans', 'Roboto', sans-serif" }}
    >
      {/* Status bar */}
      <div className="flex items-center justify-between px-4 pt-2 pb-1">
        <span className="text-[12px] font-medium">{bill.time}</span>
        <div className="flex items-center gap-2">
          {/* Location pin */}
          <svg className="w-3 h-3" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
          </svg>
          <SignalBars level={bill.signal} />
          <span className="text-[11px] font-medium">5G</span>
          <BatteryIcon level={bill.batteryLevel} />
        </div>
      </div>

      {/* App header */}
      <div className="flex items-center justify-between px-4 py-2 border-b border-gray-100">
        <button className="text-gray-500">
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <span className="text-[15px] font-bold tracking-tight text-black">blinkit</span>
        <div className="w-5" />
      </div>

      <div className="px-4 pt-4 pb-6">
        {/* Title */}
        <h1 className="text-[20px] font-bold text-black mb-1">Order summary</h1>
        <p className="text-[13px] font-semibold text-[#F5A623] mb-1">
          Arriving in {bill.arrivalMinutes} minutes
        </p>
        <p className="text-[12px] text-gray-500 mb-4">
          {bill.items.length} item{bill.items.length > 1 ? "s" : ""} in this order
        </p>

        {/* Items */}
        <div className="space-y-4 mb-5">
          {bill.items.map((item, i) => {
            const variant = item.product.variants[item.variantIndex];
            return (
              <div key={i} className="flex gap-3">
                {/* Product image */}
                <div className="w-[68px] h-[68px] flex-shrink-0 rounded-lg overflow-hidden border border-gray-100 bg-gray-50 flex items-center justify-center">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    crossOrigin="anonymous"
                    className="w-full h-full object-contain p-1"
                    onError={(e) => {
                      const t = e.currentTarget;
                      t.onerror = null;
                      t.src = `https://images.unsplash.com/photo-1542838132-92c53300491e?w=120&h=120&fit=crop`;
                    }}
                  />
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <p className="text-[13px] font-medium text-black leading-snug line-clamp-2">
                    {item.product.name}
                  </p>
                  <p className="text-[12px] text-gray-500 mt-0.5">
                    {variant.weight}
                  </p>
                  <p className="text-[12px] text-gray-500">
                    {item.qty} x ₹{variant.mrp}.00
                  </p>
                  <p className="text-[12px] text-[#0EA770] font-medium mt-0.5">
                    {variant.weight} x {item.qty}
                  </p>
                </div>

                {/* Price */}
                <div className="text-right flex-shrink-0">
                  <p className="text-[13px] font-semibold text-black">
                    ₹{item.lineTotal}.00
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bill details */}
        <div className="border-t border-gray-100 pt-4">
          <h2 className="text-[14px] font-bold text-black mb-3">Bill details</h2>

          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-gray-600">MRP</span>
              <span className="font-medium">₹{bill.mrpTotal}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#E53935]">Product discount</span>
              <span className="text-[#E53935] font-medium">-₹{bill.productDiscount}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Item total</span>
              <span className="font-medium">₹{bill.itemTotal}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#E53935]">Extra 40% OFF (Grocery)</span>
              <span className="text-[#E53935] font-medium">-₹{bill.extraDiscount}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Handling charge</span>
              <span className="font-medium">+₹{bill.handlingCharge}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Delivery charges</span>
              <span className="font-medium text-[#0EA770]">FREE</span>
            </div>
          </div>

          {/* Total */}
          <div className="flex justify-between items-center mt-4 pt-3 border-t border-gray-200">
            <span className="text-[15px] font-bold text-black">Bill total</span>
            <span className="text-[16px] font-bold text-black">₹{bill.billTotal}.00</span>
          </div>
        </div>

        {/* Savings badge */}
        <div className="mt-4 flex items-center gap-2 bg-[#F0FBF6] rounded-lg px-3 py-2">
          <svg className="w-4 h-4 text-[#0EA770] flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
            <path d="M17 12h-5v5h5v-5zM16 1v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2h-1V1h-2zm3 18H5V8h14v11z"/>
          </svg>
          <span className="text-[12px] font-semibold text-[#0EA770]">
            You saved ₹{bill.savedAmount}.00 on this order
          </span>
        </div>
      </div>
    </div>
  );
}
