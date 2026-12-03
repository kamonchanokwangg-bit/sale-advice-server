import { useMemo, useState, type FormEvent } from 'react';
import type { TranslationDict } from '../data/i18n';
import type { Transaction, TransactionType } from '../types';
import { formatBaht, getDateOffset } from '../utils/storage';

interface SummaryTabProps {
  transactions: Transaction[];
  onAddTransaction: (tx: Omit<Transaction, 'id'>) => void;
  onDeleteTransaction: (id: string) => void;
  t: TranslationDict;
}

export function SummaryTab({
  transactions,
  onAddTransaction,
  onDeleteTransaction,
  t,
}: SummaryTabProps) {
  const [txType, setTxType] = useState<TransactionType>('income');
  const [desc, setDesc] = useState('');
  const [amount, setAmount] = useState('');
  const [date, setDate] = useState(() => getDateOffset(0));
  const [hoveredDay, setHoveredDay] = useState<string | null>(null);

  const sevenDayData = useMemo(() => {
    const days: { iso: string; label: string; income: number; expense: number }[] = [];
    for (let i = 6; i >= 0; i--) {
      const iso = getDateOffset(i);
      const label = iso.slice(5).replace('-', '/');
      days.push({ iso, label, income: 0, expense: 0 });
    }
    transactions.forEach((tx) => {
      const target = days.find((d) => d.iso === tx.date);
      if (target) {
        if (tx.type === 'income') target.income += Number(tx.amount);
        else target.expense += Number(tx.amount);
      }
    });
    const totalIncome = days.reduce((sum, d) => sum + d.income, 0);
    const totalExpense = days.reduce((sum, d) => sum + d.expense, 0);
    const maxVal = Math.max(
      1000,
      ...days.map((d) => Math.max(d.income, d.expense))
    );
    return {
      days,
      totalIncome,
      totalExpense,
      netProfit: totalIncome - totalExpense,
      maxVal,
    };
  }, [transactions]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const numericAmount = parseFloat(amount);
    if (!desc.trim() || Number.isNaN(numericAmount) || numericAmount <= 0 || !date) {
      return;
    }
    onAddTransaction({
      date,
      desc: desc.trim(),
      type: txType,
      amount: numericAmount,
    });
    setDesc('');
    setAmount('');
  };

  return (
    <section className="flex flex-col gap-gutter-lg">
      {/* 3 KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md items-stretch">
        <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-md flex flex-col justify-between gap-gutter-sm h-full">
          <div className="flex items-center justify-between gap-gutter-sm">
            <span className="font-title text-[16px] leading-[22px] font-semibold text-light-on-surface-variant">
              {t.kpiIncome}
            </span>
            <span className="w-9 h-9 rounded-full bg-income-container text-on-income-container flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                trending_up
              </span>
            </span>
          </div>
          <p className="font-headline text-[22px] leading-[28px] md:text-[28px] md:leading-[36px] font-bold text-income tabular-nums">
            {formatBaht(sevenDayData.totalIncome)}
          </p>
        </article>

        <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-md flex flex-col justify-between gap-gutter-sm h-full">
          <div className="flex items-center justify-between gap-gutter-sm">
            <span className="font-title text-[16px] leading-[22px] font-semibold text-light-on-surface-variant">
              {t.kpiExpense}
            </span>
            <span className="w-9 h-9 rounded-full bg-expense-container text-on-expense-container flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                trending_down
              </span>
            </span>
          </div>
          <p className="font-headline text-[22px] leading-[28px] md:text-[28px] md:leading-[36px] font-bold text-expense tabular-nums">
            {formatBaht(sevenDayData.totalExpense)}
          </p>
        </article>

        <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-md flex flex-col justify-between gap-gutter-sm h-full">
          <div className="flex items-center justify-between gap-gutter-sm">
            <span className="font-title text-[16px] leading-[22px] font-semibold text-light-on-surface-variant">
              {t.kpiProfit}
            </span>
            <span className="w-9 h-9 rounded-full bg-brand-gold text-light-on-surface flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                account_balance_wallet
              </span>
            </span>
          </div>
          <p
            className={`font-headline text-[22px] leading-[28px] md:text-[28px] md:leading-[36px] font-bold tabular-nums ${
              sevenDayData.netProfit >= 0 ? 'text-light-primary' : 'text-expense'
            }`}
          >
            {formatBaht(sevenDayData.netProfit)}
          </p>
        </article>
      </div>

      {/* 7-Day Chart + Quick Record Form */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
        {/* 7-Day Grouped Bar Chart */}
        <div className="lg:col-span-7 bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-md md:p-gutter-lg flex flex-col gap-gutter-md">
          <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
            <div>
              <h3 className="font-headline text-[20px] leading-[28px] font-semibold text-light-on-surface">
                {t.chartTitle}
              </h3>
              <p className="font-body text-[12px] leading-[18px] text-light-on-surface-variant">
                {t.chartSub}
              </p>
            </div>
            <div className="flex items-center gap-gutter-md">
              <div className="flex items-center gap-gutter-xs">
                <span className="w-3 h-3 rounded-sm bg-income inline-block" />
                <span className="font-label text-[11px] leading-[16px] font-semibold text-light-on-surface">
                  {t.incomeLabel}
                </span>
              </div>
              <div className="flex items-center gap-gutter-xs">
                <span className="w-3 h-3 rounded-sm bg-expense inline-block" />
                <span className="font-label text-[11px] leading-[16px] font-semibold text-light-on-surface">
                  {t.expenseLabel}
                </span>
              </div>
            </div>
          </div>

          <div className="w-full pt-gutter-md border-t border-light-outline-variant">
            <div className="grid grid-cols-7 gap-gutter-sm items-end h-52 pt-gutter-md">
              {sevenDayData.days.map((day) => {
                const incPct = Math.max(4, Math.round((day.income / sevenDayData.maxVal) * 100));
                const expPct = Math.max(4, Math.round((day.expense / sevenDayData.maxVal) * 100));
                const isHovered = hoveredDay === day.iso;

                return (
                  <div
                    key={day.iso}
                    onMouseEnter={() => setHoveredDay(day.iso)}
                    onMouseLeave={() => setHoveredDay(null)}
                    className="relative flex flex-col items-center gap-gutter-xs h-full justify-end"
                  >
                    {isHovered && (
                      <div className="absolute -top-2 left-1/2 -translate-x-1/2 z-10 bg-light-inverse-surface text-light-inverse-on-surface px-2 py-1 rounded text-[11px] font-mono whitespace-nowrap shadow-md pointer-events-none">
                        <div className="text-emerald-300">+{formatBaht(day.income)}</div>
                        <div className="text-red-300">-{formatBaht(day.expense)}</div>
                      </div>
                    )}
                    <div className="flex items-end gap-1 w-full justify-center h-40 border-b border-light-outline-variant/60 pb-0.5">
                      <div
                        title={`${t.incomeLabel}: ${formatBaht(day.income)}`}
                        className="w-3 sm:w-5 rounded-t-sm bg-income transition-all duration-200"
                        style={{ height: `${day.income > 0 ? incPct : 2}%` }}
                      />
                      <div
                        title={`${t.expenseLabel}: ${formatBaht(day.expense)}`}
                        className="w-3 sm:w-5 rounded-t-sm bg-expense transition-all duration-200"
                        style={{ height: `${day.expense > 0 ? expPct : 2}%` }}
                      />
                    </div>
                    <span className="font-mono text-[11px] leading-[16px] text-light-on-surface-variant tabular-nums">
                      {day.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Quick Record Form */}
        <div className="lg:col-span-5 bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-md md:p-gutter-lg flex flex-col gap-gutter-md">
          <h3 className="font-headline text-[20px] leading-[28px] font-semibold text-light-on-surface">
            {t.quickAddTitle}
          </h3>
          <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-sm">
            <div className="grid grid-cols-2 gap-gutter-sm">
              <button
                type="button"
                onClick={() => setTxType('income')}
                className={`py-gutter-sm px-gutter-md rounded font-label text-[14px] leading-[20px] font-semibold border transition-colors duration-150 cursor-pointer ${
                  txType === 'income'
                    ? 'bg-income text-on-income border-income'
                    : 'bg-light-surface-container-lowest text-light-on-surface border-light-outline-variant hover:bg-light-surface-container-low'
                }`}
              >
                {t.incomeLabel}
              </button>
              <button
                type="button"
                onClick={() => setTxType('expense')}
                className={`py-gutter-sm px-gutter-md rounded font-label text-[14px] leading-[20px] font-semibold border transition-colors duration-150 cursor-pointer ${
                  txType === 'expense'
                    ? 'bg-expense text-on-expense border-expense'
                    : 'bg-light-surface-container-lowest text-light-on-surface border-light-outline-variant hover:bg-light-surface-container-low'
                }`}
              >
                {t.expenseLabel}
              </button>
            </div>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-[14px] leading-[20px] font-semibold text-light-on-surface">
                {t.fieldDesc}
              </span>
              <input
                type="text"
                required
                value={desc}
                onChange={(e) => setDesc(e.target.value)}
                placeholder={t.fieldDescPlaceholder}
                className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-gutter-sm font-body text-[14px] leading-[20px] text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
              />
            </label>

            <div className="grid grid-cols-2 gap-gutter-sm">
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-[14px] leading-[20px] font-semibold text-light-on-surface">
                  {t.fieldAmount}
                </span>
                <input
                  type="number"
                  step="0.01"
                  min="1"
                  required
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="0.00"
                  className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-gutter-sm font-body text-[14px] leading-[20px] text-light-on-surface tabular-nums focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                />
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-[14px] leading-[20px] font-semibold text-light-on-surface">
                  {t.fieldDate}
                </span>
                <input
                  type="date"
                  required
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-gutter-sm font-body text-[14px] leading-[20px] text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                />
              </label>
            </div>

            <button
              type="submit"
              className="mt-gutter-xs w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-gutter-sm rounded bg-light-primary text-light-on-primary font-label text-[14px] leading-[20px] font-semibold hover:bg-light-primary-container transition-colors duration-150 cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                save
              </span>
              <span>{t.btnSaveTx}</span>
            </button>
          </form>
        </div>
      </div>

      {/* Recent Transactions Table */}
      <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden">
        <div className="px-gutter-md py-gutter-md border-b border-light-outline-variant flex items-center justify-between gap-gutter-sm">
          <h3 className="font-headline text-[20px] leading-[28px] font-semibold text-light-on-surface">
            {t.recentTxTitle}
          </h3>
          <span className="px-gutter-sm py-0.5 rounded-full bg-light-surface-container text-light-on-surface-variant font-label text-[11px] leading-[16px] font-semibold tabular-nums">
            {transactions.length}
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-light-surface-container-low border-b border-light-outline-variant">
              <tr>
                <th
                  scope="col"
                  className="px-gutter-md py-gutter-sm font-label text-[11px] leading-[16px] font-semibold text-light-on-surface-variant"
                >
                  {t.colDate}
                </th>
                <th
                  scope="col"
                  className="px-gutter-md py-gutter-sm font-label text-[11px] leading-[16px] font-semibold text-light-on-surface-variant"
                >
                  {t.colDesc}
                </th>
                <th
                  scope="col"
                  className="px-gutter-md py-gutter-sm font-label text-[11px] leading-[16px] font-semibold text-light-on-surface-variant"
                >
                  {t.colType}
                </th>
                <th
                  scope="col"
                  className="px-gutter-md py-gutter-sm font-label text-[11px] leading-[16px] font-semibold text-light-on-surface-variant text-right"
                >
                  {t.colAmount}
                </th>
                <th scope="col" className="px-gutter-md py-gutter-sm text-right" />
              </tr>
            </thead>
            <tbody className="divide-y divide-light-outline-variant">
              {transactions.length === 0 ? (
                <tr>
                  <td
                    colSpan={5}
                    className="px-gutter-md py-gutter-xl text-center font-body text-[14px] text-light-on-surface-variant"
                  >
                    {t.emptyTx}
                  </td>
                </tr>
              ) : (
                transactions.slice(0, 20).map((tx) => (
                  <tr
                    key={tx.id}
                    className="hover:bg-light-surface-container-low transition-colors"
                  >
                    <td className="px-gutter-md py-gutter-sm font-mono text-[13px] leading-[18px] text-light-on-surface-variant tabular-nums whitespace-nowrap">
                      {tx.date}
                    </td>
                    <td className="px-gutter-md py-gutter-sm font-body text-[14px] leading-[20px] text-light-on-surface">
                      {tx.desc}
                    </td>
                    <td className="px-gutter-md py-gutter-sm whitespace-nowrap">
                      <span
                        className={`px-gutter-sm py-0.5 rounded-full font-label text-[11px] leading-[16px] font-semibold ${
                          tx.type === 'income'
                            ? 'bg-income-container text-on-income-container'
                            : 'bg-expense-container text-on-expense-container'
                        }`}
                      >
                        {tx.type === 'income' ? t.incomeLabel : t.expenseLabel}
                      </span>
                    </td>
                    <td
                      className={`px-gutter-md py-gutter-sm font-body text-[14px] leading-[20px] font-semibold text-right tabular-nums whitespace-nowrap ${
                        tx.type === 'income' ? 'text-income' : 'text-expense'
                      }`}
                    >
                      {tx.type === 'income' ? '+' : '-'}
                      {formatBaht(tx.amount)}
                    </td>
                    <td className="px-gutter-md py-gutter-sm text-right">
                      <button
                        type="button"
                        onClick={() => onDeleteTransaction(tx.id)}
                        aria-label={`Delete ${tx.desc}`}
                        className="text-light-outline hover:text-expense cursor-pointer p-1"
                      >
                        <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                          delete
                        </span>
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
