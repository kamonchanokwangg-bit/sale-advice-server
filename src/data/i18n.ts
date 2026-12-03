import type { Language } from '../types';

export interface TranslationDict {
  companyShort: string;
  companyFull: string;
  brandSub: string;
  navSummary: string;
  navProducts: string;
  navQuotation: string;
  navSummaryShort: string;
  navProductsShort: string;
  navQuoteShort: string;
  signInGmail: string;
  syncStatusLabel: string;
  syncLocal: string;
  syncSynced: string;
  kpiIncome: string;
  kpiExpense: string;
  kpiProfit: string;
  chartTitle: string;
  chartSub: string;
  incomeLabel: string;
  expenseLabel: string;
  quickAddTitle: string;
  fieldDesc: string;
  fieldDescPlaceholder: string;
  fieldAmount: string;
  fieldDate: string;
  btnSaveTx: string;
  recentTxTitle: string;
  emptyTx: string;
  colDate: string;
  colDesc: string;
  colType: string;
  colAmount: string;
  pricePeriodBadge: string;
  catalogTitle: string;
  catalogSub: string;
  searchPlaceholder: string;
  catAll: string;
  catBreast: string;
  catWing: string;
  catOffal: string;
  catGrilled: string;
  bestSellerBadge: string;
  proteinLabel: string;
  packPrefix: string;
  perKg: string;
  btnSelect: string;
  cartTitle: string;
  emptyCart: string;
  discountNotice: string;
  discountLabel: string;
  cartTotal: string;
  btnRecordSale: string;
  btnToQuote: string;
  quoteSetupTitle: string;
  quoteCustomer: string;
  quotePhone: string;
  quotePeriod: string;
  quoteAddItem: string;
  btnSaveQuote: string;
  btnPrintQuote: string;
  savedQuotesTitle: string;
  quoteDocBadge: string;
  quoteDocAddress: string;
  quoteDocTel: string;
  quoteToLabel: string;
  quotePeriodLabel: string;
  quoteColItem: string;
  quoteColPack: string;
  quoteColSize: string;
  quoteColQty: string;
  quoteColUnit: string;
  quoteColSub: string;
  quoteGrandTotal: string;
  quoteTermsTitle: string;
  quoteTermsList: string[];
  quoteSincerely: string;
  quoteManagerName: string;
  quoteManagerRole: string;
  authModalTitle: string;
  authModalDesc: string;
  authEmailLabel: string;
  authEmailPlaceholder: string;
  authSignOut: string;
  toastTxSaved: string;
  toastTxDeleted: string;
  toastCartEmpty: string;
  toastSaleRecorded: string;
  toastQuoteSaved: string;
  toastSignedIn: string;
  toastSignedOut: string;
  quoteModeLabel: string;
  quoteModePriceList: string;
  quoteModeOrder: string;
  quoteDocDateLabel: string;
  quoteLoadAllBtn: string;
  btnDownloadPdf: string;
  btnDownloadPng: string;
  btnSendEmail: string;
  emailModalTitle: string;
  emailToLabel: string;
  emailSubjectLabel: string;
  emailMessageLabel: string;
  emailOpenAppBtn: string;
  emailDownloadAttachBtn: string;
  emailCopyTextBtn: string;
  toastPdfDownloaded: string;
  toastPngDownloaded: string;
  toastEmailCopied: string;
}

