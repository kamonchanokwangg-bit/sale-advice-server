import { useMemo, useState } from 'react';
import type { TranslationDict } from '../data/i18n';
import { PRODUCTS, PROMO_GRILLED_IMG, PROMO_OFFAL_IMG } from '../data/products';
import type { CartItem, ProductCategory } from '../types';
import { formatBaht } from '../utils/storage';
import { ResilientImage } from './ResilientImage';

interface ProductsTabProps {
  cart: CartItem[];
  onAddToCart: (productId: string) => void;
  onUpdateCartQty: (productId: string, delta: number) => void;
  onClearCart: () => void;
  onCheckoutAsIncome: (netTotal: number, summaryDesc: string) => void;
  onSendToQuotation: () => void;
  t: TranslationDict;
}

export function ProductsTab({
  cart,
  onAddToCart,
  onUpdateCartQty,
  onClearCart,
  onCheckoutAsIncome,
  onSendToQuotation,
  t,
}: ProductsTabProps) {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<ProductCategory>('all');

  const categories: { id: ProductCategory; label: string }[] = [
    { id: 'all', label: t.catAll },
    { id: 'breast', label: t.catBreast },
    { id: 'wing', label: t.catWing },
    { id: 'offal', label: t.catOffal },
    { id: 'grilled', label: t.catGrilled },
  ];

  const filteredProducts = useMemo(() => {
    const query = search.trim().toLowerCase();
    return PRODUCTS.filter(
      (p) =>
        (category === 'all' || p.cat === category) &&
        (query === '' ||
          p.name.toLowerCase().includes(query) ||
          p.pack.toLowerCase().includes(query))
    );
  }, [search, category]);

  const cartStats = useMemo(() => {
    let subtotal = 0;
    let totalWeight = 0;
    const names: string[] = [];

    const detailedItems = cart
      .map((item) => {
        const product = PRODUCTS.find((p) => p.id === item.id);
        if (!product) return null;
        const lineSub = product.price * item.qty;
        subtotal += lineSub;
        totalWeight += item.qty;
        names.push(`${product.name} (${item.qty} กก.)`);
        return { ...item, product, lineSub };
      })
      .filter((x): x is NonNullable<typeof x> => x !== null);

    const discountPerKg = totalWeight >= 100 ? 2 : totalWeight >= 50 ? 1 : 0;
    const discountAmount = totalWeight * discountPerKg;
    const netTotal = Math.max(0, subtotal - discountAmount);

    return {
      detailedItems,
      subtotal,
      totalWeight,
      discountAmount,
      netTotal,
      summaryDesc: names.join(', '),
    };
  }, [cart]);

  return (
    <section className="flex flex-col gap-gutter-lg">
      {/* Promo Banner */}
      <div className="bg-light-primary text-light-on-primary rounded-md p-gutter-md md:p-gutter-lg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-gutter-md">
        <div className="flex flex-col gap-gutter-xs">
          <span className="inline-flex self-start px-gutter-sm py-gutter-xs rounded-full bg-brand-gold text-light-on-surface font-label text-[11px] leading-[16px] font-semibold">
            {t.pricePeriodBadge}
          </span>
          <h3 className="font-headline text-[22px] leading-[28px] md:text-[20px] md:leading-[28px] font-bold md:font-semibold text-light-on-primary">
            {t.catalogTitle}
          </h3>
          <p className="font-body text-[12px] leading-[18px] text-light-on-primary-container">
            {t.catalogSub}
          </p>
        </div>
        <div className="flex items-center gap-gutter-sm shrink-0">
          <ResilientImage
            src={PROMO_OFFAL_IMG}
            alt="เครื่องในผ่าคัดใหญ่"
            className="w-14 h-14 rounded-md object-cover border-2 border-brand-gold bg-white"
            fallbackIcon="set_meal"
          />
          <ResilientImage
            src={PROMO_GRILLED_IMG}
            alt="ไก่ย่างเขาสวนกวาง"
            className="w-14 h-14 rounded-md object-cover border-2 border-brand-gold bg-white"
            fallbackIcon="outdoor_grill"
          />
        </div>
      </div>

      {/* Search & Filter */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-gutter-sm">
        <div className="relative flex-1 max-w-md">
          <span
            className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-light-outline text-[18px] pointer-events-none"
            aria-hidden="true"
          >
            search
          </span>
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t.searchPlaceholder}
            aria-label={t.searchPlaceholder}
            className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest pl-10 pr-gutter-md py-gutter-sm font-body text-[14px] leading-[20px] text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
          />
        </div>
        <div className="flex items-center gap-gutter-xs flex-wrap">
          {categories.map((cat) => {
            const isActive = category === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategory(cat.id)}
                className={`px-gutter-md py-gutter-xs rounded-full font-label text-[11px] leading-[16px] font-semibold border transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                  isActive
                    ? 'bg-light-primary text-light-on-primary border-light-primary'
                    : 'bg-light-surface-container-lowest text-light-on-surface border-light-outline-variant hover:bg-light-surface-container-low'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Catalog + Cart Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
        <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-gutter-md items-stretch">
          {filteredProducts.length === 0 ? (
            <div className="sm:col-span-2 bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-xl text-center">
              <span
                className="material-symbols-outlined text-3xl text-light-outline mb-2"
                aria-hidden="true"
              >
                search_off
              </span>
              <p className="font-body text-[14px] text-light-on-surface-variant">
                {t.searchPlaceholder}
              </p>
            </div>
          ) : (
            filteredProducts.map((product) => (
              <article
                key={product.id}
                className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-md flex flex-col justify-between gap-gutter-sm h-full hover:border-light-primary transition-colors"
              >
                <div className="flex flex-col gap-gutter-sm">
                  <div className="relative w-full h-36 rounded bg-white border border-light-outline-variant p-2 flex items-center justify-center overflow-hidden">
                    <ResilientImage
                      src={product.img}
                      alt={product.name}
                      className="max-h-full max-w-full object-contain"
                      fallbackIcon="inventory_2"
                      fallbackClassName="w-full h-full rounded"
                    />
                    {product.bestSeller && (
                      <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-brand-gold text-light-on-surface font-label text-[11px] leading-[16px] font-semibold shadow-sm">
                        {t.bestSellerBadge}
                      </span>
                    )}
                    {product.protein && (
                      <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded-full bg-light-surface-container text-light-primary font-label text-[11px] leading-[16px] font-semibold">
                        {t.proteinLabel} {product.protein}
                      </span>
                    )}
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-title text-[16px] leading-[22px] font-semibold text-light-on-surface">
                      {product.name}
                    </h4>
                    <p className="font-body text-[12px] leading-[18px] text-light-on-surface-variant mt-0.5">
                      {t.packPrefix} {product.pack}
                      {product.size && product.size !== 'Unsize' ? ` • ${product.size}` : ''}
                    </p>
                  </div>
                </div>

                <footer className="pt-gutter-sm border-t border-light-outline-variant flex items-center justify-between gap-gutter-sm">
                  <span className="font-headline text-[18px] leading-[24px] font-semibold text-light-primary tabular-nums">
                    ฿{product.price}
                    <span className="font-body text-[12px] leading-[18px] font-normal text-light-on-surface-variant">
                      {t.perKg}
                    </span>
                  </span>
                  <button
                    type="button"
                    onClick={() => onAddToCart(product.id)}
                    className="inline-flex items-center gap-1 px-gutter-md py-gutter-xs rounded bg-light-primary text-light-on-primary font-label text-[14px] leading-[20px] font-semibold hover:bg-light-primary-container transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                      add_shopping_cart
                    </span>
                    <span>{t.btnSelect}</span>
                  </button>
                </footer>
              </article>
            ))
          )}
        </div>

        {/* Order Cart Panel */}
        <aside className="lg:col-span-4 bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-md flex flex-col gap-gutter-md lg:sticky lg:top-20">
          <div className="flex items-center justify-between border-b border-light-outline-variant pb-gutter-sm">
            <h3 className="font-headline text-[20px] leading-[28px] font-semibold text-light-on-surface">
              {t.cartTitle}
            </h3>
            <div className="flex items-center gap-gutter-xs">
              {cart.length > 0 && (
                <button
                  type="button"
                  onClick={onClearCart}
                  aria-label="Clear cart"
                  className="text-light-outline hover:text-expense p-1 cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    delete_sweep
                  </span>
                </button>
              )}
              <span className="px-gutter-sm py-0.5 rounded-full bg-brand-gold text-light-on-surface font-label text-[11px] leading-[16px] font-semibold tabular-nums">
                {cart.length}
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-gutter-sm max-h-80 overflow-y-auto">
            {cartStats.detailedItems.length === 0 ? (
              <p className="font-body text-[12px] leading-[18px] text-light-on-surface-variant py-gutter-md text-center">
                {t.emptyCart}
              </p>
            ) : (
              cartStats.detailedItems.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-gutter-xs bg-light-surface-container-low p-gutter-sm rounded border border-light-outline-variant"
                >
                  <div className="min-w-0 flex-1">
                    <p className="font-label text-[14px] leading-[20px] font-semibold text-light-on-surface truncate">
                      {item.product.name}
                    </p>
                    <p className="font-body text-[12px] leading-[18px] text-light-on-surface-variant tabular-nums">
                      ฿{item.product.price} × {item.qty} กก. = ฿{item.lineSub.toLocaleString()}
                    </p>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => onUpdateCartQty(item.id, -5)}
                      aria-label={`Decrease ${item.product.name}`}
                      className="w-7 h-7 rounded bg-light-surface-container-lowest border border-light-outline-variant font-label text-sm hover:border-light-primary cursor-pointer"
                    >
                      -
                    </button>
                    <span className="w-9 text-center font-mono text-[13px] leading-[18px] tabular-nums">
                      {item.qty}
                    </span>
                    <button
                      type="button"
                      onClick={() => onUpdateCartQty(item.id, 5)}
                      aria-label={`Increase ${item.product.name}`}
                      className="w-7 h-7 rounded bg-light-surface-container-lowest border border-light-outline-variant font-label text-sm hover:border-light-primary cursor-pointer"
                    >
                      +
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          <div className="border-t border-light-outline-variant pt-gutter-sm flex flex-col gap-gutter-sm">
            <div className="bg-light-surface-container-low rounded p-gutter-xs border border-light-outline-variant font-body text-[12px] leading-[18px] text-light-on-surface-variant">
              <span>{t.discountNotice}</span>
            </div>

            <div className="flex items-center justify-between gap-gutter-xs text-[12px] leading-[18px] font-body text-light-on-surface-variant">
              <span>{t.discountLabel}</span>
              <span className="font-mono text-[13px] leading-[18px] text-income tabular-nums whitespace-nowrap">
                {cartStats.totalWeight} กก. (-{formatBaht(cartStats.discountAmount)})
              </span>
            </div>

            <div className="flex items-center justify-between">
              <span className="font-title text-[16px] leading-[22px] font-semibold text-light-on-surface-variant">
                {t.cartTotal}
              </span>
              <span className="font-headline text-[20px] leading-[28px] font-semibold text-light-primary tabular-nums">
                {formatBaht(cartStats.netTotal)}
              </span>
            </div>

            <button
              type="button"
              onClick={() => onCheckoutAsIncome(cartStats.netTotal, cartStats.summaryDesc)}
              className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-gutter-sm rounded bg-income text-on-income font-label text-[14px] leading-[20px] font-semibold hover:opacity-95 transition-opacity cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                payments
              </span>
              <span>{t.btnRecordSale}</span>
            </button>

            <button
              type="button"
              onClick={onSendToQuotation}
              className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-gutter-sm rounded bg-brand-gold text-light-on-surface font-label text-[14px] leading-[20px] font-semibold hover:bg-light-secondary-container transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                request_quote
              </span>
              <span>{t.btnToQuote}</span>
            </button>
          </div>
        </aside>
      </div>
    </section>
  );
}
