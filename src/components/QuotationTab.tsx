import { toPng } from 'html-to-image';
import { jsPDF } from 'jspdf';
import { useMemo, useRef, useState } from 'react';
import type { TranslationDict } from '../data/i18n';
import { PRODUCTS } from '../data/products';
import type { QuoteItem, SavedQuotation } from '../types';
import { formatBaht } from '../utils/storage';
import { SendEmailModal } from './SendEmailModal';

interface QuotationTabProps {
  quoteItems: QuoteItem[];
  savedQuotations: SavedQuotation[];
  onAddQuoteItem: (productId: string) => void;
  onLoadAllProducts: () => void;
  onUpdateQuoteQty: (productId: string, qty: number) => void;
  onRemoveQuoteItem: (productId: string) => void;
  onSaveQuotation: (payload: {
    quoteNo: string;
    customer: string;
    phone: string;
    period: string;
    total: number;
  }) => void;
  onLoadSavedQuotation: (quote: SavedQuotation) => void;
  onDeleteSavedQuotation: (id: string) => void;
  onShowToast: (msg: string) => void;
  t: TranslationDict;
}

type DocMode = 'pricelist' | 'quotation';

function renderHighlightedProductName(name: string) {
  const redTokens = ['(ไม่หมัก)', '(หมักหนีบไม้)', '(หมักไม่หนีบไม้)'];
  for (const token of redTokens) {
    const idx = name.indexOf(token);
    if (idx !== -1) {
      const before = name.slice(0, idx);
      const after = name.slice(idx + token.length);
      return (
        <>
          <span>{before}</span>
          <span style={{ color: '#DC2626', fontWeight: 600 }}>{token}</span>
          <span>{after}</span>
        </>
      );
    }
  }
  return name;
}

