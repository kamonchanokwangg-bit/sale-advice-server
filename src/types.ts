export type Language = 'th' | 'en' | 'zh' | 'my';

export type TabId = 'products' | 'summary' | 'quotation';

export type ProductCategory = 'all' | 'breast' | 'wing' | 'offal' | 'grilled';

export type TransactionType = 'income' | 'expense';

export interface Product {
  id: string;
  name: string;
  pack: string;
  size: string;
  price: number;
  protein: string | null;
  cat: Exclude<ProductCategory, 'all'>;
  bestSeller?: boolean;
  img: string;
}

export interface Transaction {
  id: string;
  date: string;
  desc: string;
  type: TransactionType;
  amount: number;
}

export interface CartItem {
  id: string;
  qty: number;
}

export interface QuoteItem {
  id: string;
  qty: number;
}

export interface SavedQuotation {
  id: string;
  quoteNo: string;
  customer: string;
  phone: string;
  period: string;
  items: QuoteItem[];
  total: number;
  createdAt: string;
}

export interface UserProfile {
  email: string;
  uid: string;
}
