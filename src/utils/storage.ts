import type { QuoteItem, Transaction } from '../types';

const memoryFallback: Record<string, unknown> = {};

export function safeGet<T>(key: string, fallback: T): T {
  try {
    const val = window.localStorage.getItem(key);
    return val !== null ? (JSON.parse(val) as T) : fallback;
  } catch {
    return (key in memoryFallback ? (memoryFallback[key] as T) : fallback);
  }
}

export function safeSet<T>(key: string, value: T): void {
  memoryFallback[key] = value;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota / sandbox restriction errors
  }
}

export function getDateOffset(daysAgo: number): string {
  const d = new Date();
  d.setDate(d.getDate() - daysAgo);
  return d.toISOString().slice(0, 10);
}

export function formatBaht(n: number): string {
  return (
    '฿' +
    Number(n || 0).toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })
  );
}

export function getDefaultTransactions(): Transaction[] {
  return [
    {
      id: 'tx1',
      date: getDateOffset(6),
      desc: 'ขายส่ง T-เนื้ออกเดี่ยว (200 กก.)',
      type: 'income',
      amount: 14800,
    },
    {
      id: 'tx2',
      date: getDateOffset(6),
      desc: 'ค่าน้ำมันรถห้องเย็น',
      type: 'expense',
      amount: 3200,
    },
    {
      id: 'tx3',
      date: getDateOffset(5),
      desc: 'ขายไก่ย่างเขาสวนกวางหมักหนีบไม้ (150 กก.)',
      type: 'income',
      amount: 16500,
    },
    {
      id: 'tx4',
      date: getDateOffset(4),
      desc: 'ซื้อบรรจุภัณฑ์ถุง 5KG และลัง',
      type: 'expense',
      amount: 4800,
    },
    {
      id: 'tx5',
      date: getDateOffset(3),
      desc: 'ขายส่ง T-ปีกกลาง & T-น่องติดสะโพก (180 กก.)',
      type: 'income',
      amount: 19260,
    },
    {
      id: 'tx6',
      date: getDateOffset(2),
      desc: 'ค่าแรงพนักงานคัดแยก & ขนส่ง',
      type: 'expense',
      amount: 6500,
    },
    {
      id: 'tx7',
      date: getDateOffset(1),
      desc: 'ขายส่งตลาดไท T-สันใน & T-สะโพก (250 กก.)',
      type: 'income',
      amount: 22750,
    },
    {
      id: 'tx8',
      date: getDateOffset(0),
      desc: 'ขายส่ง T-เครื่องในผ่าคัดใหญ่ (120 กก.)',
      type: 'income',
      amount: 6720,
    },
  ];
}

export const DEFAULT_QUOTE_ITEMS: QuoteItem[] = [
  { id: 'p2', qty: 100 },
  { id: 'p12', qty: 150 },
  { id: 'p24', qty: 50 },
];
