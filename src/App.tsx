import { useEffect, useRef, useState } from 'react';
import { AuthModal } from './components/AuthModal';
import { Header } from './components/Header';
import { ProductsTab } from './components/ProductsTab';
import { QuotationTab } from './components/QuotationTab';
import { Sidebar } from './components/Sidebar';
import { SummaryTab } from './components/SummaryTab';
import { I18N } from './data/i18n';
import { PRODUCTS } from './data/products';
import type {
  CartItem,
  Language,
  QuoteItem,
  SavedQuotation,
  TabId,
  Transaction,
  UserProfile,
} from './types';
import {
  DEFAULT_QUOTE_ITEMS,
  getDateOffset,
  getDefaultTransactions,
  safeGet,
  safeSet,
} from './utils/storage';

export default function App() {
  const [lang, setLang] = useState<Language>(() => safeGet<Language>('sff_lang', 'th'));
  const [activeTab, setActiveTab] = useState<TabId>('products');
  const [transactions, setTransactions] = useState<Transaction[]>(() =>
    safeGet<Transaction[]>('sff_transactions', getDefaultTransactions())
  );
  const [cart, setCart] = useState<CartItem[]>(() => safeGet<CartItem[]>('sff_cart', []));
  const [quoteItems, setQuoteItems] = useState<QuoteItem[]>(() =>
    safeGet<QuoteItem[]>('sff_quote_items', DEFAULT_QUOTE_ITEMS)
  );
  const [savedQuotations, setSavedQuotations] = useState<SavedQuotation[]>(() =>
    safeGet<SavedQuotation[]>('sff_saved_quotations', [])
  );
  const [user, setUser] = useState<UserProfile | null>(() =>
    safeGet<UserProfile | null>('sff_user', null)
  );
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const t = I18N[lang] || I18N.th;

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMsg(null);
    }, 2600);
  };

  const handleLanguageChange = (nextLang: Language) => {
    setLang(nextLang);
    safeSet('sff_lang', nextLang);
  };

  // Cart Handlers
  const handleAddToCart = (productId: string) => {
    setCart((prev) => {
      const existing = prev.find((c) => c.id === productId);
      const next = existing
        ? prev.map((c) => (c.id === productId ? { ...c, qty: c.qty + 10 } : c))
        : [...prev, { id: productId, qty: 10 }];
      safeSet('sff_cart', next);
      return next;
    });
  };

  const handleUpdateCartQty = (productId: string, delta: number) => {
    setCart((prev) => {
      const next = prev
        .map((c) => (c.id === productId ? { ...c, qty: Math.max(0, c.qty + delta) } : c))
        .filter((c) => c.qty > 0);
      safeSet('sff_cart', next);
      return next;
    });
  };

  const handleClearCart = () => {
    setCart([]);
    safeSet('sff_cart', []);
  };

  const handleCheckoutAsIncome = (netTotal: number, summaryDesc: string) => {
    if (cart.length === 0 || netTotal <= 0) {
      showToast(t.toastCartEmpty);
      return;
    }
    const tx: Transaction = {
      id: `tx_${Date.now()}`,
      date: getDateOffset(0),
      desc: `ขายสินค้า: ${summaryDesc}`,
      type: 'income',
      amount: netTotal,
    };
    setTransactions((prev) => {
      const next = [tx, ...prev];
      safeSet('sff_transactions', next);
      return next;
    });
    setCart([]);
    safeSet('sff_cart', []);
    setActiveTab('summary');
    showToast(t.toastSaleRecorded);
  };

  const handleSendCartToQuotation = () => {
    if (cart.length === 0) {
      showToast(t.toastCartEmpty);
      return;
    }
    const nextQuoteItems = cart.map((c) => ({ id: c.id, qty: c.qty }));
    setQuoteItems(nextQuoteItems);
    safeSet('sff_quote_items', nextQuoteItems);
    setActiveTab('quotation');
  };

  // Transaction Handlers
  const handleAddTransaction = (payload: Omit<Transaction, 'id'>) => {
    const tx: Transaction = {
      ...payload,
      id: `tx_${Date.now()}`,
    };
    setTransactions((prev) => {
      const next = [tx, ...prev];
      safeSet('sff_transactions', next);
      return next;
    });
    showToast(t.toastTxSaved);
  };

  const handleDeleteTransaction = (id: string) => {
    setTransactions((prev) => {
      const next = prev.filter((item) => item.id !== id);
      safeSet('sff_transactions', next);
      return next;
    });
    showToast(t.toastTxDeleted);
  };

  // Quotation Handlers
  const handleAddQuoteItem = (productId: string) => {
    setQuoteItems((prev) => {
      const existing = prev.find((q) => q.id === productId);
      const next = existing
        ? prev.map((q) => (q.id === productId ? { ...q, qty: q.qty + 50 } : q))
        : [...prev, { id: productId, qty: 50 }];
      safeSet('sff_quote_items', next);
      return next;
    });
  };

  const handleLoadAllQuoteItems = () => {
    const allItems: QuoteItem[] = PRODUCTS.map((p) => {
      const existing = quoteItems.find((q) => q.id === p.id);
      return { id: p.id, qty: existing ? existing.qty : 50 };
    });
    setQuoteItems(allItems);
    safeSet('sff_quote_items', allItems);
  };

  const handleUpdateQuoteQty = (productId: string, qty: number) => {
    setQuoteItems((prev) => {
      const next = prev.map((q) => (q.id === productId ? { ...q, qty } : q));
      safeSet('sff_quote_items', next);
      return next;
    });
  };

  const handleRemoveQuoteItem = (productId: string) => {
    setQuoteItems((prev) => {
      const next = prev.filter((q) => q.id !== productId);
      safeSet('sff_quote_items', next);
      return next;
    });
  };

  const handleSaveQuotation = (payload: {
    quoteNo: string;
    customer: string;
    phone: string;
    period: string;
    total: number;
  }) => {
    const record: SavedQuotation = {
      id: `QT-${Date.now()}`,
      quoteNo: payload.quoteNo || `QT-2569-${String(savedQuotations.length + 1202)}`,
      customer: payload.customer,
      phone: payload.phone,
      period: payload.period,
      items: quoteItems,
      total: payload.total,
      createdAt: new Date().toISOString(),
    };
    setSavedQuotations((prev) => {
      const next = [record, ...prev];
      safeSet('sff_saved_quotations', next);
      return next;
    });
    showToast(t.toastQuoteSaved);
  };

  const handleLoadSavedQuotation = (quote: SavedQuotation) => {
    setQuoteItems(quote.items);
    safeSet('sff_quote_items', quote.items);
  };

  const handleDeleteSavedQuotation = (id: string) => {
    setSavedQuotations((prev) => {
      const next = prev.filter((q) => q.id !== id);
      safeSet('sff_saved_quotations', next);
      return next;
    });
  };

  // Auth Modal Handlers
  const handleSignIn = (email: string) => {
    const profile: UserProfile = {
      email,
      uid: 'local-sync',
    };
    setUser(profile);
    safeSet('sff_user', profile);
    setIsAuthModalOpen(false);
    showToast(t.toastSignedIn);
  };

  const handleSignOut = () => {
    setUser(null);
    safeSet('sff_user', null);
    showToast(t.toastSignedOut);
  };

  const mobileNavItems: { id: TabId; icon: string; label: string }[] = [
    { id: 'products', icon: 'shopping_cart', label: t.navProductsShort },
    { id: 'summary', icon: 'bar_chart', label: t.navSummaryShort },
    { id: 'quotation', icon: 'description', label: t.navQuoteShort },
  ];

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-light-surface pb-24 md:pb-0">
      <Sidebar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        user={user}
        onOpenAuth={() => setIsAuthModalOpen(true)}
        t={t}
      />

      <div className="flex-1 flex flex-col min-w-0 pb-20 md:pb-0">
        <Header
          activeTab={activeTab}
          lang={lang}
          onChangeLang={handleLanguageChange}
          user={user}
          onOpenAuth={() => setIsAuthModalOpen(true)}
          t={t}
        />

        <main className="flex-1 p-gutter-md md:p-gutter-lg max-w-6xl w-full mx-auto flex flex-col gap-gutter-lg">
          {activeTab === 'products' && (
            <ProductsTab
              cart={cart}
              onAddToCart={handleAddToCart}
              onUpdateCartQty={handleUpdateCartQty}
              onClearCart={handleClearCart}
              onCheckoutAsIncome={handleCheckoutAsIncome}
              onSendToQuotation={handleSendCartToQuotation}
              t={t}
            />
          )}

          {activeTab === 'summary' && (
            <SummaryTab
              transactions={transactions}
              onAddTransaction={handleAddTransaction}
              onDeleteTransaction={handleDeleteTransaction}
              t={t}
            />
          )}

          {activeTab === 'quotation' && (
            <QuotationTab
              quoteItems={quoteItems}
              savedQuotations={savedQuotations}
              onAddQuoteItem={handleAddQuoteItem}
              onLoadAllProducts={handleLoadAllQuoteItems}
              onUpdateQuoteQty={handleUpdateQuoteQty}
              onRemoveQuoteItem={handleRemoveQuoteItem}
              onSaveQuotation={handleSaveQuotation}
              onLoadSavedQuotation={handleLoadSavedQuotation}
              onDeleteSavedQuotation={handleDeleteSavedQuotation}
              onShowToast={showToast}
              t={t}
            />
          )}
        </main>
      </div>

      {/* Mobile Bottom Navigation */}
      <nav
        className="md:hidden fixed bottom-0 left-0 right-0 z-30 bg-light-surface-container-lowest border-t border-light-outline-variant grid grid-cols-3"
        aria-label="Mobile Navigation"
      >
        {mobileNavItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveTab(item.id)}
              className={`py-gutter-sm flex flex-col items-center gap-gutter-xs font-label text-[11px] leading-[16px] cursor-pointer ${
                isActive
                  ? 'text-light-primary font-semibold'
                  : 'text-light-on-surface-variant font-medium'
              }`}
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                {item.icon}
              </span>
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        user={user}
        onSignIn={handleSignIn}
        onSignOut={handleSignOut}
        t={t}
      />

      {toastMsg && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 md:bottom-6 right-4 z-50 bg-light-inverse-surface text-light-inverse-on-surface px-gutter-md py-gutter-sm rounded-md font-label text-[14px] leading-[20px] font-semibold shadow-lg"
        >
          {toastMsg}
        </div>
      )}
    </div>
  );
}