export const I18N: Record<Language, TranslationDict> = {
  th: {
    companyShort: 'สยามฟีดแอนด์ฟู้ด',
    companyFull: 'บริษัท สยามฟีดแอนด์ฟู้ด จำกัด • ระบบบันทึกรายรับรายจ่าย',
    brandSub: 'ไก่นำโชค • บัญชี & เสนอราคา',
    navSummary: 'สรุปภาพรวม 7 วัน',
    navProducts: 'เลือกซื้อสินค้า',
    navQuotation: 'ใบเสนอราคา',
    navSummaryShort: 'สรุป',
    navProductsShort: 'เลือกซื้อ',
    navQuoteShort: 'เสนอราคา',
    signInGmail: 'เข้าสู่ระบบ Gmail',
    syncStatusLabel: 'Firebase Cloud',
    syncLocal: 'Local',
    syncSynced: 'Synced',
    kpiIncome: 'รายรับรวม (7 วัน)',
    kpiExpense: 'รายจ่ายรวม (7 วัน)',
    kpiProfit: 'กำไรสุทธิ (7 วัน)',
    chartTitle: 'กราฟแท่งสรุปรายรับ-รายจ่าย 7 วันล่าสุด',
    chartSub: 'อัปเดตอัตโนมัติและบันทึกในเครื่อง + Firebase',
    incomeLabel: 'รายรับ',
    expenseLabel: 'รายจ่าย',
    quickAddTitle: 'บันทึกรายการใหม่',
    fieldDesc: 'รายละเอียด',
    fieldDescPlaceholder: 'เช่น ขายส่งเนื้ออกไก่ / ค่าขนส่ง',
    fieldAmount: 'จำนวนเงิน (฿)',
    fieldDate: 'วันที่',
    btnSaveTx: 'บันทึกรายการ',
    recentTxTitle: 'รายการบันทึกล่าสุด',
    emptyTx: 'ยังไม่มีรายการบันทึก กดเพิ่มรายการทางด้านบน',
    colDate: 'วันที่',
    colDesc: 'รายการ',
    colType: 'ประเภท',
    colAmount: 'จำนวนเงิน',
    pricePeriodBadge: 'ประกาศราคา 1 – 15 ธันวาคม 2569',
    catalogTitle: 'รายการชิ้นส่วนไก่สด & ไก่ย่างเขาสวนกวาง',
    catalogSub: 'ข้อมูลโภชนาการโปรตีนต่อ 100 กรัม จาก price.jpeg และราคาส่งตามใบประกาศ 69.pdf',
    searchPlaceholder: 'ค้นหาชิ้นส่วนไก่...',
    catAll: 'ทั้งหมด',
    catBreast: 'อก/สันใน',
    catWing: 'ปีก/น่อง/สะโพก',
    catOffal: 'ขา/ข้อ/เครื่องใน',
    catGrilled: 'ไก่ย่างเขาสวนกวาง',
    bestSellerBadge: 'ขายดี',
    proteinLabel: 'โปรตีน',
    packPrefix: 'บรรจุ',
    perKg: '/กก.',
    btnSelect: 'เลือก',
    cartTitle: 'รายการที่เลือกซื้อ',
    emptyCart: 'ยังไม่ได้เลือกสินค้า',
    discountNotice: 'เรทส่วนลด: 50+ กก. ลด ฿1/กก. • 100+ กก. ลด ฿2/กก.',
    discountLabel: 'น้ำหนักรวม / ส่วนลดปริมาณ',
    cartTotal: 'ยอดรวมสุทธิ',
    btnRecordSale: 'บันทึกเป็นรายรับ',
    btnToQuote: 'สร้างใบเสนอราคาจากรายการนี้',
    quoteSetupTitle: 'ข้อมูลลูกค้า & ใบเสนอราคา',
    quoteCustomer: 'ชื่อลูกค้า / บริษัท',
    quotePhone: 'เบอร์โทรติดต่อ',
    quotePeriod: 'รอบราคาสินค้า',
    quoteAddItem: 'เพิ่มสินค้าในใบเสนอราคา',
    btnSaveQuote: 'บันทึกใบเสนอราคา',
    btnPrintQuote: 'พิมพ์ / บันทึก PDF',
    savedQuotesTitle: 'ใบเสนอราคาที่บันทึกไว้',
    quoteDocBadge: 'ใบเสนอราคา / ประกาศราคา',
    quoteDocAddress: '85/198 ม.9 ต.บางเลน อ.บางใหญ่ จ.นนทบุรี 11140',
    quoteDocTel: 'โทร. 02-0408244 FAX. 02-0408244 ต่อ 206',
    quoteToLabel: 'เรียน / ลูกค้า:',
    quotePeriodLabel: 'ช่วงเวลาใช้ราคา:',
    quoteColItem: 'รายการ',
    quoteColPack: 'Packaging',
    quoteColSize: 'ไซส์',
    quoteColQty: 'จำนวน (กก.)',
    quoteColUnit: 'บาท/กก.',
    quoteColSub: 'รวม (฿)',
    quoteGrandTotal: 'รวมทั้งสิ้น',
    quoteTermsTitle: 'หมายเหตุและเงื่อนไข (อ้างอิง ใบเสนอราคา 69.pdf):',
    quoteTermsList: [
      'ระยะเวลายืนราคา 15 วัน (ประกาศราคาไม่เกินวันที่ 9 และ 19 ของเดือน)',
      'Lead time: แจ้ง PO ยืนยันล่วงหน้า 3 วันก่อนวันจัดส่ง (ก่อน 12.00 น.)',
      'อายุสินค้า 7 วันหลังจากวันผลิต • ปริมาณขั้นต่ำต่อรอบ 800 กก. +/- 10%',
      'รอบการจัดส่ง จันทร์–ศุกร์ • Credit term ชำระเงินภายใน 2 วันหลังตรวจรับสินค้า',
    ],
    quoteSincerely: 'ขอแสดงความนับถือ',
    quoteManagerName: 'นรินทร์ ยุรยาตร์สัมพันธ์',
    quoteManagerRole: 'ผู้จัดการฝ่ายขายไก่สดภายในประเทศ',
    authModalTitle: 'ซิงค์ข้อมูล Firebase (sale-advice-server)',
    authModalDesc:
      'เข้าสู่ระบบด้วยบัญชี Gmail เพื่อซิงค์ข้อมูลรายรับรายจ่ายและใบเสนอราคาไปยังโปรเจกต์ Firebase: sale-advice-server (ข้อมูลในเครื่องยังคงอยู่ตลอดแม้ปิดเบราว์เซอร์)',
    authEmailLabel: 'บัญชี Gmail สำหรับซิงค์',
    authEmailPlaceholder: 'sale.siamfeed@gmail.com',
    authSignOut: 'ออกจากระบบ',
    toastTxSaved: 'บันทึกข้อมูลเรียบร้อยแล้ว',
    toastTxDeleted: 'ลบรายการเรียบร้อยแล้ว',
    toastCartEmpty: 'กรุณาเลือกสินค้าก่อนดำเนินการ',
    toastSaleRecorded: 'บันทึกรายรับจากการขายเรียบร้อย',
    toastQuoteSaved: 'บันทึกใบเสนอราคาเรียบร้อยแล้ว',
    toastSignedIn: 'เชื่อมต่อบัญชี Gmail (sale-advice-server) สำเร็จ',
    toastSignedOut: 'ออกจากระบบแล้ว (ข้อมูลในเครื่องยังอยู่)',
    quoteModeLabel: 'รูปแบบเอกสาร',
    quoteModePriceList: 'ประกาศราคา (PDF)',
    quoteModeOrder: 'ใบเสนอราคา (คิดยอดรวม)',
    quoteDocDateLabel: 'วันที่บนเอกสาร',
    quoteLoadAllBtn: 'โหลดครบ 25 รายการ (ตาม 69.pdf)',
    btnDownloadPdf: 'ดาวน์โหลด PDF',
    btnDownloadPng: 'ดาวน์โหลด PNG',
    btnSendEmail: 'ส่งเข้า E-mail',
    emailModalTitle: 'ส่งใบเสนอราคาทาง E-mail',
    emailToLabel: 'อีเมลผู้รับ (To)',
    emailSubjectLabel: 'หัวข้ออีเมล (Subject)',
    emailMessageLabel: 'รายละเอียดใบเสนอราคา',
    emailOpenAppBtn: 'เปิดโปรแกรม E-mail เพื่อส่ง',
    emailDownloadAttachBtn: 'ดาวน์โหลด PDF แนบไฟล์',
    emailCopyTextBtn: 'คัดลอกข้อความ',
    toastPdfDownloaded: 'ดาวน์โหลดไฟล์ PDF เรียบร้อยแล้ว',
    toastPngDownloaded: 'ดาวน์โหลดรูปภาพ PNG เรียบร้อยแล้ว',
    toastEmailCopied: 'คัดลอกข้อความใบเสนอราคาแล้ว',
  },
  en: {
    companyShort: 'Siam Feed & Food',
    companyFull: 'Siam Feed & Food Co., Ltd. • Income & Expense Tracker',
    brandSub: 'Kai Num Chok • Ledger & Quotes',
    navSummary: '7-Day Summary',
    navProducts: 'Select Products',
    navQuotation: 'Quotation',
    navSummaryShort: 'Summary',
    navProductsShort: 'Products',
    navQuoteShort: 'Quote',
    signInGmail: 'Sign in with Gmail',
    syncStatusLabel: 'Firebase Cloud',
    syncLocal: 'Local',
    syncSynced: 'Synced',
    kpiIncome: 'Total Income (7D)',
    kpiExpense: 'Total Expense (7D)',
    kpiProfit: 'Net Profit (7D)',
    chartTitle: 'Last 7 Days Income & Expense',
    chartSub: 'Auto-saved locally & synced to Firebase',
    incomeLabel: 'Income',
    expenseLabel: 'Expense',
    quickAddTitle: 'Record Transaction',
    fieldDesc: 'Description',
    fieldDescPlaceholder: 'e.g. Wholesale chicken breast / Delivery fuel',
    fieldAmount: 'Amount (฿)',
    fieldDate: 'Date',
    btnSaveTx: 'Save Transaction',
    recentTxTitle: 'Recent Transactions',
    emptyTx: 'No transactions recorded yet. Add your first entry above.',
    colDate: 'Date',
    colDesc: 'Description',
    colType: 'Type',
    colAmount: 'Amount',
    pricePeriodBadge: 'Price Bulletin: 1 – 15 Dec 2026',
    catalogTitle: 'Fresh Chicken Cuts & Grilled Chicken',
    catalogSub: 'Protein per 100g from price.jpeg & wholesale prices from 69.pdf',
    searchPlaceholder: 'Search chicken cuts...',
    catAll: 'All',
    catBreast: 'Breast / Tenderloin',
    catWing: 'Wings / Drumstick / Thigh',
    catOffal: 'Feet / Joint / Offal',
    catGrilled: 'Khao Suan Kwang Grilled',
    bestSellerBadge: 'Best Seller',
    proteinLabel: 'Protein',
    packPrefix: 'Pack',
    perKg: '/kg',
    btnSelect: 'Add',
    cartTitle: 'Selected Items',
    emptyCart: 'No items selected yet',
    discountNotice: 'Volume discount: 50+ kg -฿1/kg • 100+ kg -฿2/kg',
    discountLabel: 'Total Weight / Volume Discount',
    cartTotal: 'Net Total',
    btnRecordSale: 'Record as Income',
    btnToQuote: 'Create Quotation',
    quoteSetupTitle: 'Customer & Quotation Setup',
    quoteCustomer: 'Customer / Company',
    quotePhone: 'Phone',
    quotePeriod: 'Price Validity Period',
    quoteAddItem: 'Add Product to Quote',
    btnSaveQuote: 'Save Quotation',
    btnPrintQuote: 'Print / Save PDF',
    savedQuotesTitle: 'Saved Quotations',
    quoteDocBadge: 'Quotation / Price Announcement',
    quoteDocAddress: '85/198 Moo 9, Bang Len, Bang Yai, Nonthaburi 11140',
    quoteDocTel: 'Tel. 02-0408244 FAX. 02-0408244 Ext. 206',
    quoteToLabel: 'Attn / Customer:',
    quotePeriodLabel: 'Price Validity:',
    quoteColItem: 'Item',
    quoteColPack: 'Packaging',
    quoteColSize: 'Size',
    quoteColQty: 'Qty (kg)',
    quoteColUnit: '฿/kg',
    quoteColSub: 'Subtotal (฿)',
    quoteGrandTotal: 'Grand Total',
    quoteTermsTitle: 'Terms & Conditions (Ref: Quotation 69.pdf):',
    quoteTermsList: [
      'Price valid for 15 days (announced before the 9th and 19th of each month)',
      'Lead time: Confirm PO 3 days prior to delivery (before 12:00 PM)',
      'Shelf life 7 days from production • Minimum order 800 kg +/- 10%',
      'Delivery Mon–Fri • Credit term: payment within 2 days after inspection',
    ],
    quoteSincerely: 'Sincerely yours,',
    quoteManagerName: 'Narin Yurayatsamphan',
    quoteManagerRole: 'Domestic Fresh Chicken Sales Manager',
    authModalTitle: 'Firebase Sync (sale-advice-server)',
    authModalDesc:
      'Sign in with Gmail to sync ledger & quotations to Firebase project: sale-advice-server (local data remains persisted offline).',
    authEmailLabel: 'Gmail Account',
    authEmailPlaceholder: 'sale.siamfeed@gmail.com',
    authSignOut: 'Sign out',
    toastTxSaved: 'Transaction saved',
    toastTxDeleted: 'Transaction deleted',
    toastCartEmpty: 'Please select items first',
    toastSaleRecorded: 'Sale recorded as income',
    toastQuoteSaved: 'Quotation saved',
    toastSignedIn: 'Connected Gmail account (sale-advice-server)',
    toastSignedOut: 'Signed out (local data preserved)',
    quoteModeLabel: 'Document Format',
    quoteModePriceList: 'Price List (PDF)',
    quoteModeOrder: 'Quotation (With Totals)',
    quoteDocDateLabel: 'Document Date',
    quoteLoadAllBtn: 'Load All 25 Items (69.pdf)',
    btnDownloadPdf: 'Download PDF',
    btnDownloadPng: 'Download PNG',
    btnSendEmail: 'Send to E-mail',
    emailModalTitle: 'Send Quotation via E-mail',
    emailToLabel: 'Recipient E-mail (To)',
    emailSubjectLabel: 'Subject',
    emailMessageLabel: 'Quotation Summary',
    emailOpenAppBtn: 'Open E-mail App to Send',
    emailDownloadAttachBtn: 'Download PDF Attachment',
    emailCopyTextBtn: 'Copy Text',
    toastPdfDownloaded: 'PDF downloaded successfully',
    toastPngDownloaded: 'PNG image downloaded successfully',
    toastEmailCopied: 'Quotation details copied to clipboard',
  },
  zh: {
    companyShort: '暹罗饲料食品',
    companyFull: '暹罗饲料食品有限公司 • 收支记账系统',
    brandSub: '好运鸡 • 账目与报价',
    navSummary: '7天收支汇总',
    navProducts: '选购鸡肉产品',
    navQuotation: '生成报价单',
    navSummaryShort: '汇总',
    navProductsShort: '选购',
    navQuoteShort: '报价单',
    signInGmail: 'Gmail 登录',
    syncStatusLabel: 'Firebase Cloud',
    syncLocal: '本地',
    syncSynced: '已同步',
    kpiIncome: '7天总收入',
    kpiExpense: '7天总支出',
    kpiProfit: '7天净利润',
    chartTitle: '最近7天收支柱状图',
    chartSub: '自动本地保存并同步至 Firebase',
    incomeLabel: '收入',
    expenseLabel: '支出',
    quickAddTitle: '新增收支记录',
    fieldDesc: '项目说明',
    fieldDescPlaceholder: '例如：鸡胸肉批发 / 冷链运费',
    fieldAmount: '金额 (฿)',
    fieldDate: '日期',
    btnSaveTx: '保存记录',
    recentTxTitle: '最近交易明细',
    emptyTx: '暂无交易记录，请在上方添加第一笔账目。',
    colDate: '日期',
    colDesc: '项目',
    colType: '类型',
    colAmount: '金额',
    pricePeriodBadge: '报价公告：2026年12月1日 – 15日',
    catalogTitle: '鲜鸡分割部位 & 烤鸡批发目录',
    catalogSub: '营养数据来自 price.jpeg，批发价来自 69.pdf',
    searchPlaceholder: '搜索鸡肉部位...',
    catAll: '全部',
    catBreast: '鸡胸 / 鸡柳',
    catWing: '鸡翅 / 鸡腿 / 琵琶腿',
    catOffal: '鸡爪 / 关节 / 内脏',
    catGrilled: '考算光烤鸡',
    bestSellerBadge: '热销',
    proteinLabel: '蛋白质',
    packPrefix: '规格',
    perKg: '/公斤',
    btnSelect: '加入',
    cartTitle: '已选商品',
    emptyCart: '尚未选择商品',
    discountNotice: '阶梯优惠：50+ 公斤减 ฿1/公斤 • 100+ 公斤减 ฿2/公斤',
    discountLabel: '总重量 / 阶梯优惠',
    cartTotal: '净合计',
    btnRecordSale: '记为收入',
    btnToQuote: '生成报价单',
    quoteSetupTitle: '客户与报价信息',
    quoteCustomer: '客户 / 公司名称',
    quotePhone: '联系电话',
    quotePeriod: '报价有效期',
    quoteAddItem: '添加商品到报价单',
    btnSaveQuote: '保存报价单',
    btnPrintQuote: '打印 / 导出 PDF',
    savedQuotesTitle: '已保存报价单',
    quoteDocBadge: '报价单 / 价格公告',
    quoteDocAddress: '85/198 Moo 9, Bang Len, Bang Yai, Nonthaburi 11140',
    quoteDocTel: '电话 02-0408244 传真 02-0408244 转 206',
    quoteToLabel: '致 / 客户：',
    quotePeriodLabel: '报价适用期：',
    quoteColItem: '品名',
    quoteColPack: '包装',
    quoteColSize: '规格',
    quoteColQty: '数量 (公斤)',
    quoteColUnit: '单价 (฿/公斤)',
    quoteColSub: '小计 (฿)',
    quoteGrandTotal: '总计',
    quoteTermsTitle: '备注与条款（参考报价单 69.pdf）：',
    quoteTermsList: [
      '报价有效期15天（每月9日及19日前发布新价）',
      '交货期：请于发货前3天（12:00前）确认采购订单 PO',
      '保质期自生产日起7天 • 单次最低起订量 800 公斤 +/- 10%',
      '周一至周五配送 • 账期：验货后2日内付款',
    ],
    quoteSincerely: '此致敬礼',
    quoteManagerName: 'Narin Yurayatsamphan',
    quoteManagerRole: '国内鲜鸡销售经理',
    authModalTitle: 'Firebase 云同步 (sale-advice-server)',
    authModalDesc: '使用 Gmail 登录以将数据同步至 Firebase 项目: sale-advice-server（本地数据离线保留）',
    authEmailLabel: 'Gmail 账户',
    authEmailPlaceholder: 'sale.siamfeed@gmail.com',
    authSignOut: '退出登录',
    toastTxSaved: '记录已保存',
    toastTxDeleted: '记录已删除',
    toastCartEmpty: '请先选择商品',
    toastSaleRecorded: '已将订单记为收入',
    toastQuoteSaved: '报价单已保存',
    toastSignedIn: 'Gmail 同步连接成功 (sale-advice-server)',
    toastSignedOut: '已退出登录（本地数据已保留）',
    quoteModeLabel: '文档格式',
    quoteModePriceList: '价格公告 (PDF)',
    quoteModeOrder: '报价单 (含数量金额)',
    quoteDocDateLabel: '文档日期',
    quoteLoadAllBtn: '加载全部25项 (69.pdf)',
    btnDownloadPdf: '下载 PDF',
    btnDownloadPng: '下载 PNG',
    btnSendEmail: '发送至 E-mail',
    emailModalTitle: '通过 E-mail 发送报价单',
    emailToLabel: '收件人邮箱 (To)',
    emailSubjectLabel: '邮件主题 (Subject)',
    emailMessageLabel: '报价单正文内容',
    emailOpenAppBtn: '打开邮件客户端发送',
    emailDownloadAttachBtn: '下载 PDF 附件',
    emailCopyTextBtn: '复制正文',
    toastPdfDownloaded: 'PDF 下载成功',
    toastPngDownloaded: 'PNG 图片下载成功',
    toastEmailCopied: '报价单内容已复制',
  },
  my: {
    companyShort: 'Siam Feed & Food',
    companyFull: 'Siam Feed & Food Co., Ltd. • ဝင်ငွေ/ထွက်ငွေ စာရင်း',
    brandSub: 'ကြက်သားလုပ်ငန်း • စာရင်းနှင့် ဈေးနှုန်း',
    navSummary: '၇ ရက် အနှစ်ချုပ်',
    navProducts: 'ကြက်သား ဝယ်ယူရန်',
    navQuotation: 'ဈေးနှုန်းကမ်းလှမ်းလွှာ',
    navSummaryShort: 'အနှစ်ချုပ်',
    navProductsShort: 'ဝယ်ယူရန်',
    navQuoteShort: 'ကမ်းလှမ်းလွှာ',
    signInGmail: 'Gmail ဖြင့်ဝင်ရန်',
    syncStatusLabel: 'Firebase Cloud',
    syncLocal: 'Local',
    syncSynced: 'Synced',
    kpiIncome: 'စုစုပေါင်း ဝင်ငွေ (၇ ရက်)',
    kpiExpense: 'စုစုပေါင်း ထွက်ငွေ (၇ ရက်)',
    kpiProfit: 'အသားတင်အမြတ် (၇ ရက်)',
    chartTitle: 'နောက်ဆုံး ၇ ရက် ဝင်ငွေ/ထွက်ငွေ ဇယား',
    chartSub: 'စက်ထဲတွင်သိမ်းပြီး Firebase သို့ ချိတ်ဆက်မည်',
    incomeLabel: 'ဝင်ငွေ',
    expenseLabel: 'ထွက်ငွေ',
    quickAddTitle: 'စာရင်းအသစ်သွင်းရန်',
    fieldDesc: 'အကြောင်းအရာ',
    fieldDescPlaceholder: 'ဥပမာ - ကြက်ရင်ပုံသားရောင်းရငွေ / ပို့ဆောင်ခ',
    fieldAmount: 'ငွေပမာဏ (฿)',
    fieldDate: 'ရက်စွဲ',
    btnSaveTx: 'သိမ်းဆည်းမည်',
    recentTxTitle: 'လတ်တလော စာရင်းများ',
    emptyTx: 'စာရင်းမရှိသေးပါ။ အပေါ်မှ စာရင်းအသစ်ထည့်ပါ။',
    colDate: 'ရက်စွဲ',
    colDesc: 'အကြောင်းအရာ',
    colType: 'အမျိုးအစား',
    colAmount: 'ငွေပမာဏ',
    pricePeriodBadge: 'ဈေးနှုန်းကြေညာချက် ၁ – ၁၅ ဒီဇင်ဘာ ၂၀၂၆',
    catalogTitle: 'ကြက်သားအစိတ်အပိုင်းနှင့် ကြက်ကင်စာရင်း',
    catalogSub: 'price.jpeg မှ ပရိုတင်းနှင့် 69.pdf မှ လက်ကားဈေးနှုန်းများ',
    searchPlaceholder: 'ကြက်သားအမျိုးအစား ရှာဖွေရန်...',
    catAll: 'အားလုံး',
    catBreast: 'ရင်ပုံ / အတွင်းသား',
    catWing: 'တောင်ပံ / ပေါင် / ခြေသလုံး',
    catOffal: 'ခြေထောက် / အဆစ် / ကလီစာ',
    catGrilled: 'ခေါ်စွမ်ကွမ် ကြက်ကင်',
    bestSellerBadge: 'အရောင်းရဆုံး',
    proteinLabel: 'ပရိုတင်း',
    packPrefix: 'ထုပ်ပိုးမှု',
    perKg: '/ကီလို',
    btnSelect: 'ရွေးမည်',
    cartTitle: 'ရွေးချယ်ထားသော ပစ္စည်းများ',
    emptyCart: 'ပစ္စည်းမရွေးချယ်ရသေးပါ',
    discountNotice: 'လျှော့ဈေးနှုန်း: 50+ kg -฿1/kg • 100+ kg -฿2/kg',
    discountLabel: 'စုစုပေါင်းအလေးချိန် / လျှော့ဈေး',
    cartTotal: 'စုစုပေါင်း',
    btnRecordSale: 'ဝင်ငွေအဖြစ်သိမ်းရန်',
    btnToQuote: 'ဈေးနှုန်းကမ်းလှမ်းလွှာ ပြုလုပ်ရန်',
    quoteSetupTitle: 'ဝယ်သူနှင့် ဈေးနှုန်းအချက်အလက်',
    quoteCustomer: 'ဝယ်သူ / ကုမ္ပဏီအမည်',
    quotePhone: 'ဖုန်းနံပါတ်',
    quotePeriod: 'ဈေးနှုန်းသက်တမ်း',
    quoteAddItem: 'ပစ္စည်းထပ်ထည့်ရန်',
    btnSaveQuote: 'ကမ်းလှမ်းလွှာသိမ်းရန်',
    btnPrintQuote: 'ပရင့်ထုတ်ရန် / PDF',
    savedQuotesTitle: 'သိမ်းဆည်းထားသော ကမ်းလှမ်းလွှာများ',
    quoteDocBadge: 'ဈေးနှုန်းကမ်းလှမ်းလွှာ / ကြေညာချက်',
    quoteDocAddress: '85/198 Moo 9, Bang Len, Bang Yai, Nonthaburi 11140',
    quoteDocTel: 'Tel. 02-0408244 FAX. 02-0408244 Ext. 206',
    quoteToLabel: 'ဝယ်သူ:',
    quotePeriodLabel: 'ဈေးနှုန်းအသုံးပြုကာလ:',
    quoteColItem: 'ပစ္စည်းအမည်',
    quoteColPack: 'ထုပ်ပိုးမှု',
    quoteColSize: 'အရွယ်အစား',
    quoteColQty: 'အရေအတွက် (ကီလို)',
    quoteColUnit: '฿/ကီလို',
    quoteColSub: 'စုစုပေါင်း (฿)',
    quoteGrandTotal: 'စုစုပေါင်းကျသင့်ငွေ',
    quoteTermsTitle: 'စည်းကမ်းချက်များ (69.pdf အရ):',
    quoteTermsList: [
      'ဈေးနှုန်းသက်တမ်း ၁၅ ရက် (လစဉ် ၉ ရက်နှင့် ၁၉ ရက် မတိုင်မီကြေညာသည်)',
      'Lead time: ပို့ဆောင်မည့်ရက်မတိုင်မီ ၃ ရက်အလို PO အတည်ပြုပေးရန် (မွန်းတည့် ၁၂:၀၀ မတိုင်မီ)',
      'ထုတ်လုပ်ပြီး ၇ ရက်အတွင်း အသုံးပြုနိုင်သည် • အနည်းဆုံးမှာယူမှု 800 kg +/- 10%',
      'ပို့ဆောင်ရက် တနင်္လာ–သောကြာ • စစ်ဆေးလက်ခံပြီး ၂ ရက်အတွင်း ငွေပေးချေရန်',
    ],
    quoteSincerely: 'လေးစားစွာဖြင့်',
    quoteManagerName: 'Narin Yurayatsamphan',
    quoteManagerRole: 'ပြည်တွင်းကြက်သားအရောင်းမန်နေဂျာ',
    authModalTitle: 'Firebase ချိတ်ဆက်မှု (sale-advice-server)',
    authModalDesc: 'Gmail ဖြင့်ဝင်၍ sale-advice-server Firebase တွင် သိမ်းဆည်းပါ',
    authEmailLabel: 'Gmail အကောင့်',
    authEmailPlaceholder: 'sale.siamfeed@gmail.com',
    authSignOut: 'ထွက်ရန်',
    toastTxSaved: 'စာရင်းသိမ်းဆည်းပြီးပါပြီ',
    toastTxDeleted: 'စာရင်းဖျက်ပြီးပါပြီ',
    toastCartEmpty: 'ကျေးဇူးပြု၍ ပစ္စည်းအရင်ရွေးချယ်ပါ',
    toastSaleRecorded: 'ရောင်းရငွေအဖြစ် သိမ်းဆည်းပြီးပါပြီ',
    toastQuoteSaved: 'ကမ်းလှမ်းလွှာ သိမ်းဆည်းပြီးပါပြီ',
    toastSignedIn: 'Gmail ချိတ်ဆက်မှု အောင်မြင်ပါသည်',
    toastSignedOut: 'အကောင့်မှ ထွက်ပြီးပါပြီ',
    quoteModeLabel: 'စာရွက်စာတမ်းပုံစံ',
    quoteModePriceList: 'ဈေးနှုန်းကြေညာချက် (PDF)',
    quoteModeOrder: 'ကမ်းလှမ်းလွှာ (စုစုပေါင်းပါ)',
    quoteDocDateLabel: 'စာရွက်စာတမ်းရက်စွဲ',
    quoteLoadAllBtn: '၂၅ မျိုးလုံးထည့်ရန် (69.pdf)',
    btnDownloadPdf: 'PDF ဒေါင်းလုဒ်လုပ်ရန်',
    btnDownloadPng: 'PNG ဒေါင်းလုဒ်လုပ်ရန်',
    btnSendEmail: 'E-mail သို့ပို့ရန်',
    emailModalTitle: 'ဈေးနှုန်းကမ်းလှမ်းလွှာ E-mail ဖြင့်ပို့ရန်',
    emailToLabel: 'လက်ခံမည့် E-mail (To)',
    emailSubjectLabel: 'ခေါင်းစဉ် (Subject)',
    emailMessageLabel: 'ကမ်းလှမ်းလွှာအချက်အလက်',
    emailOpenAppBtn: 'E-mail အက်ပ်ဖြင့်ပို့ရန်',
    emailDownloadAttachBtn: 'PDF ဖိုင်ဒေါင်းလုဒ်လုပ်ရန်',
    emailCopyTextBtn: 'စာသားကူးယူရန်',
    toastPdfDownloaded: 'PDF ဖိုင် ဒေါင်းလုဒ်လုပ်ပြီးပါပြီ',
    toastPngDownloaded: 'PNG ပုံ ဒေါင်းလုဒ်လုပ်ပြီးပါပြီ',
    toastEmailCopied: 'ကမ်းလှမ်းလွှာစာသား ကူးယူပြီးပါပြီ',
  },
};
