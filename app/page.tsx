"use client";

import { useState, useEffect } from "react";
import PinLock from "@/app/components/PinLock";
import MainApp from "@/app/components/MainApp";

export default function Page() {
  const [unlocked, setUnlocked] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const session = sessionStorage.getItem("blinkit_unlocked");
    if (session === "1") setUnlocked(true);
  }, []);

  const handleUnlock = () => {
    sessionStorage.setItem("blinkit_unlocked", "1");
    setUnlocked(true);
  };

  if (!mounted) return null;
  if (!unlocked) return <PinLock onUnlock={handleUnlock} />;
  return <MainApp />;
}
