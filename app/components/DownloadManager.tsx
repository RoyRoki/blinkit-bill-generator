"use client";

import { useState, useCallback } from "react";
import { Bill, generateUniqueBills } from "@/app/lib/billGenerator";

interface DownloadManagerProps {
  onBillsGenerated: (bills: Bill[]) => void;
  currentBills: Bill[];
}

interface DownloadProgress {
  total: number;
  done: number;
  status: "idle" | "generating" | "downloading" | "complete" | "error";
  currentFile?: string;
}

export default function DownloadManager({ onBillsGenerated, currentBills }: DownloadManagerProps) {
  const [count, setCount] = useState(5);
  const [progress, setProgress] = useState<DownloadProgress>({ total: 0, done: 0, status: "idle" });

  const handleGenerate = useCallback(() => {
    setProgress({ total: count, done: 0, status: "generating" });
    const bills = generateUniqueBills(count);
    onBillsGenerated(bills);
    setProgress({ total: count, done: count, status: "idle" });
  }, [count, onBillsGenerated]);

  const downloadBillAsImage = useCallback(async (bill: Bill, index: number): Promise<void> => {
    const el = document.getElementById(`bill-${bill.id}`);
    if (!el) throw new Error("Bill element not found");

    // Wait for images inside the bill to fully load before capturing
    const imgs = Array.from(el.querySelectorAll("img"));
    await Promise.allSettled(
      imgs.map(
        (img) =>
          new Promise<void>((resolve) => {
            if (img.complete) { resolve(); return; }
            img.onload = () => resolve();
            img.onerror = () => resolve();
          })
      )
    );

    const html2canvas = (await import("html2canvas")).default;
    const canvas = await html2canvas(el, {
      scale: 3,
      useCORS: false,
      allowTaint: true,
      backgroundColor: "#ffffff",
      logging: false,
      imageTimeout: 10000,
    });

    // Convert to blob and use URL.createObjectURL for reliable cross-browser download
    await new Promise<void>((resolve, reject) => {
      canvas.toBlob(
        (blob) => {
          if (!blob) { reject(new Error("Canvas toBlob failed")); return; }
          const url = URL.createObjectURL(blob);
          const link = document.createElement("a");
          link.href = url;
          link.download = `blinkit-bill-${index + 1}-${bill.orderNumber}.png`;
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          setTimeout(() => URL.revokeObjectURL(url), 1000);
          resolve();
        },
        "image/png",
        1.0
      );
    });
  }, []);

  const handleDownloadAll = useCallback(async () => {
    if (currentBills.length === 0) return;
    setProgress({ total: currentBills.length, done: 0, status: "downloading" });

    for (let i = 0; i < currentBills.length; i++) {
      const bill = currentBills[i];
      setProgress((p) => ({ ...p, done: i, currentFile: `Bill ${i + 1} of ${currentBills.length}` }));
      try {
        await downloadBillAsImage(bill, i);
        await new Promise((r) => setTimeout(r, 400));
      } catch (e) {
        console.error("Download failed for bill", bill.id, e);
      }
    }

    setProgress({ total: currentBills.length, done: currentBills.length, status: "complete" });
    setTimeout(() => setProgress({ total: 0, done: 0, status: "idle" }), 2500);
  }, [currentBills, downloadBillAsImage]);

  const isDownloading = progress.status === "downloading";
  const isGenerating = progress.status === "generating";
  const pct = progress.total > 0 ? Math.round((progress.done / progress.total) * 100) : 0;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-2xl z-50">
      <div className="max-w-2xl mx-auto px-4 py-3">
        {/* Progress bar */}
        {(isDownloading || progress.status === "complete") && (
          <div className="mb-3">
            <div className="flex justify-between text-xs text-gray-500 mb-1">
              <span>
                {progress.status === "complete"
                  ? "All bills downloaded!"
                  : progress.currentFile}
              </span>
              <span>{pct}%</span>
            </div>
            <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-300 ${
                  progress.status === "complete" ? "bg-green-500" : "bg-[#F5A623]"
                }`}
                style={{ width: `${pct}%` }}
              />
            </div>
            {progress.status === "complete" && (
              <p className="text-center text-green-600 text-xs font-medium mt-1">
                ✓ {progress.total} bills saved to your device
              </p>
            )}
          </div>
        )}

        <div className="flex items-center gap-3">
          {/* Count selector */}
          <div className="flex items-center gap-2 flex-shrink-0">
            <span className="text-sm text-gray-600 font-medium">Bills:</span>
            <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
              <button
                onClick={() => setCount((c) => Math.max(1, c - 1))}
                disabled={isDownloading || isGenerating}
                className="w-8 h-8 flex items-center justify-center text-gray-600 hover:bg-gray-50 active:bg-gray-100 disabled:opacity-40 text-lg"
              >
                −
              </button>
              <span className="w-8 text-center text-sm font-semibold text-black">{count}</span>
              <button
                onClick={() => setCount((c) => Math.min(20, c + 1))}
                disabled={isDownloading || isGenerating}
                className="w-8 h-8 flex items-center justify-center text-gray-600 hover:bg-gray-50 active:bg-gray-100 disabled:opacity-40 text-lg"
              >
                +
              </button>
            </div>
            <span className="text-xs text-gray-400">(1–20)</span>
          </div>

          {/* Generate button */}
          <button
            onClick={handleGenerate}
            disabled={isDownloading || isGenerating}
            className="flex-1 h-10 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-800 text-sm font-semibold transition-all active:scale-95 disabled:opacity-40"
          >
            {isGenerating ? "Generating…" : "Generate"}
          </button>

          {/* Download button */}
          <button
            onClick={handleDownloadAll}
            disabled={isDownloading || isGenerating || currentBills.length === 0}
            className="flex-1 h-10 rounded-xl bg-[#F5A623] hover:bg-[#e0951f] text-white text-sm font-semibold transition-all active:scale-95 disabled:opacity-40 flex items-center justify-center gap-2"
          >
            {isDownloading ? (
              <>
                <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                </svg>
                <span>Downloading…</span>
              </>
            ) : (
              <>
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M5 20h14v-2H5v2zm7-18l-5 5h3v6h4v-6h3l-5-5z"/>
                </svg>
                <span>Download {currentBills.length > 0 ? `${currentBills.length}` : ""} Bills</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
