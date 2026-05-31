"use client";

import { useState, useEffect } from "react";

interface PinLockProps {
  onUnlock: () => void;
}

const CORRECT_PIN = "865345";

export default function PinLock({ onUnlock }: PinLockProps) {
  const [pin, setPin] = useState("");
  const [shake, setShake] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [locked, setLocked] = useState(false);
  const [lockTimer, setLockTimer] = useState(0);
  const [currentTime, setCurrentTime] = useState("");

  useEffect(() => {
    const update = () => {
      const now = new Date();
      let h = now.getHours();
      const m = now.getMinutes().toString().padStart(2, "0");
      const ampm = h >= 12 ? "PM" : "AM";
      h = h % 12 || 12;
      setCurrentTime(`${h}:${m} ${ampm}`);
    };
    update();
    const iv = setInterval(update, 1000);
    return () => clearInterval(iv);
  }, []);

  useEffect(() => {
    if (locked && lockTimer > 0) {
      const t = setTimeout(() => setLockTimer((s) => s - 1), 1000);
      return () => clearTimeout(t);
    }
    if (locked && lockTimer === 0) {
      setLocked(false);
      setAttempts(0);
    }
  }, [locked, lockTimer]);

  const handleDigit = (d: string) => {
    if (locked || pin.length >= 6) return;
    const next = pin + d;
    setPin(next);
    if (next.length === 6) {
      setTimeout(() => {
        if (next === CORRECT_PIN) {
          onUnlock();
        } else {
          const newAttempts = attempts + 1;
          setAttempts(newAttempts);
          setShake(true);
          setTimeout(() => {
            setPin("");
            setShake(false);
          }, 600);
          if (newAttempts >= 5) {
            setLocked(true);
            setLockTimer(30);
            setPin("");
          }
        }
      }, 100);
    }
  };

  const handleDelete = () => {
    if (!locked) setPin((p) => p.slice(0, -1));
  };

  const now = new Date();
  const dateStr = now.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="fixed inset-0 bg-gradient-to-b from-slate-900 to-slate-800 flex flex-col items-center justify-between py-12 select-none">
      {/* Status bar */}
      <div className="w-full max-w-sm px-6 flex justify-between items-center text-white text-sm">
        <span>{currentTime}</span>
        <div className="flex items-center gap-1.5">
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
            <path d="M1.5 8.5a13 13 0 0 1 21 0M5 12a10 10 0 0 1 14 0M8.5 15.5a6 6 0 0 1 7 0M12 19h.01" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round"/>
          </svg>
          <svg className="w-6 h-3" viewBox="0 0 24 12" fill="none">
            <rect x="0.5" y="0.5" width="20" height="11" rx="2" stroke="white" strokeOpacity="0.4"/>
            <rect x="1.5" y="1.5" width="16" height="9" rx="1.5" fill="white"/>
            <path d="M22 4v4a2 2 0 0 0 0-4z" fill="white" fillOpacity="0.4"/>
          </svg>
        </div>
      </div>

      {/* Clock & date */}
      <div className="flex flex-col items-center gap-2">
        <div className="text-white text-7xl font-extralight tracking-tight">
          {currentTime.split(" ")[0]}
        </div>
        <div className="text-white/70 text-lg">{dateStr}</div>
        <div className="mt-3 text-white/50 text-sm">Enter passcode</div>
      </div>

      {/* PIN dots */}
      <div className="flex flex-col items-center gap-8">
        <div className={`flex gap-5 ${shake ? "animate-shake" : ""}`}>
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className={`w-4 h-4 rounded-full border-2 transition-all duration-150 ${
                i < pin.length
                  ? "bg-white border-white scale-110"
                  : "bg-transparent border-white/50"
              }`}
            />
          ))}
        </div>

        {locked && (
          <div className="text-red-400 text-sm text-center">
            Too many attempts. Try again in {lockTimer}s
          </div>
        )}

        {!locked && attempts > 0 && attempts < 5 && (
          <div className="text-red-400 text-sm">
            Incorrect passcode ({5 - attempts} attempts left)
          </div>
        )}
      </div>

      {/* Keypad */}
      <div className="grid grid-cols-3 gap-4 w-72">
        {["1","2","3","4","5","6","7","8","9","","0","⌫"].map((k, i) => {
          if (k === "") return <div key={i} />;
          return (
            <button
              key={i}
              onClick={() => k === "⌫" ? handleDelete() : handleDigit(k)}
              disabled={locked}
              className={`
                h-16 rounded-full text-white text-xl font-light
                flex items-center justify-center
                transition-all duration-100 active:scale-95
                ${k === "⌫"
                  ? "bg-white/10 hover:bg-white/20 text-2xl"
                  : "bg-white/15 hover:bg-white/25 active:bg-white/35"
                }
                disabled:opacity-40
              `}
            >
              <span>{k}</span>
            </button>
          );
        })}
      </div>

      <div className="text-white/30 text-xs">Blinkit Bill Generator</div>
    </div>
  );
}