export function QuotationTab({
  quoteItems,
  savedQuotations,
  onAddQuoteItem,
  onLoadAllProducts,
  onUpdateQuoteQty,
  onRemoveQuoteItem,
  onSaveQuotation,
  onLoadSavedQuotation,
  onDeleteSavedQuotation,
  onShowToast,
  t,
}: QuotationTabProps) {
  const [docMode, setDocMode] = useState<DocMode>('pricelist');
  const [customer, setCustomer] = useState('ร้านข้าวมันไก่พรเจริญ (สาขาบางใหญ่)');
  const [phone, setPhone] = useState('086-317-7110');
  const [docDate, setDocDate] = useState('วันที่ 23 พฤศจิกายน 2569');
  const [period, setPeriod] = useState('1 ธันวาคม 2569 - 15 ธันวาคม 2569');
  const [quoteNo, setQuoteNo] = useState('QT-2569-1201');
  const [selectedProductId, setSelectedProductId] = useState(PRODUCTS[0].id);
  const [isExporting, setIsExporting] = useState(false);
  const [isEmailModalOpen, setIsEmailModalOpen] = useState(false);

  const documentRef = useRef<HTMLDivElement | null>(null);

  const lineRows = useMemo(() => {
    let total = 0;
    const rows = quoteItems
      .map((qi) => {
        const product = PRODUCTS.find((p) => p.id === qi.id);
        if (!product) return null;
        const subtotal = product.price * qi.qty;
        total += subtotal;
        return {
          ...qi,
          product,
          subtotal,
        };
      })
      .filter((x): x is NonNullable<typeof x> => x !== null);

    return { rows, total };
  }, [quoteItems]);

  const handleLoadQuote = (sq: SavedQuotation) => {
    setCustomer(sq.customer);
    setPhone(sq.phone);
    setPeriod(sq.period);
    setQuoteNo(sq.quoteNo);
    onLoadSavedQuotation(sq);
  };

  const captureDocumentPng = async (): Promise<string> => {
    if (!documentRef.current) {
      throw new Error('Document element missing');
    }
    setIsExporting(true);
    await new Promise((resolve) => requestAnimationFrame(() => resolve(undefined)));
    try {
      const dataUrl = await toPng(documentRef.current, {
        quality: 1,
        pixelRatio: 2,
        backgroundColor: '#ffffff',
        filter: (node) => {
          if (node instanceof HTMLElement && node.classList.contains('no-export')) {
            return false;
          }
          return true;
        },
      });
      return dataUrl;
    } finally {
      setIsExporting(false);
    }
  };

  const handleDownloadPdf = async () => {
    try {
      const dataUrl = await captureDocumentPng();
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4',
      });
      const imgProps = pdf.getImageProperties(dataUrl);
      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();
      const margin = 8;
      const maxW = pageWidth - margin * 2;
      const maxH = pageHeight - margin * 2;
      const ratio = Math.min(maxW / imgProps.width, maxH / imgProps.height);
      const drawW = imgProps.width * ratio;
      const drawH = imgProps.height * ratio;
      const offsetX = (pageWidth - drawW) / 2;
      pdf.addImage(dataUrl, 'PNG', offsetX, margin, drawW, drawH);
      pdf.save(`SiamFeed_${quoteNo}.pdf`);
      onShowToast(t.toastPdfDownloaded);
    } catch {
      window.print();
    }
  };

  const handleDownloadPng = async () => {
    try {
      const dataUrl = await captureDocumentPng();
      const link = document.createElement('a');
      link.download = `SiamFeed_${quoteNo}.png`;
      link.href = dataUrl;
      link.click();
      onShowToast(t.toastPngDownloaded);
    } catch {
      window.print();
    }
  };

  const emailSummary = useMemo(() => {
    const subject = `ใบเสนอราคา / ประกาศราคาชิ้นส่วนไก่ชำแหละ (${quoteNo}) — บริษัท สยามฟีดแอนด์ฟู้ด จำกัด`;
    const itemsText = lineRows.rows
      .map((row, index) => {
        if (docMode === 'pricelist') {
          return `${index + 1}. ${row.product.name} | ${row.product.pack} | ${row.product.size} | ${row.product.price} บาท/กก.`;
        }
        return `${index + 1}. ${row.product.name} (${row.product.pack}) x ${row.qty} กก. @ ฿${row.product.price} = ฿${row.subtotal.toLocaleString()}`;
      })
      .join('\n');

    const totalLine =
      docMode === 'quotation' ? `\nยอดรวมทั้งสิ้น: ${formatBaht(lineRows.total)}\n` : '';

    const body = [
      'เรียน ' + (customer || 'ลูกค้าผู้มีอุปการคุณ'),
      phone ? `โทร. ${phone}` : '',
      '',
      'บริษัท สยามฟีดแอนด์ฟู้ด จำกัด ขอส่งใบเสนอราคา / ประกาศราคาขายสินค้า',
      `เลขที่เอกสาร: ${quoteNo}`,
      `${docDate}`,
      `ช่วงเวลาใช้ราคา: ${period}`,
      '',
      'รายการสินค้า:',
      itemsText,
      totalLine,
      'หมายเหตุและเงื่อนไข:',
      '- ระยะเวลายืนราคา 15 วัน (ประกาศราคาไม่เกินวันที่ 9 และ 19 ของเดือน)',
      '- Lead time: แจ้ง PO ยืนยันล่วงหน้า 3 วันก่อนวันจัดส่ง (ก่อน 12.00 น.)',
      '- อายุสินค้า 7 วัน หลังจากวันผลิต • ปริมาณขั้นต่ำ 800 กก. +/- 10%',
      '- รอบการจัดส่ง จันทร์ - ศุกร์ • Credit term ชำระเงินภายใน 2 วัน หลังตรวจรับสินค้า',
      '',
      'ขอแสดงความนับถือ',
      'นรินทร์ ยุรยาตร์สัมพันธ์',
      'ผู้จัดการฝ่ายขายไก่สดภายในประเทศ',
      'บริษัท สยามฟีดแอนด์ฟู้ด จำกัด | โทร. 02-0408244',
    ]
      .filter((line) => line !== undefined)
      .join('\n');

    return { subject, body };
  }, [customer, phone, quoteNo, docDate, period, lineRows, docMode]);

  return (
    <section className="flex flex-col gap-gutter-lg">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
        {/* Customer & Quotation Setup */}
        <div className="lg:col-span-4 flex flex-col gap-gutter-md no-print">
          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-md flex flex-col gap-gutter-sm">
            <h3 className="font-headline text-[20px] leading-[28px] font-semibold text-light-on-surface">
              {t.quoteSetupTitle}
            </h3>

            {/* Document Format Toggle */}
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-[12px] leading-[16px] font-semibold text-light-on-surface-variant">
                {t.quoteModeLabel}
              </span>
              <div className="grid grid-cols-2 gap-1 p-1 bg-light-surface-container-low rounded border border-light-outline-variant">
                <button
                  type="button"
                  onClick={() => setDocMode('pricelist')}
                  className={`px-2 py-1.5 rounded text-[12px] font-label font-semibold transition-colors cursor-pointer ${
                    docMode === 'pricelist'
                      ? 'bg-light-primary text-light-on-primary'
                      : 'text-light-on-surface-variant hover:text-light-on-surface'
                  }`}
                >
                  {t.quoteModePriceList}
                </button>
                <button
                  type="button"
                  onClick={() => setDocMode('quotation')}
                  className={`px-2 py-1.5 rounded text-[12px] font-label font-semibold transition-colors cursor-pointer ${
                    docMode === 'quotation'
                      ? 'bg-light-primary text-light-on-primary'
                      : 'text-light-on-surface-variant hover:text-light-on-surface'
                  }`}
                >
                  {t.quoteModeOrder}
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={onLoadAllProducts}
              className="w-full inline-flex items-center justify-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded bg-brand-gold text-light-on-surface font-label text-[12px] leading-[18px] font-semibold hover:bg-light-secondary-container transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                playlist_add_check
              </span>
              <span>{t.quoteLoadAllBtn}</span>
            </button>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-[13px] leading-[18px] font-semibold text-light-on-surface">
                {t.quoteCustomer}
              </span>
              <input
                type="text"
                value={customer}
                onChange={(e) => setCustomer(e.target.value)}
                className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-gutter-sm font-body text-[14px] leading-[20px] text-light-on-surface focus:outline-none focus:border-light-primary"
              />
            </label>

            <div className="grid grid-cols-2 gap-gutter-sm">
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-[13px] leading-[18px] font-semibold text-light-on-surface">
                  {t.quotePhone}
                </span>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-sm py-gutter-sm font-body text-[13px] leading-[18px] text-light-on-surface focus:outline-none focus:border-light-primary"
                />
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-[13px] leading-[18px] font-semibold text-light-on-surface">
                  {t.quoteDocDateLabel}
                </span>
                <input
                  type="text"
                  value={docDate}
                  onChange={(e) => setDocDate(e.target.value)}
                  className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-sm py-gutter-sm font-body text-[13px] leading-[18px] text-light-on-surface focus:outline-none focus:border-light-primary"
                />
              </label>
            </div>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-[13px] leading-[18px] font-semibold text-light-on-surface">
                {t.quotePeriod}
              </span>
              <input
                type="text"
                value={period}
                onChange={(e) => setPeriod(e.target.value)}
                className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-gutter-sm font-body text-[14px] leading-[20px] text-light-on-surface focus:outline-none focus:border-light-primary"
              />
            </label>

            <div className="pt-gutter-sm border-t border-light-outline-variant flex flex-col gap-gutter-xs">
              <span className="font-label text-[13px] leading-[18px] font-semibold text-light-on-surface">
                {t.quoteAddItem}
              </span>
              <div className="flex gap-gutter-xs">
                <select
                  value={selectedProductId}
                  onChange={(e) => setSelectedProductId(e.target.value)}
                  className="flex-1 min-w-0 rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-sm py-gutter-sm font-body text-[12px] leading-[18px] text-light-on-surface focus:outline-none focus:border-light-primary"
                >
                  {PRODUCTS.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name} (฿{p.price}/กก.)
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={() => onAddQuoteItem(selectedProductId)}
                  aria-label="Add product to quote"
                  className="px-gutter-md py-gutter-sm rounded bg-light-primary text-light-on-primary font-label text-[14px] leading-[20px] font-semibold shrink-0 hover:bg-light-primary-container transition-colors cursor-pointer"
                >
                  +
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                onSaveQuotation({
                  quoteNo,
                  customer,
                  phone,
                  period,
                  total: lineRows.total,
                })
              }
              className="mt-gutter-xs w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-gutter-sm rounded bg-light-primary text-light-on-primary font-label text-[14px] leading-[20px] font-semibold hover:bg-light-primary-container transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                bookmark_added
              </span>
              <span>{t.btnSaveQuote}</span>
            </button>
          </div>

          {savedQuotations.length > 0 && (
            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-md flex flex-col gap-gutter-sm">
              <div className="flex items-center justify-between">
                <h4 className="font-title text-[16px] leading-[22px] font-semibold text-light-on-surface">
                  {t.savedQuotesTitle}
                </h4>
                <span className="font-mono text-[12px] text-light-on-surface-variant tabular-nums">
                  {savedQuotations.length}
                </span>
              </div>
              <div className="flex flex-col gap-gutter-xs max-h-56 overflow-y-auto">
                {savedQuotations.map((sq) => (
                  <div
                    key={sq.id}
                    className="flex items-center justify-between gap-gutter-xs p-gutter-sm rounded bg-light-surface-container-low border border-light-outline-variant"
                  >
                    <button
                      type="button"
                      onClick={() => handleLoadQuote(sq)}
                      className="min-w-0 flex-1 text-left cursor-pointer"
                    >
                      <p className="font-label text-[13px] font-semibold text-light-on-surface truncate hover:text-light-primary">
                        {sq.customer || '-'}
                      </p>
                      <p className="font-mono text-[11px] text-light-on-surface-variant tabular-nums">
                        {sq.quoteNo} · {formatBaht(sq.total)}
                      </p>
                    </button>
                    <button
                      type="button"
                      onClick={() => onDeleteSavedQuotation(sq.id)}
                      aria-label={`Delete quotation ${sq.quoteNo}`}
                      className="text-light-outline hover:text-expense p-1 cursor-pointer shrink-0"
                    >
                      <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                        delete
                      </span>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Export Toolbar + Official PDF-Style Document */}
        <div className="lg:col-span-8 flex flex-col gap-gutter-sm">
          {/* Download & Email Action Toolbar */}
          <div className="no-print bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-sm flex flex-wrap items-center justify-between gap-gutter-sm">
            <div className="flex flex-wrap items-center gap-gutter-xs">
              <button
                type="button"
                onClick={handleDownloadPdf}
                disabled={isExporting}
                className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded bg-light-primary text-light-on-primary font-label text-[13px] leading-[18px] font-semibold hover:bg-light-primary-container transition-colors whitespace-nowrap cursor-pointer disabled:opacity-60"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  download
                </span>
                <span>{t.btnDownloadPdf}</span>
              </button>

              <button
                type="button"
                onClick={handleDownloadPng}
                disabled={isExporting}
                className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded bg-light-surface-container-low border border-light-outline-variant text-light-on-surface font-label text-[13px] leading-[18px] font-semibold hover:bg-light-surface-container transition-colors whitespace-nowrap cursor-pointer disabled:opacity-60"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  image
                </span>
                <span>{t.btnDownloadPng}</span>
              </button>

              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-sm rounded bg-light-surface-container-low border border-light-outline-variant text-light-on-surface font-label text-[13px] leading-[18px] font-semibold hover:bg-light-surface-container transition-colors whitespace-nowrap cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  print
                </span>
                <span className="hidden sm:inline">{t.btnPrintQuote}</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => setIsEmailModalOpen(true)}
              className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded bg-brand-gold text-light-on-surface font-label text-[13px] leading-[18px] font-semibold hover:bg-light-secondary-container transition-colors whitespace-nowrap cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                mail
              </span>
              <span>{t.btnSendEmail}</span>
            </button>
          </div>

          {/* Official Quotation Document Paper (Faithfully Modeled After 69.pdf) */}
          <div
            ref={documentRef}
            style={{ fontFamily: '"Sarabun", "Noto Sans Thai", sans-serif' }}
            className="bg-white text-black border border-neutral-300 shadow-sm p-5 sm:p-8 flex flex-col gap-3"
          >
            {/* Header Block */}
            <div className="flex items-center gap-4 pb-2 border-b-2 border-[#1D4ED8]">
              {/* Crisp S&F Vector Emblem matching 69.pdf so PDF/PNG export never hits CORS */}
              <svg
                viewBox="0 0 100 100"
                className="w-16 h-16 shrink-0"
                aria-label="S&F Logo"
              >
                <circle cx="50" cy="50" r="46" fill="#FDE047" stroke="#DC2626" strokeWidth="4" />
                <text
                  x="50"
                  y="60"
                  textAnchor="middle"
                  fill="#DC2626"
                  fontFamily="serif"
                  fontWeight="700"
                  fontSize="36"
                  letterSpacing="-1"
                >
                  S&amp;F
                </text>
              </svg>
              <div className="leading-snug">
                <h3 className="text-[16px] font-bold text-black">
                  บริษัท สยามฟีดแอนด์ฟู้ด จำกัด
                </h3>
                <p className="text-[13px] font-bold text-black">
                  85/198 ม.9 ต.บางเลน อ.บางใหญ่ จ.นนทบุรี 11140
                </p>
                <p className="text-[13px] font-bold text-black">
                  โทร. 02-0408244 FAX. 02-0408244 ต่อ 206
                </p>
              </div>
            </div>

            {/* Date Row */}
            <div className="flex items-center justify-between text-[13px] font-semibold text-black pt-0.5">
              <span className="font-mono text-[12px] text-neutral-700">
                {docMode === 'quotation' ? `เลขที่: ${quoteNo}` : ''}
              </span>
              <span>{docDate}</span>
            </div>

            {/* Boxed Blue-Bordered Document Title */}
            <div className="border-y border-[#2563EB] py-1.5 text-center">
              <h4 className="text-[15px] font-bold text-black">
                {docMode === 'pricelist'
                  ? 'ประกาศราคาชิ้นส่วนไก่ชำแหละ'
                  : 'ใบเสนอราคา / ประกาศราคาชิ้นส่วนไก่ชำแหละ'}
              </h4>
            </div>

            {/* Blue Period Line + Customer Meta */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-[13px]">
              <p className="font-semibold text-[#1D4ED8]">
                ประกาศราคาขายสินค้า เริ่มตั้งแต่วันที่ {period || '-'}
              </p>
              {(docMode === 'quotation' || customer.trim() !== '') && (
                <p className="text-[12px] text-black">
                  <span className="font-semibold">เรียน:</span> {customer || '-'}{' '}
                  {phone ? `(โทร. ${phone})` : ''}
                </p>
              )}
            </div>

            {/* Official Black-Bordered Table */}
            <div className="overflow-x-auto">
              <table className="w-full border-collapse border border-black text-[12.5px] leading-[1.35]">
                <thead>
                  <tr>
                    <th
                      scope="col"
                      className="border border-black px-2 py-1.5 font-bold text-center bg-white text-black"
                    >
                      รายการ
                    </th>
                    <th
                      scope="col"
                      className="border border-black px-2 py-1.5 font-bold text-center bg-white text-black whitespace-nowrap"
                    >
                      packaging
                    </th>
                    <th
                      scope="col"
                      className="border border-black px-2 py-1.5 font-bold text-center bg-[#FEF08A] text-black whitespace-nowrap"
                    >
                      ไซส์
                    </th>
                    {docMode === 'quotation' && (
                      <th
                        scope="col"
                        className="border border-black px-2 py-1.5 font-bold text-center bg-white text-black whitespace-nowrap"
                      >
                        จำนวน (กก.)
                      </th>
                    )}
                    <th
                      scope="col"
                      className="border border-black px-2 py-1.5 font-bold text-center bg-white text-black whitespace-nowrap"
                    >
                      ราคา บาท/กก.
                    </th>
                    {docMode === 'quotation' && (
                      <th
                        scope="col"
                        className="border border-black px-2 py-1.5 font-bold text-center bg-white text-black whitespace-nowrap"
                      >
                        รวม (฿)
                      </th>
                    )}
                    <th
                      scope="col"
                      className="border border-black px-1.5 py-1.5 bg-white no-print no-export w-7"
                    />
                  </tr>
                </thead>
                <tbody>
                  {lineRows.rows.length === 0 ? (
                    <tr>
                      <td
                        colSpan={docMode === 'quotation' ? 7 : 5}
                        className="border border-black px-3 py-6 text-center text-neutral-500"
                      >
                        ยังไม่มีรายการสินค้า กรุณาเพิ่มสินค้าจากแผงด้านซ้าย
                      </td>
                    </tr>
                  ) : (
                    lineRows.rows.map((row) => {
                      const priceColor =
                        row.product.id === 'p8'
                          ? '#15803D'
                          : row.product.id === 'p10'
                            ? '#DC2626'
                            : '#000000';

                      return (
                        <tr key={row.id}>
                          <td className="border border-black px-2 py-1 text-left font-semibold text-black">
                            {renderHighlightedProductName(row.product.name)}
                          </td>
                          <td className="border border-black px-2 py-1 text-center font-bold text-black whitespace-nowrap">
                            {row.product.pack}
                          </td>
                          <td className="border border-black px-2 py-1 text-center font-semibold text-black whitespace-nowrap">
                            {row.product.size}
                          </td>
                          {docMode === 'quotation' && (
                            <td className="border border-black px-2 py-1 text-right tabular-nums">
                              {isExporting ? (
                                <span className="font-semibold">{row.qty}</span>
                              ) : (
                                <input
                                  type="number"
                                  min={1}
                                  value={row.qty}
                                  onChange={(e) =>
                                    onUpdateQuoteQty(
                                      row.id,
                                      Math.max(1, parseInt(e.target.value || '1', 10))
                                    )
                                  }
                                  aria-label={`Quantity for ${row.product.name}`}
                                  className="w-16 rounded border border-neutral-300 px-1 py-0.5 text-right font-mono text-[12px] tabular-nums bg-white text-black"
                                />
                              )}
                            </td>
                          )}
                          <td
                            className="border border-black px-2 py-1 text-center font-bold tabular-nums whitespace-nowrap"
                            style={{ color: priceColor }}
                          >
                            {row.product.price}
                          </td>
                          {docMode === 'quotation' && (
                            <td className="border border-black px-2 py-1 text-right font-bold tabular-nums whitespace-nowrap">
                              {row.subtotal.toLocaleString()}
                            </td>
                          )}
                          <td className="border border-black px-1 py-1 text-center no-print no-export">
                            <button
                              type="button"
                              onClick={() => onRemoveQuoteItem(row.id)}
                              aria-label={`Remove ${row.product.name}`}
                              className="text-neutral-500 hover:text-[#DC2626] font-bold px-1 cursor-pointer"
                            >
                              ×
                            </button>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
                {docMode === 'quotation' && (
                  <tfoot>
                    <tr className="bg-neutral-50">
                      <td
                        colSpan={4}
                        className="border border-black px-2 py-1.5 text-right font-bold text-black"
                      >
                        รวมทั้งสิ้น
                      </td>
                      <td
                        colSpan={2}
                        className="border border-black px-2 py-1.5 text-right font-bold text-[#B3000F] tabular-nums"
                      >
                        {formatBaht(lineRows.total)}
                      </td>
                      <td className="border border-black no-print no-export" />
                    </tr>
                  </tfoot>
                )}
              </table>
            </div>

            {/* Footer Terms (Red Text matching 69.pdf) & Official Stamp + Signature */}
            <div className="pt-2 flex flex-col gap-3">
              <div className="text-[11.5px] leading-[1.45] text-[#DC2626] flex flex-col gap-0.5">
                <p>
                  <span className="font-bold">หมายเหตุ ;</span> ราคาดังกล่าวใช้สำหรับช่วงวันที่{' '}
                  {period || '1 ธันวาคม 2569 - 15 ธันวาคม 2569'}
                </p>
                <p className="pl-11">
                  ; ระยะเวลายืนราคา 15 วัน โดยประกาศราคาไม่เกินวันที่ 19 ของเดือนนี้
                  เพื่อใช้สำหรับส่งมอบสินค้าของรอบ 1-15 เดือนถัดไป
                </p>
                <p className="pl-12">
                  ประกาศราคาไม่เกินวันที่ 9 ของเดือนนี้ เพื่อใช้สำหรับส่งมอบสินค้าของรอบวันที่ 16-31
                  ของเดือนเดียวกัน
                </p>
                <p className="pl-11">
                  ; Lead time ในการสั่งซื้อ แจ้ง PO ยืนยันล่วงหน้า 3 วันก่อนถึงวันจัดส่งสินค้า
                  โดยต้องแจ้งก่อน 12.00 น.
                </p>
                <p className="pl-11">; อายุสินค้า 7 วัน หลังจากวันผลิต</p>
                <p className="pl-11">; ปริมาณสินค้าขั้นต่ำในการสั่งซื้อต่อรอบ 800 กก +/-10%</p>
                <p className="pl-11">; รอบการจัดส่งสินค้า จันทร์ - ศุกร์</p>
                <p className="pl-11">; Credit term ชำระเงินภายใน 2 วัน หลังจากตรวจรับสินค้า</p>
              </div>

              {/* Stamp & Signature Row */}
              <div className="grid grid-cols-12 items-end pt-2">
                <div className="col-span-7 flex justify-end pr-4">
                  {/* Blue Company Stamp SVG matching 69.pdf */}
                  <div className="flex flex-col items-center opacity-85 -rotate-2 select-none">
                    <svg viewBox="0 0 180 56" className="w-36 h-12" aria-hidden="true">
                      <rect
                        x="28"
                        y="4"
                        width="124"
                        height="30"
                        rx="6"
                        fill="none"
                        stroke="#1E3A8A"
                        strokeWidth="2.5"
                      />
                      <text
                        x="90"
                        y="25"
                        textAnchor="middle"
                        fill="#1E3A8A"
                        fontWeight="800"
                        fontSize="20"
                        letterSpacing="2"
                      >
                        S &amp; F
                      </text>
                      <text
                        x="90"
                        y="44"
                        textAnchor="middle"
                        fill="#1E3A8A"
                        fontWeight="700"
                        fontSize="10"
                      >
                        บริษัท สยามฟีดแอนด์ฟู้ด จำกัด
                      </text>
                      <text
                        x="90"
                        y="54"
                        textAnchor="middle"
                        fill="#1E3A8A"
                        fontWeight="700"
                        fontSize="8.5"
                        letterSpacing="0.5"
                      >
                        SIAM FEED AND FOOD
                      </text>
                    </svg>
                  </div>
                </div>

                <div className="col-span-5 text-center text-[12.5px] text-black flex flex-col items-center">
                  <p className="mb-7">ขอแสดงความนับถือ</p>
                  <p className="font-bold">นรินทร์ ยุรยาตร์สัมพันธ์</p>
                  <p>ผู้จัดการฝ่ายขายไก่สดภายในประเทศ</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <SendEmailModal
        isOpen={isEmailModalOpen}
        onClose={() => setIsEmailModalOpen(false)}
        defaultSubject={emailSummary.subject}
        defaultBody={emailSummary.body}
        onDownloadPdf={handleDownloadPdf}
        onCopySuccess={() => onShowToast(t.toastEmailCopied)}
        t={t}
      />
    </section>
  );
}
