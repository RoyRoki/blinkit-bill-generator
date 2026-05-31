import { PRODUCTS, Product } from "@/app/data/products";

export interface BillItem {
  product: Product;
  variantIndex: number;
  qty: number;
  mrp: number;
  lineTotal: number;
}

export interface Bill {
  id: string;
  orderNumber: string;
  items: BillItem[];
  mrpTotal: number;
  productDiscount: number;
  itemTotal: number;
  extraDiscount: number;
  handlingCharge: number;
  deliveryCharge: number;
  billTotal: number;
  savedAmount: number;
  arrivalMinutes: number;
  timestamp: Date;
  batteryLevel: number;
  time: string;
  signal: number;
}

function seededRandom(seed: number) {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) & 0xffffffff;
    return (s >>> 0) / 0xffffffff;
  };
}

function randomInt(rand: () => number, min: number, max: number) {
  return Math.floor(rand() * (max - min + 1)) + min;
}

function pickRandom<T>(rand: () => number, arr: T[]): T {
  return arr[Math.floor(rand() * arr.length)];
}

function shuffle<T>(rand: () => number, arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function padZero(n: number) {
  return n.toString().padStart(2, "0");
}

function formatTime(date: Date) {
  let h = date.getHours();
  const m = padZero(date.getMinutes());
  const ampm = h >= 12 ? "PM" : "AM";
  h = h % 12 || 12;
  return `${h}:${m} ${ampm}`;
}

export function generateBill(seed?: number): Bill {
  const effectiveSeed = seed ?? Math.floor(Math.random() * 1_000_000_000);
  const rand = seededRandom(effectiveSeed);

  // Pick 2–5 unique products
  const count = randomInt(rand, 2, 5);
  const shuffled = shuffle(rand, PRODUCTS);
  const picked = shuffled.slice(0, count);

  const items: BillItem[] = picked.map((product) => {
    const variantIndex = randomInt(rand, 0, product.variants.length - 1);
    const variant = product.variants[variantIndex];
    const qty = randomInt(rand, 1, 3);
    const mrp = variant.mrp;
    return {
      product,
      variantIndex,
      qty,
      mrp,
      lineTotal: mrp * qty,
    };
  });

  const mrpTotal = items.reduce((s, i) => s + i.lineTotal, 0);

  // Product discount: 5–20% of mrpTotal
  const discountPct = randomInt(rand, 5, 20);
  const productDiscount = Math.round(mrpTotal * discountPct / 100);
  const itemTotal = mrpTotal - productDiscount;

  // Extra 40% OFF (Grocery) — applied on itemTotal, 30–50% range
  const extraPct = randomInt(rand, 30, 50);
  const extraDiscount = Math.round(itemTotal * extraPct / 100);

  const handlingCharge = 5;
  const deliveryCharge = 0; // FREE

  const billTotal = itemTotal - extraDiscount + handlingCharge + deliveryCharge;
  const savedAmount = productDiscount + extraDiscount;

  // Time: random within last 24h
  const now = new Date();
  const offsetMs = randomInt(rand, 0, 86400) * 1000;
  const timestamp = new Date(now.getTime() - offsetMs);
  const time = formatTime(timestamp);

  const batteryLevel = randomInt(rand, 20, 90);
  const signal = randomInt(rand, 3, 5);
  const arrivalMinutes = randomInt(rand, 8, 35);

  const orderNumber = `BLK${effectiveSeed.toString().slice(-8).toUpperCase()}`;

  return {
    id: effectiveSeed.toString(),
    orderNumber,
    items,
    mrpTotal,
    productDiscount,
    itemTotal,
    extraDiscount,
    handlingCharge,
    deliveryCharge,
    billTotal,
    savedAmount,
    arrivalMinutes,
    timestamp,
    batteryLevel,
    time,
    signal,
  };
}

export function generateUniqueBills(count: number): Bill[] {
  const seeds = new Set<number>();
  while (seeds.size < count) {
    seeds.add(Math.floor(Math.random() * 1_000_000_000));
  }
  return Array.from(seeds).map(generateBill);
}
