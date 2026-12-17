import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  LayoutDashboard,
  Receipt,
  Package,
  Users,
  Wallet,
  BarChart3,
  ShieldCheck,
  Sparkles,
  Settings,
  ScanBarcode,
  Search,
  Plus,
  Minus,
  Trash2,
  CheckCircle2,
  AlertCircle,
  Clock,
  Globe,
  LogOut,
  Menu,
  X,
  CreditCard,
  Banknote,
  Smartphone,
  ArrowRightLeft,
  ShoppingBag,
  TrendingDown,
  Mic,
  MicOff,
  Award,
  Lock,
  Crown,
  Printer,
  Edit3,
  ChevronRight,
  Store,
  Scale,
  RotateCcw,
  Send
} from 'lucide-react';

// ============================================================================
// 1. MULTI-LANGUAGE DICTIONARY (English, Tamil, Hindi, Telugu)
// ============================================================================
const TRANSLATIONS = {
  en: {
    appName: 'SmartBill',
    dashboard: 'Dashboard',
    bills: 'Bills & Invoices',
    stock: 'Product & Stock',
    customers: 'Customers',
    payments: 'Payments',
    reports: 'Reports',
    staff: 'Staff & Permissions',
    extras: 'Extra Features',
    settings: 'Business Settings',
    more: 'More',
    totalSales: 'Total Sales',
    numBills: 'Number of Bills',
    amountReceived: 'Amount Received',
    pendingAmount: 'Pending Amount',
    gstSummary: 'GST Summary',
    newBill: 'New Bill (POS)',
    invoiceHistory: 'Invoices',
    scanBarcode: 'Scan Barcode',
    searchProduct: 'Search product or barcode...',
    selectCustomer: 'Select Customer',
    walkIn: 'Walk-in Customer',
    generateBill: 'Generate Bill & Pay',
    cashReceived: 'Cash / Amount Received',
    changeToReturn: 'Balance / Change to Return',
    pendingDue: 'Pending / Due Amount',
    loyaltyApplied: '20% Loyalty Discount Applied (7-Day Streak)',
    addProduct: 'Add Product',
    addCustomer: 'Add Customer',
    collectPending: 'Collect Pending',
    freeTrial: '7-Day Free Trial',
    plan: 'Plan',
    logout: 'Logout',
    recentBills: 'Recent Bills',
    lowStock: 'Low Stock',
    inStock: 'In Stock',
    daily: 'Daily',
    weekly: 'Weekly',
    monthly: 'Monthly',
    save: 'Save',
    cancel: 'Cancel',
    delete: 'Delete',
    edit: 'Edit',
    subtotal: 'Subtotal',
    discount: 'Discount',
    grandTotal: 'Grand Total',
    paid: 'Paid',
    partial: 'Partial / Pending',
    voiceAssistant: 'Smart Voice Assistant',
    stockTransfer: 'Stock Transfer',
    purchases: 'Purchases',
    expenses: 'Expenses',
  },
  ta: {
    appName: 'ஸ்மார்ட்பில்',
    dashboard: 'முகப்பு',
    bills: 'பில்கள் & ரசீதுகள்',
    stock: 'பொருட்கள் & இருப்பு',
    customers: 'வாடிக்கையாளர்கள்',
    payments: 'கட்டணங்கள்',
    reports: 'அறிக்கைகள்',
    staff: 'பணியாளர்கள் & அனுமதி',
    extras: 'கூடுதல் வசதிகள்',
    settings: 'வணிக அமைப்புகள்',
    more: 'மேலும்',
    totalSales: 'மொத்த விற்பனை',
    numBills: 'பில்கள் எண்ணிக்கை',
    amountReceived: 'பெற்ற தொகை',
    pendingAmount: 'நிலுவைத் தொகை',
    gstSummary: 'ஜிஎஸ்டி சுருக்கம்',
    newBill: 'புதிய பில் (POS)',
    invoiceHistory: 'ரசீது வரலாறு',
    scanBarcode: 'பார்கோடு ஸ்கேன்',
    searchProduct: 'பொருள் அல்லது பார்கோடு தேடுக...',
    selectCustomer: 'வாடிக்கையாளரை தேர்வு செய்க',
    walkIn: 'சாதாரண வாடிக்கையாளர்',
    generateBill: 'பில் உருவாக்கி செலுத்துக',
    cashReceived: 'பெற்ற ரொக்கம் / தொகை',
    changeToReturn: 'திரும்ப கொடுக்க வேண்டிய சில்லறை',
    pendingDue: 'நிலுவை / பாக்கி தொகை',
    loyaltyApplied: '20% தள்ளுபடி (7-நாள் தொடர் வாங்குதல்)',
    addProduct: 'பொருள் சேர்க்க',
    addCustomer: 'வாடிக்கையாளர் சேர்க்க',
    collectPending: 'பாக்கி வசூலிக்க',
    freeTrial: '7-நாள் இலவச சோதனை',
    plan: 'திட்டம்',
    logout: 'வெளியேறு',
    recentBills: 'சமீபத்திய பில்கள்',
    lowStock: 'குறைந்த இருப்பு',
    inStock: 'இருப்பில் உள்ளது',
    daily: 'தினசரி',
    weekly: 'வாராந்திர',
    monthly: 'மாதாந்திர',
    save: 'சேமி',
    cancel: 'ரத்து செய்',
    delete: 'நீக்கு',
    edit: 'திருத்து',
    subtotal: 'உப மொத்தம்',
    discount: 'தள்ளுபடி',
    grandTotal: 'மொத்த தொகை',
    paid: 'செலுத்தப்பட்டது',
    partial: 'பகுதி / நிலுவை',
    voiceAssistant: 'ஸ்மார்ட் குரல் உதவியாளர்',
    stockTransfer: 'இருப்பு மாற்றம்',
    purchases: 'கொள்முதல்',
    expenses: 'செலவுகள்',
  },
  hi: {
    appName: 'स्मार्टबिल',
    dashboard: 'डैशबोर्ड',
    bills: 'बिल और चालान',
    stock: 'उत्पाद और स्टॉक',
    customers: 'ग्राहक',
    payments: 'भुगतान',
    reports: 'रिपोर्ट्स',
    staff: 'स्टाफ और अनुमतियां',
    extras: 'अतिरिक्त सुविधाएं',
    settings: 'व्यापार सेटिंग्स',
    more: 'अधिक',
    totalSales: 'कुल बिक्री',
    numBills: 'बिलों की संख्या',
    amountReceived: 'प्राप्त राशि',
    pendingAmount: 'बकाया राशि',
    gstSummary: 'GST सारांश',
    newBill: 'नया बिल (POS)',
    invoiceHistory: 'चालान इतिहास',
    scanBarcode: 'बारकोड स्कैन',
    searchProduct: 'उत्पाद या बारकोड खोजें...',
    selectCustomer: 'ग्राहक चुनें',
    walkIn: 'सामान्य ग्राहक',
    generateBill: 'बिल बनाएं और भुगतान करें',
    cashReceived: 'नकद / प्राप्त राशि',
    changeToReturn: 'लौटाने के लिए शेष राशि',
    pendingDue: 'बकाया राशि',
    loyaltyApplied: '20% लॉयल्टी छूट लागू (7-दिन स्ट्रीक)',
    addProduct: 'उत्पाद जोड़ें',
    addCustomer: 'ग्राहक जोड़ें',
    collectPending: 'बकाया वसूलें',
    freeTrial: '7-दिन निःशुल्क ट्रायल',
    plan: 'प्लान',
    logout: 'लॉग आउट',
    recentBills: 'हाल के बिल',
    lowStock: 'कम स्टॉक',
    inStock: 'स्टॉक में',
    daily: 'दैनिक',
    weekly: 'साप्ताहिक',
    monthly: 'मासिक',
    save: 'सहेजें',
    cancel: 'रद्द करें',
    delete: 'हटाएं',
    edit: 'संपादित करें',
    subtotal: 'उप-योग',
    discount: 'छूट',
    grandTotal: 'कुल योग',
    paid: 'भुगतान किया गया',
    partial: 'आंशिक / बकाया',
    voiceAssistant: 'स्मार्ट वॉयस असिस्टेंट',
    stockTransfer: 'स्टॉक ट्रांसफर',
    purchases: 'खरीद (पर्चेज)',
    expenses: 'खर्च',
  },
  te: {
    appName: 'స్మార్ట్‌బిల్',
    dashboard: 'డాష్‌బోర్డ్',
    bills: 'బిల్లులు & ఇన్‌వాయిస్‌లు',
    stock: 'ఉత్పత్తులు & స్టాక్',
    customers: 'కస్టమర్లు',
    payments: 'చెల్లింపులు',
    reports: 'నివేదికలు',
    staff: 'సిబ్బంది & అనుమతులు',
    extras: 'అదనపు ఫీచర్లు',
    settings: 'వ్యాపార సెట్టింగ్‌లు',
    more: 'మరిన్ని',
    totalSales: 'మొత్తం అమ్మకాలు',
    numBills: 'బిల్లుల సంఖ్య',
    amountReceived: 'స్వీకరించిన మొత్తం',
    pendingAmount: 'బకాయి మొత్తం',
    gstSummary: 'GST సారాంశం',
    newBill: 'కొత్త బిల్ (POS)',
    invoiceHistory: 'ఇన్‌వాయిస్ చరిత్ర',
    scanBarcode: 'బార్‌కోడ్ స్కాన్',
    searchProduct: 'ఉత్పత్తి లేదా బార్‌కోడ్ వెతకండి...',
    selectCustomer: 'కస్టమర్‌ను ఎంచుకోండి',
    walkIn: 'సాధారణ కస్టమర్',
    generateBill: 'బిల్ సృష్టించి చెల్లించండి',
    cashReceived: 'స్వీకరించిన నగదు',
    changeToReturn: 'తిరిగి ఇవ్వాల్సిన చిల్లర',
    pendingDue: 'పెండింగ్ / బకాయి మొత్తం',
    loyaltyApplied: '20% లాయల్టీ తగ్గింపు (7-రోజుల స్ట్రీక్)',
    addProduct: 'ఉత్పత్తిని జోడించు',
    addCustomer: 'కస్టమర్‌ను జోడించు',
    collectPending: 'బకాయి వసూలు',
    freeTrial: '7-రోజుల ఉచిత ట్రయల్',
    plan: 'ప్లాన్',
    logout: 'లాగ్ అవుట్',
    recentBills: 'ఇటీవలి బిల్లులు',
    lowStock: 'తక్కువ స్టాక్',
    inStock: 'స్టాక్‌లో ఉంది',
    daily: 'రోజువారీ',
    weekly: 'వారపు',
    monthly: 'నెలవారీ',
    save: 'సేవ్ చేయి',
    cancel: 'రద్దు చేయి',
    delete: 'తొలగించు',
    edit: 'సవరించు',
    subtotal: 'సబ్‌టోటల్',
    discount: 'తగ్గింపు',
    grandTotal: 'మొత్తం',
    paid: 'చెల్లించబడింది',
    partial: 'పాక్షికం / బకాయి',
    voiceAssistant: 'స్మార్ట్ వాయిస్ అసిస్టెంట్',
    stockTransfer: 'స్టాక్ బదిలీ',
    purchases: 'కొనుగోళ్లు',
    expenses: 'ఖర్చులు',
  },
};

// ============================================================================
// 2. SEED DATA & CONSTANTS
// ============================================================================
const STORAGE_KEY = 'smartbill_state_v1';

const SUBSCRIPTION_PLANS = [
  {
    id: 'single',
    name: 'Single Shop',
    monthlyPrice: 199,
    yearlyPrice: 1999,
    color: 'slate',
    badge: 'Starter',
    reportsAllowed: ['daily'],
    features: [
      'Core POS Billing & Barcode Scan',
      'Grams / Weight Item Calculator',
      'Daily Analytic Reports',
      '1 Branch / Location',
      'Up to 1 Staff Account',
    ],
  },
  {
    id: 'growth',
    name: 'Growth Plan',
    monthlyPrice: 399,
    yearlyPrice: 3999,
    color: 'emerald',
    badge: 'Most Popular',
    reportsAllowed: ['daily', 'weekly'],
    features: [
      'Everything in Single Shop',
      'Daily & Weekly Analytic Reports',
      '7-Day Streak 20% Loyalty Auto-Discount',
      'Multi-Staff & Role Permissions',
      'WhatsApp/Receipt Preview',
    ],
  },
  {
    id: 'business',
    name: 'Business Plan',
    monthlyPrice: 699,
    yearlyPrice: 6999,
    color: 'indigo',
    badge: 'Full Power',
    reportsAllowed: ['daily', 'weekly', 'monthly'],
    features: [
      'Everything in Growth Plan',
      'Daily, Weekly & Monthly Reports',
      'Multi-Branch Stock Transfers',
      'Purchases, Expenses & Smart Voice Assistant',
      'Unlimited Staff & Priority Backup',
    ],
  },
];

const getPastDateStr = (daysAgo) => {
  const d = new Date();
  d.setDate(d.getDate() - daysAgo);
  return d.toISOString().split('T')[0];
};

const SEED_PRODUCTS = [
  {
    id: 'p1',
    name: 'Basmati Rice (Premium)',
    barcode: '8901058001',
    category: 'Grains & Staples',
    unitType: 'weight', // weight = priced per kg, billed in grams
    price: 120, // ₹120 per kg
    gst: 5,
    stock: 45.5, // in kg
  },
  {
    id: 'p2',
    name: 'Toor Dal (Grade A)',
    barcode: '8901058002',
    category: 'Grains & Staples',
    unitType: 'weight',
    price: 160,
    gst: 5,
    stock: 22.0,
  },
  {
    id: 'p3',
    name: 'Sugar (Refined)',
    barcode: '8901058003',
    category: 'Essentials',
    unitType: 'weight',
    price: 48,
    gst: 5,
    stock: 6.5, // Low stock example
  },
  {
    id: 'p4',
    name: 'Sunflower Oil 1L',
    barcode: '8901058004',
    category: 'Oils',
    unitType: 'unit',
    price: 145,
    gst: 5,
    stock: 34,
  },
  {
    id: 'p5',
    name: 'Milk Packet 500ml',
    barcode: '8901058005',
    category: 'Dairy',
    unitType: 'unit',
    price: 28,
    gst: 0,
    stock: 18,
  },
  {
    id: 'p6',
    name: 'Tea Powder 250g',
    barcode: '8901058006',
    category: 'Beverages',
    unitType: 'unit',
    price: 110,
    gst: 5,
    stock: 4, // Low stock example
  },
];

// Seed customer "Karthik" with a 7-day continuous purchase streak on p1 (Basmati Rice)
const SEED_CUSTOMERS = [
  {
    id: 'c1',
    name: 'Karthik',
    phone: '9840112233',
    totalSpend: 1840,
    pendingDue: 0,
    purchaseHistory: {
      p1: [1, 2, 3, 4, 5, 6, 7].map((d) => getPastDateStr(d)), // 7 continuous days!
    },
  },
  {
    id: 'c2',
    name: 'Lakshmi Narayanan',
    phone: '9840445566',
    totalSpend: 920,
    pendingDue: 140,
    purchaseHistory: {
      p4: [getPastDateStr(1), getPastDateStr(3)],
    },
  },
  {
    id: 'c3',
    name: 'Ramesh Kumar',
    phone: '9840778899',
    totalSpend: 560,
    pendingDue: 0,
    purchaseHistory: {
      p5: [getPastDateStr(1), getPastDateStr(2)],
    },
  },
];

const SEED_INVOICES = [
  {
    id: 'INV-1001',
    date: getPastDateStr(0),
    time: '10:15 AM',
    customerId: 'c1',
    customerName: 'Karthik',
    items: [
      { productId: 'p4', name: 'Sunflower Oil 1L', unitType: 'unit', qty: 2, unitLabel: '2 pcs', price: 145, lineTotal: 290, gst: 5, discountAmt: 0 },
    ],
    subtotal: 290,
    discountTotal: 0,
    gstTotal: 14.5,
    grandTotal: 304.5,
    amountPaid: 304.5,
    changeReturned: 0,
    pendingDue: 0,
    paymentMode: 'UPI',
    status: 'Paid',
  },
  {
    id: 'INV-1002',
    date: getPastDateStr(0),
    time: '11:40 AM',
    customerId: 'c2',
    customerName: 'Lakshmi Narayanan',
    items: [
      { productId: 'p2', name: 'Toor Dal (Grade A)', unitType: 'weight', qty: 1000, unitLabel: '1000g', price: 160, lineTotal: 160, gst: 5, discountAmt: 0 },
      { productId: 'p1', name: 'Basmati Rice (Premium)', unitType: 'weight', qty: 1000, unitLabel: '1000g', price: 120, lineTotal: 120, gst: 5, discountAmt: 0 },
    ],
    subtotal: 280,
    discountTotal: 0,
    gstTotal: 14,
    grandTotal: 294,
    amountPaid: 154,
    changeReturned: 0,
    pendingDue: 140,
    paymentMode: 'Cash',
    status: 'Partial',
  },
];

const SEED_PAYMENTS = [
  { id: 'PAY-1', invoiceId: 'INV-1001', customerName: 'Karthik', date: getPastDateStr(0), amount: 304.5, mode: 'UPI', note: 'Bill Payment' },
  { id: 'PAY-2', invoiceId: 'INV-1002', customerName: 'Lakshmi Narayanan', date: getPastDateStr(0), amount: 154, mode: 'Cash', note: 'Partial Payment' },
];

const SEED_STAFF = [
  {
    id: 's1',
    name: 'Suresh (Cashier)',
    role: 'Cashier',
    phone: '9840990011',
    permissions: { billing: true, stockEdit: false, reports: false, discounts: false, settings: false },
  },
  {
    id: 's2',
    name: 'Priya (Manager)',
    role: 'Store Manager',
    phone: '9840990022',
    permissions: { billing: true, stockEdit: true, reports: true, discounts: true, settings: false },
  },
];

const SEED_BRANCHES = [
  { id: 'b1', name: 'Main Branch - T. Nagar', location: 'Chennai, TN' },
  { id: 'b2', name: 'Branch 2 - Adyar', location: 'Chennai, TN' },
];

const DEFAULT_STATE = {
  isAuthenticated: false,
  user: {
    ownerName: 'Arjun Selvam',
    email: 'arjun@smartbill.in',
    phone: '9840123456',
    shopName: 'Sri Murugan Super Mart',
    gstin: '33ABCDE1234F1Z5',
    upiId: 'smartbill@upi',
    defaultGst: 5,
    address: '42, Pondy Bazaar, T. Nagar, Chennai',
  },
  subscription: {
    selected: false,
    planId: null, // 'single' | 'growth' | 'business' | 'trial'
    billingCycle: 'monthly', // 'monthly' | 'yearly'
    trialStartDate: null,
  },
  lang: 'en',
  products: SEED_PRODUCTS,
  customers: SEED_CUSTOMERS,
  invoices: SEED_INVOICES,
  payments: SEED_PAYMENTS,
  staff: SEED_STAFF,
  branches: SEED_BRANCHES,
  transfers: [
    { id: 'TR-1', date: getPastDateStr(1), productName: 'Sunflower Oil 1L', qty: '5 pcs', from: 'Main Branch - T. Nagar', to: 'Branch 2 - Adyar' },
  ],
  purchases: [
    { id: 'PO-1', date: getPastDateStr(2), supplier: 'Chennai Agro Mills', productName: 'Basmati Rice (Premium)', qty: '25 kg', cost: 2600 },
  ],
  expenses: [
    { id: 'EXP-1', date: getPastDateStr(0), category: 'Electricity', amount: 1200, note: 'EB Bill' },
    { id: 'EXP-2', date: getPastDateStr(1), category: 'Delivery', amount: 350, note: 'Auto transport' },
  ],
};

// Format INR currency
const fmt = (num) =>
  `₹${Number(num || 0).toLocaleString('en-IN', { minimumFractionDigits: 0, maximumFractionDigits: 2 })}`;

// Check if a customer has a 7-day continuous streak for a specific product
const hasSevenDayStreak = (customer, productId) => {
  if (!customer || !customer.purchaseHistory || !customer.purchaseHistory[productId]) return false;
  const dates = new Set(customer.purchaseHistory[productId]);
  // Check past 7 days (1..7 days ago) OR today + past 6 days
  const past7 = [1, 2, 3, 4, 5, 6, 7].every((d) => dates.has(getPastDateStr(d)));
  const todayAndPast6 = [0, 1, 2, 3, 4, 5, 6].every((d) => dates.has(getPastDateStr(d)));
  return past7 || todayAndPast6;
};

// ============================================================================
// 3. MAIN APP COMPONENT
// ============================================================================
export default function App() {
  const [state, setState] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return { ...DEFAULT_STATE, ...JSON.parse(saved) };
      }
    } catch (e) {
      console.error('Failed to load state:', e);
    }
    return DEFAULT_STATE;
  });

  // UI Navigation State
  const [activeTab, setActiveTab] = useState('dashboard'); // dashboard | bills | stock | customers | payments | reports | staff | extras | settings | subscription
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const [voicePaymentIntent, setVoicePaymentIntent] = useState(null); // { mode: 'Cash'|'UPI'|'Card', openModal: boolean, ts: number }

  // Persist to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.error('Failed to save state:', e);
    }
  }, [state]);

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3200);
  };

  const t = TRANSLATIONS[state.lang] || TRANSLATIONS.en;

  // Derived Subscription Helpers
  const activePlan = useMemo(() => {
    if (state.subscription.planId === 'trial') {
      const start = state.subscription.trialStartDate ? new Date(state.subscription.trialStartDate) : new Date();
      const diffDays = Math.floor((Date.now() - start.getTime()) / (1000 * 60 * 60 * 24));
      const daysLeft = Math.max(0, 7 - diffDays);
      return {
        id: 'trial',
        name: `Free Trial (${daysLeft}d left)`,
        reportsAllowed: ['daily', 'weekly', 'monthly'],
        isTrial: true,
        daysLeft,
      };
    }
    return SUBSCRIPTION_PLANS.find((p) => p.id === state.subscription.planId) || null;
  }, [state.subscription]);

  // Helper to update state cleanly
  const updateState = (partial) => setState((prev) => ({ ...prev, ...partial }));

  // Handle Reset Data
  const handleResetData = () => {
    localStorage.removeItem(STORAGE_KEY);
    setState(DEFAULT_STATE);
    showToast('All data reset to demo defaults.');
  };

  // Screen Routing: Auth -> Subscription -> Main App
  if (!state.isAuthenticated) {
    return (
      <AuthScreen
        onLogin={(ownerData) => {
          updateState({
            isAuthenticated: true,
            user: ownerData ? { ...state.user, ...ownerData } : state.user,
          });
          setActiveTab('subscription');
        }}
        lang={state.lang}
        onLangChange={(lang) => updateState({ lang })}
      />
    );
  }

  if (!state.subscription.selected || activeTab === 'subscription') {
    return (
      <SubscriptionScreen
        subscription={state.subscription}
        onSelectPlan={(planId, billingCycle) => {
          updateState({
            subscription: {
              selected: true,
              planId,
              billingCycle,
              trialStartDate: planId === 'trial' ? new Date().toISOString() : state.subscription.trialStartDate,
            },
          });
          setActiveTab('dashboard');
          showToast(
            planId === 'trial'
              ? '7-Day Free Trial activated! All features unlocked.'
              : `${SUBSCRIPTION_PLANS.find((p) => p.id === planId)?.name} activated!`
          );
        }}
        onBack={state.subscription.selected ? () => setActiveTab('dashboard') : null}
        t={t}
      />
    );
  }

  // Navigation Items
  const navItems = [
    { id: 'dashboard', label: t.dashboard, icon: LayoutDashboard },
    { id: 'bills', label: t.bills, icon: Receipt },
    { id: 'stock', label: t.stock, icon: Package },
    { id: 'customers', label: t.customers, icon: Users },
    { id: 'payments', label: t.payments, icon: Wallet },
    { id: 'reports', label: t.reports, icon: BarChart3 },
    { id: 'staff', label: t.staff, icon: ShieldCheck },
    { id: 'extras', label: t.extras, icon: Sparkles },
    { id: 'settings', label: t.settings, icon: Settings },
  ];

  const bottomNavItems = [
    { id: 'dashboard', label: t.dashboard, icon: LayoutDashboard },
    { id: 'bills', label: t.bills, icon: Receipt },
    { id: 'stock', label: t.stock, icon: Package },
    { id: 'customers', label: t.customers, icon: Users },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col lg:flex-row font-sans">
      {/* Toast Notification */}
      {toast && (
        <div
          className={`fixed top-4 right-4 z-[100] flex items-center gap-2 px-4 py-3 rounded-xl shadow-lg text-sm font-medium transition-all ${
            toast.type === 'error' ? 'bg-rose-600 text-white' : 'bg-slate-900 text-white'
          }`}
        >
          {toast.type === 'error' ? <AlertCircle className="w-4 h-4 shrink-0" /> : <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />}
          <span>{toast.msg}</span>
        </div>
      )}

      {/* Desktop Left Sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:fixed lg:inset-y-0 bg-white border-r border-slate-200 z-30">
        <div className="p-5 border-b border-slate-100 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shadow-sm">
            <Store className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <h1 className="font-bold text-slate-900 leading-tight truncate">{t.appName}</h1>
            <p className="text-xs text-slate-500 truncate">{state.user.shopName}</p>
          </div>
        </div>

        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  active
                    ? 'bg-emerald-50 text-emerald-700 shadow-xs'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <Icon className={`w-4 h-4 shrink-0 ${active ? 'text-emerald-600' : 'text-slate-400'}`} />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-3 border-t border-slate-100 space-y-2">
          <button
            onClick={() => setActiveTab('subscription')}
            className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl bg-indigo-50 text-indigo-700 text-xs font-semibold hover:bg-indigo-100 transition"
          >
            <span className="flex items-center gap-2 truncate">
              <Crown className="w-4 h-4 shrink-0" />
              {activePlan ? activePlan.name : 'Select Plan'}
            </span>
            <ChevronRight className="w-3.5 h-3.5 shrink-0" />
          </button>
          <button
            onClick={() => updateState({ isAuthenticated: false })}
            className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-slate-500 hover:bg-rose-50 hover:text-rose-600 text-xs font-medium transition"
          >
            <LogOut className="w-4 h-4" />
            {t.logout}
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 lg:pl-64 flex flex-col min-h-screen pb-20 lg:pb-6">
        {/* Top Header */}
        <header className="sticky top-0 z-20 bg-white/90 backdrop-blur border-b border-slate-200 px-4 py-3 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="lg:hidden w-8 h-8 rounded-lg bg-emerald-600 text-white flex items-center justify-center shrink-0">
              <Store className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <h2 className="text-base sm:text-lg font-bold text-slate-900 truncate">
                {navItems.find((n) => n.id === activeTab)?.label || t.dashboard}
              </h2>
              <p className="text-[11px] text-slate-500 truncate hidden sm:block">{state.user.shopName}</p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {/* Active Plan Badge */}
            <button
              onClick={() => setActiveTab('subscription')}
              className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-indigo-50 text-indigo-700 text-xs font-semibold border border-indigo-100 hover:bg-indigo-100 transition"
            >
              <Crown className="w-3.5 h-3.5" />
              {activePlan ? activePlan.name : t.plan}
            </button>

            {/* 4-Language Switcher */}
            <div className="relative flex items-center">
              <Globe className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 pointer-events-none" />
              <select
                value={state.lang}
                onChange={(e) => updateState({ lang: e.target.value })}
                aria-label="Language"
                className="pl-7 pr-2.5 py-1.5 rounded-lg border border-slate-200 bg-slate-50 text-xs font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                <option value="en">EN</option>
                <option value="ta">தமிழ்</option>
                <option value="hi">हिन्दी</option>
                <option value="te">తెలుగు</option>
              </select>
            </div>

            {/* Mobile Drawer Trigger */}
            <button
              onClick={() => setDrawerOpen(true)}
              className="lg:hidden p-2 rounded-lg border border-slate-200 bg-white text-slate-700"
              aria-label="Open menu"
            >
              <Menu className="w-4 h-4" />
            </button>
          </div>
        </header>

        {/* Active View Content */}
        <main className="flex-1 p-4 sm:p-6 max-w-6xl w-full mx-auto">
          {activeTab === 'dashboard' && (
            <DashboardView state={state} t={t} onNavigate={setActiveTab} />
          )}
          {activeTab === 'bills' && (
            <BillsPosView
              state={state}
              t={t}
              updateState={updateState}
              showToast={showToast}
              voicePaymentIntent={voicePaymentIntent}
              onClearVoiceIntent={() => setVoicePaymentIntent(null)}
            />
          )}
          {activeTab === 'stock' && (
            <StockView state={state} t={t} updateState={updateState} showToast={showToast} />
          )}
          {activeTab === 'customers' && (
            <CustomersView state={state} t={t} updateState={updateState} showToast={showToast} />
          )}
          {activeTab === 'payments' && (
            <PaymentsView state={state} t={t} updateState={updateState} showToast={showToast} />
          )}
          {activeTab === 'reports' && (
            <ReportsView
              state={state}
              t={t}
              activePlan={activePlan}
              onUpgrade={() => setActiveTab('subscription')}
            />
          )}
          {activeTab === 'staff' && (
            <StaffView state={state} t={t} updateState={updateState} showToast={showToast} />
          )}
          {activeTab === 'extras' && (
            <ExtrasView
              state={state}
              t={t}
              updateState={updateState}
              showToast={showToast}
              onNavigate={setActiveTab}
              onVoicePayment={(mode) => {
                setVoicePaymentIntent({ mode, openModal: true, ts: Date.now() });
                setActiveTab('bills');
              }}
            />
          )}
          {activeTab === 'settings' && (
            <SettingsView
              state={state}
              t={t}
              activePlan={activePlan}
              updateState={updateState}
              showToast={showToast}
              onOpenSubscription={() => setActiveTab('subscription')}
              onLogout={() => updateState({ isAuthenticated: false })}
              onReset={handleResetData}
            />
          )}
        </main>
      </div>

      {/* Mobile Bottom Navigation Bar */}
      <nav className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-white border-t border-slate-200 px-2 py-1.5 flex items-center justify-around">
        {bottomNavItems.map((item) => {
          const Icon = item.icon;
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex flex-col items-center gap-0.5 px-2.5 py-1 rounded-xl text-[10px] font-medium transition ${
                active ? 'text-emerald-600' : 'text-slate-500'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="truncate max-w-[64px]">{item.label.split(' ')[0]}</span>
            </button>
          );
        })}
        <button
          onClick={() => setDrawerOpen(true)}
          className={`flex flex-col items-center gap-0.5 px-2.5 py-1 rounded-xl text-[10px] font-medium transition ${
            !bottomNavItems.some((b) => b.id === activeTab) ? 'text-emerald-600' : 'text-slate-500'
          }`}
        >
          <Menu className="w-5 h-5" />
          <span>{t.more}</span>
        </button>
      </nav>

      {/* Mobile Slide-Out Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="fixed inset-0 bg-slate-900/40" onClick={() => setDrawerOpen(false)} />
          <div className="relative ml-auto w-72 max-w-[85vw] bg-white h-full shadow-2xl flex flex-col">
            <div className="p-4 border-b border-slate-100 flex items-center justify-between">
              <div>
                <h3 className="font-bold text-slate-900">{t.appName}</h3>
                <p className="text-xs text-slate-500">{state.user.shopName}</p>
              </div>
              <button onClick={() => setDrawerOpen(false)} className="p-1.5 rounded-lg hover:bg-slate-100">
                <X className="w-5 h-5 text-slate-500" />
              </button>
            </div>
            <div className="flex-1 p-3 space-y-1 overflow-y-auto">
              {navItems.map((item) => {
                const Icon = item.icon;
                const active = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setActiveTab(item.id);
                      setDrawerOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-xl text-sm font-medium ${
                      active ? 'bg-emerald-50 text-emerald-700' : 'text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
            <div className="p-4 border-t border-slate-100 space-y-2">
              <button
                onClick={() => {
                  setActiveTab('subscription');
                  setDrawerOpen(false);
                }}
                className="w-full py-2.5 px-3 rounded-xl bg-indigo-50 text-indigo-700 text-xs font-semibold flex items-center justify-center gap-2"
              >
                <Crown className="w-4 h-4" />
                {activePlan ? activePlan.name : 'Choose Plan'}
              </button>
              <button
                onClick={() => {
                  updateState({ isAuthenticated: false });
                  setDrawerOpen(false);
                }}
                className="w-full py-2.5 px-3 rounded-xl border border-slate-200 text-rose-600 text-xs font-semibold flex items-center justify-center gap-2"
              >
                <LogOut className="w-4 h-4" />
                {t.logout}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// 4. AUTH SCREEN (LOGIN & CREATE ACCOUNT)
// ============================================================================
function AuthScreen({ onLogin, lang, onLangChange }) {
  const [mode, setMode] = useState('login'); // 'login' | 'signup'
  const [form, setForm] = useState({
    ownerName: 'Arjun Selvam',
    shopName: 'Sri Murugan Super Mart',
    email: 'arjun@smartbill.in',
    phone: '9840123456',
    password: '••••••••',
  });
  const t = TRANSLATIONS[lang] || TRANSLATIONS.en;

  const handleSubmit = (e) => {
    e.preventDefault();
    onLogin({
      ownerName: form.ownerName,
      shopName: form.shopName,
      email: form.email,
      phone: form.phone,
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4 font-sans">
      <div className="w-full max-w-md">
        <div className="flex justify-end mb-3">
          <div className="relative flex items-center">
            <Globe className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 pointer-events-none" />
            <select
              value={lang}
              onChange={(e) => onLangChange(e.target.value)}
              aria-label="Language"
              className="pl-7 pr-2.5 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-700"
            >
              <option value="en">EN</option>
              <option value="ta">தமிழ்</option>
              <option value="hi">हिन्दी</option>
              <option value="te">తెలుగు</option>
            </select>
          </div>
        </div>

        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-8">
          <div className="flex flex-col items-center text-center mb-6">
            <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shadow-sm mb-3">
              <Store className="w-6 h-6" />
            </div>
            <h1 className="text-2xl font-extrabold text-slate-900">{t.appName}</h1>
            <p className="text-xs text-slate-500 mt-1">Simple mobile billing, stock & GST manager</p>
          </div>

          <div className="grid grid-cols-2 gap-1.5 bg-slate-100 p-1 rounded-xl mb-5">
            <button
              type="button"
              onClick={() => setMode('login')}
              className={`py-2 rounded-lg text-xs font-bold transition ${
                mode === 'login' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500'
              }`}
            >
              Login
            </button>
            <button
              type="button"
              onClick={() => setMode('signup')}
              className={`py-2 rounded-lg text-xs font-bold transition ${
                mode === 'signup' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500'
              }`}
            >
              Create Account
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-3">
            {mode === 'signup' && (
              <>
                <input
                  required
                  placeholder="Owner Name"
                  value={form.ownerName}
                  onChange={(e) => setForm({ ...form, ownerName: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
                <input
                  required
                  placeholder="Shop Name"
                  value={form.shopName}
                  onChange={(e) => setForm({ ...form, shopName: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </>
            )}
            <input
              required
              type="email"
              placeholder="Email Address"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
            <input
              required
              type="password"
              placeholder="Password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm transition shadow-sm"
            >
              {mode === 'login' ? 'Login to SmartBill' : 'Create Account & Continue'}
            </button>
          </form>

          <button
            type="button"
            onClick={() => onLogin(null)}
            className="w-full mt-3 py-2.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 font-semibold text-xs transition"
          >
            Quick Demo Login
          </button>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 5. SUBSCRIPTION SCREEN (7-DAY FREE TRIAL + 3 PLANS)
// ============================================================================
function SubscriptionScreen({ subscription, onSelectPlan, onBack, t }) {
  const [cycle, setCycle] = useState(subscription.billingCycle || 'monthly');

  return (
    <div className="min-h-screen bg-slate-50 p-4 sm:p-8 font-sans">
      <div className="max-w-5xl mx-auto space-y-6">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-extrabold text-slate-900">Choose Your {t.appName} Plan</h1>
            <p className="text-sm text-slate-500 mt-1">Start with a 7-day free trial or pick a monthly/yearly plan.</p>
          </div>
          {onBack && (
            <button
              onClick={onBack}
              className="px-4 py-2 rounded-xl border border-slate-200 bg-white text-sm font-semibold text-slate-700 hover:bg-slate-100"
            >
              Back
            </button>
          )}
        </div>

        {/* 7-Day Free Trial Banner */}
        <div className="bg-gradient-to-r from-indigo-600 to-emerald-600 text-white rounded-3xl p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-sm">
          <div>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/20 text-xs font-bold mb-2">
              <Sparkles className="w-3.5 h-3.5" /> Recommended
            </span>
            <h2 className="text-xl font-extrabold">{t.freeTrial}</h2>
            <p className="text-sm text-white/90 mt-0.5">Unlock Daily, Weekly & Monthly reports, Voice Assistant, and 20% Loyalty discounts.</p>
          </div>
          <button
            onClick={() => onSelectPlan('trial', cycle)}
            className="px-5 py-3 rounded-xl bg-white text-indigo-700 font-bold text-sm hover:bg-slate-50 shrink-0 shadow-xs"
          >
            Start Free Trial
          </button>
        </div>

        {/* Billing Cycle Toggle */}
        <div className="flex justify-center">
          <div className="inline-flex items-center gap-1 bg-white p-1.5 rounded-xl border border-slate-200">
            <button
              onClick={() => setCycle('monthly')}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition ${
                cycle === 'monthly' ? 'bg-slate-900 text-white' : 'text-slate-600'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setCycle('yearly')}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition ${
                cycle === 'yearly' ? 'bg-slate-900 text-white' : 'text-slate-600'
              }`}
            >
              Yearly (Save ~16%)
            </button>
          </div>
        </div>

        {/* Plans Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {SUBSCRIPTION_PLANS.map((plan) => {
            const price = cycle === 'monthly' ? plan.monthlyPrice : plan.yearlyPrice;
            const isSelected = subscription.planId === plan.id;
            return (
              <div
                key={plan.id}
                className={`bg-white rounded-3xl border p-6 flex flex-col justify-between shadow-xs ${
                  plan.id === 'growth' ? 'border-emerald-500 ring-1 ring-emerald-500/20' : 'border-slate-200'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-lg font-extrabold text-slate-900">{plan.name}</h3>
                    <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-slate-100 text-slate-700">
                      {plan.badge}
                    </span>
                  </div>
                  <div className="flex items-baseline gap-1 mb-5">
                    <span className="text-3xl font-extrabold text-slate-900 tabular-nums">{fmt(price)}</span>
                    <span className="text-xs text-slate-500">/{cycle === 'monthly' ? 'month' : 'year'}</span>
                  </div>
                  <ul className="space-y-2.5 mb-6">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2 text-xs text-slate-600">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <button
                  onClick={() => onSelectPlan(plan.id, cycle)}
                  className={`w-full py-3 rounded-xl font-bold text-sm transition ${
                    isSelected
                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                      : 'bg-emerald-600 hover:bg-emerald-700 text-white'
                  }`}
                >
                  {isSelected ? 'Active Plan' : `Select ${plan.name}`}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 6. DASHBOARD VIEW
// ============================================================================
function DashboardView({ state, t, onNavigate }) {
  const totalSales = state.invoices.reduce((sum, inv) => sum + inv.grandTotal, 0);
  const totalReceived = state.invoices.reduce((sum, inv) => sum + inv.amountPaid, 0);
  const totalPending = state.customers.reduce((sum, c) => sum + c.pendingDue, 0);
  const totalGst = state.invoices.reduce((sum, inv) => sum + (inv.gstTotal || 0), 0);
  const lowStockCount = state.products.filter((p) => p.stock <= 10).length;

  const kpis = [
    { label: t.totalSales, value: fmt(totalSales), icon: Receipt, color: 'text-emerald-700 bg-emerald-50' },
    { label: t.numBills, value: String(state.invoices.length), icon: CheckCircle2, color: 'text-indigo-700 bg-indigo-50' },
    { label: t.amountReceived, value: fmt(totalReceived), icon: Wallet, color: 'text-sky-700 bg-sky-50' },
    { label: t.pendingAmount, value: fmt(totalPending), icon: AlertCircle, color: 'text-rose-700 bg-rose-50' },
  ];

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div key={kpi.label} className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200 shadow-xs">
              <div className={`w-9 h-9 rounded-xl flex items-center justify-center mb-3 ${kpi.color}`}>
                <Icon className="w-4 h-4" />
              </div>
              <p className="text-xs font-medium text-slate-500">{kpi.label}</p>
              <p className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-1 tabular-nums">{kpi.value}</p>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* GST Summary */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 space-y-3">
          <h3 className="font-bold text-slate-900">{t.gstSummary}</h3>
          <div className="p-3 rounded-xl bg-slate-50 flex justify-between text-sm">
            <span className="text-slate-600">CGST</span>
            <span className="font-bold tabular-nums">{fmt(totalGst / 2)}</span>
          </div>
          <div className="p-3 rounded-xl bg-slate-50 flex justify-between text-sm">
            <span className="text-slate-600">SGST</span>
            <span className="font-bold tabular-nums">{fmt(totalGst / 2)}</span>
          </div>
          <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-100 flex justify-between text-sm font-bold text-emerald-900">
            <span>Total GST</span>
            <span className="tabular-nums">{fmt(totalGst)}</span>
          </div>
        </div>

        {/* Recent Bills */}
        <div className="lg:col-span-2 bg-white p-5 rounded-2xl border border-slate-200">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-bold text-slate-900">{t.recentBills}</h3>
            <button
              onClick={() => onNavigate('bills')}
              className="text-xs font-bold text-emerald-700 hover:underline"
            >
              {t.newBill} →
            </button>
          </div>
          <div className="space-y-2">
            {state.invoices.slice(0, 5).map((inv) => (
              <div key={inv.id} className="p-3 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-between text-sm">
                <div>
                  <p className="font-bold text-slate-900">{inv.id} · {inv.customerName}</p>
                  <p className="text-xs text-slate-500">{inv.date} · {inv.paymentMode}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-slate-900 tabular-nums">{fmt(inv.grandTotal)}</p>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${inv.status === 'Paid' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
                    {inv.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {lowStockCount > 0 && (
        <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-sm text-amber-900 font-semibold">
            <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
            <span>{lowStockCount} product(s) are running low on stock.</span>
          </div>
          <button
            onClick={() => onNavigate('stock')}
            className="px-3 py-1.5 rounded-lg bg-amber-600 text-white text-xs font-bold hover:bg-amber-700 shrink-0"
          >
            View Stock
          </button>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// 7. BILLS & INVOICES (BARCODE + GRAMS + 7-DAY LOYALTY + CASH/UPI/CARD)
// ============================================================================
function UpiQrCard({ upiId, amount, shopName = 'SmartBill', onCopy }) {
  const safeUpi = (upiId || 'smartbill@upi').trim();
  const safeAmt = Number(amount || 0).toFixed(2);
  const upiUri = `upi://pay?pa=${encodeURIComponent(safeUpi)}&pn=${encodeURIComponent(shopName)}&am=${safeAmt}&cu=INR`;
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(upiUri)}`;

  return (
    <div className="p-4 rounded-2xl bg-indigo-50/70 border border-indigo-200 flex flex-col items-center text-center">
      <p className="text-xs font-bold text-indigo-900 mb-2">Scan QR with any UPI App</p>
      <div className="bg-white p-2.5 rounded-2xl shadow-sm border border-indigo-100 mb-3">
        <img
          src={qrUrl}
          alt="UPI Payment QR Code"
          className="w-40 h-40 object-contain rounded-lg"
          loading="eager"
        />
      </div>
      <p className="text-lg font-extrabold text-indigo-900 tabular-nums mb-1">{fmt(amount)}</p>
      <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white border border-indigo-100 text-xs font-mono text-slate-700 mb-3">
        <span>{safeUpi}</span>
        <button
          type="button"
          onClick={() => {
            if (navigator.clipboard) navigator.clipboard.writeText(safeUpi);
            if (onCopy) onCopy();
          }}
          className="text-indigo-600 font-sans font-bold hover:underline"
        >
          Copy
        </button>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-1.5 text-[10px] font-bold">
        <span className="px-2.5 py-1 rounded-full bg-white text-blue-700 border border-blue-100">GPay</span>
        <span className="px-2.5 py-1 rounded-full bg-white text-purple-700 border border-purple-100">PhonePe</span>
        <span className="px-2.5 py-1 rounded-full bg-white text-sky-700 border border-sky-100">Paytm</span>
      </div>
    </div>
  );
}

function getCardBrand(num) {
  const clean = (num || '').replace(/\D/g, '');
  if (/^4/.test(clean)) return 'Visa';
  if (/^5[1-5]/.test(clean) || /^2[2-7]/.test(clean)) return 'MasterCard';
  if (/^(60|65|81|82|508)/.test(clean)) return 'RuPay';
  return 'Card';
}

function formatCardNumber(val) {
  const digits = (val || '').replace(/\D/g, '').slice(0, 16);
  return digits.replace(/(\d{4})(?=\d)/g, '$1 ');
}

function BillsPosView({ state, t, updateState, showToast, voicePaymentIntent, onClearVoiceIntent }) {
  const [subTab, setSubTab] = useState('pos'); // 'pos' | 'history'
  const [search, setSearch] = useState('');
  const [selectedCustomerId, setSelectedCustomerId] = useState('c1'); // default to Karthik to show loyalty badge easily
  const [cart, setCart] = useState([]);
  const [scannerOpen, setScannerOpen] = useState(false);
  const [gramsModalProduct, setGramsModalProduct] = useState(null);
  const [customGrams, setCustomGrams] = useState('500');
  const [paymentModalOpen, setPaymentModalOpen] = useState(false);
  const [paymentMode, setPaymentMode] = useState('Cash');
  const [cashReceived, setCashReceived] = useState('');
  const [cardDetails, setCardDetails] = useState({ name: '', number: '', expiry: '', cvv: '' });
  const [receiptInvoice, setReceiptInvoice] = useState(null);

  const selectedCustomer = state.customers.find((c) => c.id === selectedCustomerId) || null;

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return state.products;
    return state.products.filter(
      (p) => p.name.toLowerCase().includes(q) || p.barcode.toLowerCase().includes(q)
    );
  }, [state.products, search]);

  const addToCart = (product, qtyOrGrams = null) => {
    if (product.unitType === 'weight' && qtyOrGrams === null) {
      setGramsModalProduct(product);
      setCustomGrams('500');
      return;
    }
    const qty = product.unitType === 'weight' ? Number(qtyOrGrams) : 1;
    setCart((prev) => {
      const existing = prev.find((i) => i.productId === product.id);
      if (existing) {
        return prev.map((i) =>
          i.productId === product.id ? { ...i, qty: i.qty + qty } : i
        );
      }
      return [
        ...prev,
        {
          productId: product.id,
          name: product.name,
          unitType: product.unitType,
          price: product.price, // per unit or per kg
          gst: product.gst,
          qty,
        },
      ];
    });
    showToast(`Added ${product.name}${product.unitType === 'weight' ? ` (${qty}g)` : ''}`);
  };

  // Calculate Totals with 7-Day Loyalty 20% Discount rule
  const totals = useMemo(() => {
    let subtotal = 0;
    let discountTotal = 0;
    let gstTotal = 0;

    const computedItems = cart.map((item) => {
      const lineBase =
        item.unitType === 'weight' ? (item.price * item.qty) / 1000 : item.price * item.qty;
      const isLoyalty = hasSevenDayStreak(selectedCustomer, item.productId);
      const discountAmt = isLoyalty ? lineBase * 0.2 : 0;
      const taxable = lineBase - discountAmt;
      const lineGst = (taxable * (item.gst || 0)) / 100;

      subtotal += lineBase;
      discountTotal += discountAmt;
      gstTotal += lineGst;

      return {
        ...item,
        unitLabel: item.unitType === 'weight' ? `${item.qty}g` : `${item.qty} pcs`,
        lineTotal: lineBase,
        isLoyalty,
        discountAmt,
      };
    });

    const grandTotal = Math.round((subtotal - discountTotal + gstTotal) * 100) / 100;
    return { computedItems, subtotal, discountTotal, gstTotal, grandTotal };
  }, [cart, selectedCustomer]);

  // Handle voice payment mode intent coming from Extra Features -> Smart Voice Assistant
  useEffect(() => {
    if (!voicePaymentIntent) return;
    setPaymentMode(voicePaymentIntent.mode || 'Cash');
    setSubTab('pos');
    if (voicePaymentIntent.openModal && cart.length > 0) {
      setCashReceived(String(Math.ceil(totals.grandTotal)));
      setPaymentModalOpen(true);
    }
    showToast(`Switched payment mode to ${voicePaymentIntent.mode}`);
    if (onClearVoiceIntent) onClearVoiceIntent();
  }, [voicePaymentIntent]);

  const receivedNum = parseFloat(cashReceived) || 0;
  const effectivePaid = paymentMode === 'Cash' ? receivedNum : totals.grandTotal;
  const changeToReturn = paymentMode === 'Cash' && receivedNum > totals.grandTotal ? receivedNum - totals.grandTotal : 0;
  const pendingDue = paymentMode === 'Cash' && receivedNum < totals.grandTotal ? totals.grandTotal - receivedNum : 0;

  const finalizeBill = () => {
    if (cart.length === 0) return;
    if (paymentMode === 'Card') {
      const digits = cardDetails.number.replace(/\D/g, '');
      if (digits.length < 12 || !cardDetails.name.trim()) {
        showToast('Please enter cardholder name and valid card number.', 'error');
        return;
      }
    }
    const invId = `INV-${1001 + state.invoices.length}`;
    const today = getPastDateStr(0);
    const timeStr = new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
    const paidAmount = Math.min(effectivePaid, totals.grandTotal);
    const status = pendingDue > 0.01 ? 'Partial' : 'Paid';
    const cardDigits = cardDetails.number.replace(/\D/g, '');
    const cardLast4 = cardDigits.length >= 4 ? cardDigits.slice(-4) : '';
    const cardBrand = getCardBrand(cardDigits);

    const newInvoice = {
      id: invId,
      date: today,
      time: timeStr,
      customerId: selectedCustomer ? selectedCustomer.id : null,
      customerName: selectedCustomer ? selectedCustomer.name : t.walkIn,
      items: totals.computedItems,
      subtotal: totals.subtotal,
      discountTotal: totals.discountTotal,
      gstTotal: totals.gstTotal,
      grandTotal: totals.grandTotal,
      amountPaid: paidAmount,
      changeReturned: changeToReturn,
      pendingDue,
      paymentMode,
      upiId: paymentMode === 'UPI' ? state.user.upiId || 'smartbill@upi' : null,
      upiRef: paymentMode === 'UPI' ? `UPI${Date.now().toString().slice(-8)}` : null,
      cardHolder: paymentMode === 'Card' ? cardDetails.name.trim() : null,
      cardLast4: paymentMode === 'Card' ? cardLast4 : null,
      cardBrand: paymentMode === 'Card' ? cardBrand : null,
      status,
    };

    // Update stock
    const updatedProducts = state.products.map((p) => {
      const ci = cart.find((item) => item.productId === p.id);
      if (!ci) return p;
      const deduct = p.unitType === 'weight' ? ci.qty / 1000 : ci.qty;
      return { ...p, stock: Math.max(0, Number((p.stock - deduct).toFixed(2))) };
    });

    // Update customer spend, pending due, and purchase history
    const updatedCustomers = state.customers.map((c) => {
      if (!selectedCustomer || c.id !== selectedCustomer.id) return c;
      const nextHistory = { ...(c.purchaseHistory || {}) };
      cart.forEach((ci) => {
        const list = nextHistory[ci.productId] || [];
        if (!list.includes(today)) nextHistory[ci.productId] = [...list, today];
      });
      return {
        ...c,
        totalSpend: c.totalSpend + totals.grandTotal,
        pendingDue: Number((c.pendingDue + pendingDue).toFixed(2)),
        purchaseHistory: nextHistory,
      };
    });

    // Record payment
    const newPayments =
      paidAmount > 0
        ? [
            {
              id: `PAY-${Date.now()}`,
              invoiceId: invId,
              customerName: newInvoice.customerName,
              date: today,
              amount: paidAmount,
              mode: paymentMode,
              note: status === 'Paid' ? 'Full Payment' : 'Partial Payment',
            },
            ...state.payments,
          ]
        : state.payments;

    updateState({
      invoices: [newInvoice, ...state.invoices],
      products: updatedProducts,
      customers: updatedCustomers,
      payments: newPayments,
    });

    setCart([]);
    setCashReceived('');
    setCardDetails({ name: '', number: '', expiry: '', cvv: '' });
    setPaymentModalOpen(false);
    setReceiptInvoice(newInvoice);
    showToast(`Bill ${invId} generated!`);
  };

  return (
    <div className="space-y-4">
      {/* Sub-tabs */}
      <div className="flex items-center gap-2 bg-white p-1.5 rounded-xl border border-slate-200 w-fit">
        <button
          onClick={() => setSubTab('pos')}
          className={`px-4 py-2 rounded-lg text-sm font-semibold transition ${
            subTab === 'pos' ? 'bg-emerald-600 text-white' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          {t.newBill}
        </button>
        <button
          onClick={() => setSubTab('history')}
          className={`px-4 py-2 rounded-lg text-sm font-semibold transition ${
            subTab === 'history' ? 'bg-emerald-600 text-white' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          {t.invoiceHistory} ({state.invoices.length})
        </button>
      </div>

      {subTab === 'pos' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          {/* Left: Product Picker */}
          <div className="lg:col-span-7 space-y-3">
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder={t.searchProduct}
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
              <button
                onClick={() => setScannerOpen(true)}
                className="px-4 py-2.5 rounded-xl bg-slate-900 text-white text-sm font-semibold flex items-center gap-2 shrink-0 hover:bg-slate-800"
              >
                <ScanBarcode className="w-4 h-4" />
                <span className="hidden sm:inline">{t.scanBarcode}</span>
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {filteredProducts.map((p) => {
                const isLoyalty = hasSevenDayStreak(selectedCustomer, p.id);
                return (
                  <button
                    key={p.id}
                    onClick={() => addToCart(p)}
                    className="text-left bg-white p-3.5 rounded-2xl border border-slate-200 hover:border-emerald-500 hover:shadow-sm transition flex flex-col justify-between min-h-[112px]"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-1">
                        <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-slate-100 text-slate-600">
                          {p.unitType === 'weight' ? 'Kg / Grams' : 'Unit'}
                        </span>
                        {isLoyalty && (
                          <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-amber-100 text-amber-800">
                            -20%
                          </span>
                        )}
                      </div>
                      <p className="font-semibold text-sm text-slate-900 mt-1.5 line-clamp-2">{p.name}</p>
                    </div>
                    <div className="flex items-baseline justify-between mt-2">
                      <span className="font-bold text-emerald-700 text-sm">
                        {fmt(p.price)}
                        <span className="text-[10px] font-normal text-slate-500">
                          {p.unitType === 'weight' ? '/kg' : ''}
                        </span>
                      </span>
                      <span className={`text-[10px] font-medium ${p.stock <= 10 ? 'text-rose-600' : 'text-slate-400'}`}>
                        {p.stock} {p.unitType === 'weight' ? 'kg' : 'left'}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Current Bill Cart */}
          <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 shadow-xs flex flex-col h-fit sticky top-20">
            <div className="p-4 border-b border-slate-100">
              <label className="block text-[11px] font-semibold text-slate-500 mb-1">{t.selectCustomer}</label>
              <select
                value={selectedCustomerId}
                onChange={(e) => setSelectedCustomerId(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                <option value="">{t.walkIn}</option>
                {state.customers.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name} {c.id === 'c1' ? '(7-Day Streak ★)' : ''}
                  </option>
                ))}
              </select>
            </div>

            {/* Cart Items */}
            <div className="p-4 space-y-2.5 max-h-72 overflow-y-auto">
              {totals.computedItems.length === 0 ? (
                <div className="text-center py-8 text-slate-400 text-sm">
                  Tap a product or scan barcode to add to bill.
                </div>
              ) : (
                totals.computedItems.map((item) => (
                  <div key={item.productId} className="p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-slate-900 truncate">{item.name}</p>
                        <p className="text-xs text-slate-500">
                          {item.unitLabel} × {fmt(item.price)}
                          {item.unitType === 'weight' ? '/kg' : ''}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className="font-bold text-sm text-slate-900 tabular-nums">
                          {fmt(item.lineTotal - item.discountAmt)}
                        </span>
                        <button
                          onClick={() => setCart(cart.filter((c) => c.productId !== item.productId))}
                          className="text-slate-400 hover:text-rose-600"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                    {item.isLoyalty && (
                      <div className="mt-1.5 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[10px] font-bold">
                        <Award className="w-3 h-3" />
                        {t.loyaltyApplied} (-{fmt(item.discountAmt)})
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>

            {/* Bill Summary */}
            <div className="p-4 border-t border-slate-100 space-y-2 text-sm bg-slate-50/60 rounded-b-2xl">
              <div className="flex justify-between text-slate-600">
                <span>{t.subtotal}</span>
                <span className="tabular-nums">{fmt(totals.subtotal)}</span>
              </div>
              {totals.discountTotal > 0 && (
                <div className="flex justify-between text-amber-700 font-semibold">
                  <span>{t.discount} (Loyalty 20%)</span>
                  <span className="tabular-nums">-{fmt(totals.discountTotal)}</span>
                </div>
              )}
              <div className="flex justify-between text-slate-600">
                <span>GST (CGST + SGST)</span>
                <span className="tabular-nums">{fmt(totals.gstTotal)}</span>
              </div>
              <div className="flex justify-between text-base font-extrabold text-slate-900 pt-2 border-t border-slate-200">
                <span>{t.grandTotal}</span>
                <span className="tabular-nums">{fmt(totals.grandTotal)}</span>
              </div>

              <button
                disabled={cart.length === 0}
                onClick={() => {
                  setCashReceived(String(Math.ceil(totals.grandTotal)));
                  setPaymentModalOpen(true);
                }}
                className="w-full mt-2 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-300 text-white font-bold text-sm transition shadow-sm"
              >
                {t.generateBill}
              </button>
            </div>
          </div>
        </div>
      ) : (
        /* Invoice History List */
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-50 text-slate-500 text-xs uppercase border-b border-slate-200">
                <tr>
                  <th className="px-4 py-3">Invoice</th>
                  <th className="px-4 py-3">Customer</th>
                  <th className="px-4 py-3">Total</th>
                  <th className="px-4 py-3">Paid</th>
                  <th className="px-4 py-3">Pending</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3 text-right">Receipt</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {state.invoices.map((inv) => (
                  <tr key={inv.id} className="hover:bg-slate-50">
                    <td className="px-4 py-3">
                      <p className="font-bold text-slate-900">{inv.id}</p>
                      <p className="text-xs text-slate-500">{inv.date} · {inv.time}</p>
                    </td>
                    <td className="px-4 py-3 font-medium text-slate-800">{inv.customerName}</td>
                    <td className="px-4 py-3 font-bold tabular-nums">{fmt(inv.grandTotal)}</td>
                    <td className="px-4 py-3 text-emerald-700 font-semibold tabular-nums">{fmt(inv.amountPaid)}</td>
                    <td className={`px-4 py-3 font-semibold tabular-nums ${inv.pendingDue > 0 ? 'text-rose-600' : 'text-slate-400'}`}>
                      {fmt(inv.pendingDue)}
                    </td>
                    <td className="px-4 py-3">
                      <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${inv.status === 'Paid' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'}`}>
                        {inv.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button
                        onClick={() => setReceiptInvoice(inv)}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-slate-700"
                      >
                        <Printer className="w-3.5 h-3.5" /> View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Barcode Scanner Modal */}
      {scannerOpen && (
        <Modal title={t.scanBarcode} onClose={() => setScannerOpen(false)}>
          <div className="space-y-3">
            <div className="h-32 rounded-2xl bg-slate-900 flex flex-col items-center justify-center text-white relative overflow-hidden">
              <ScanBarcode className="w-10 h-10 text-emerald-400 mb-1" />
              <p className="text-xs text-slate-300">Tap any product below to simulate scan</p>
              <div className="absolute inset-x-6 top-1/2 h-0.5 bg-emerald-400/70 animate-pulse" />
            </div>
            <div className="space-y-2 max-h-60 overflow-y-auto">
              {state.products.map((p) => (
                <button
                  key={p.id}
                  onClick={() => {
                    addToCart(p);
                    setScannerOpen(false);
                  }}
                  className="w-full flex items-center justify-between p-3 rounded-xl border border-slate-200 hover:border-emerald-500 text-left"
                >
                  <div>
                    <p className="font-semibold text-sm text-slate-900">{p.name}</p>
                    <p className="text-xs font-mono text-slate-500">{p.barcode}</p>
                  </div>
                  <span className="font-bold text-sm text-emerald-700">{fmt(p.price)}</span>
                </button>
              ))}
            </div>
          </div>
        </Modal>
      )}

      {/* Grams / Weight Calculator Modal */}
      {gramsModalProduct && (
        <Modal title={`Enter Weight — ${gramsModalProduct.name}`} onClose={() => setGramsModalProduct(null)}>
          <p className="text-xs text-slate-500 mb-3">
            Price: <span className="font-bold text-slate-800">{fmt(gramsModalProduct.price)} / kg</span>
          </p>
          <div className="grid grid-cols-4 gap-2 mb-3">
            {[100, 250, 500, 1000].map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => setCustomGrams(String(g))}
                className={`py-2 rounded-xl text-xs font-bold border ${
                  Number(customGrams) === g
                    ? 'bg-emerald-600 text-white border-emerald-600'
                    : 'bg-slate-50 text-slate-700 border-slate-200'
                }`}
              >
                {g === 1000 ? '1 kg' : `${g}g`}
              </button>
            ))}
          </div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">Custom Grams</label>
          <input
            type="number"
            value={customGrams}
            onChange={(e) => setCustomGrams(e.target.value)}
            className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-lg font-bold mb-3"
          />
          <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-between mb-4">
            <span className="text-xs font-semibold text-emerald-800">Calculated Price</span>
            <span className="text-lg font-extrabold text-emerald-900">
              {fmt(((parseFloat(customGrams) || 0) * gramsModalProduct.price) / 1000)}
            </span>
          </div>
          <button
            onClick={() => {
              const g = parseFloat(customGrams);
              if (g > 0) {
                addToCart(gramsModalProduct, g);
                setGramsModalProduct(null);
              }
            }}
            className="w-full py-3 rounded-xl bg-emerald-600 text-white font-bold text-sm"
          >
            Add {customGrams || 0}g to Bill
          </button>
        </Modal>
      )}

      {/* Cash / UPI QR / Card Checkout Modal */}
      {paymentModalOpen && (
        <Modal title="Complete Bill & Payment" onClose={() => setPaymentModalOpen(false)}>
          <div className="p-4 rounded-xl bg-slate-900 text-white flex items-center justify-between mb-4">
            <span className="text-sm text-slate-300">Bill Total</span>
            <span className="text-2xl font-extrabold tabular-nums">{fmt(totals.grandTotal)}</span>
          </div>

          <div className="mb-4">
            <label className="block text-xs font-semibold text-slate-600 mb-1.5">Payment Mode</label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'Cash', icon: Banknote },
                { id: 'UPI', icon: Smartphone },
                { id: 'Card', icon: CreditCard },
              ].map(({ id: mode, icon: ModeIcon }) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setPaymentMode(mode)}
                  className={`py-2.5 rounded-xl text-xs font-bold border transition flex items-center justify-center gap-1.5 ${
                    paymentMode === mode
                      ? 'bg-emerald-600 text-white border-emerald-600 shadow-xs'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  <ModeIcon className="w-3.5 h-3.5" />
                  {mode}
                </button>
              ))}
            </div>
          </div>

          {/* CASH ONLY: Cash Paid + Live Balance / Change to Return */}
          {paymentMode === 'Cash' && (
            <div className="mb-5 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">{t.cashReceived}</label>
                <input
                  type="number"
                  value={cashReceived}
                  onChange={(e) => setCashReceived(e.target.value)}
                  placeholder="e.g. 500"
                  className="w-full px-3.5 py-3 rounded-xl border border-slate-300 text-xl font-extrabold focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
                <div className="flex flex-wrap gap-2 mt-2">
                  {[100, 200, 500, 1000, 2000].map((amt) => (
                    <button
                      key={amt}
                      type="button"
                      onClick={() => setCashReceived(String(amt))}
                      className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-slate-700"
                    >
                      ₹{amt}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-100">
                  <p className="text-[11px] font-semibold text-emerald-700">{t.changeToReturn}</p>
                  <p className="text-xl font-extrabold text-emerald-800 tabular-nums">{fmt(changeToReturn)}</p>
                </div>
                <div className="p-3 rounded-xl bg-rose-50 border border-rose-100">
                  <p className="text-[11px] font-semibold text-rose-700">{t.pendingDue}</p>
                  <p className="text-xl font-extrabold text-rose-800 tabular-nums">{fmt(pendingDue)}</p>
                </div>
              </div>
            </div>
          )}

          {/* UPI ONLY: Real UPI QR Code Card */}
          {paymentMode === 'UPI' && (
            <div className="mb-5">
              <UpiQrCard
                upiId={state.user.upiId || 'smartbill@upi'}
                amount={totals.grandTotal}
                shopName={state.user.shopName || 'SmartBill'}
                onCopy={() => showToast('UPI ID copied to clipboard!')}
              />
            </div>
          )}

          {/* CARD ONLY: Secure Card Details Form (Masked last 4 digits stored) */}
          {paymentMode === 'Card' && (
            <div className="mb-5 p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-700">Enter Card Details</span>
                <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-700">
                  {getCardBrand(cardDetails.number)}
                </span>
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-500 mb-1">Cardholder Name</label>
                <input
                  value={cardDetails.name}
                  onChange={(e) => setCardDetails({ ...cardDetails, name: e.target.value })}
                  placeholder="e.g. Karthik R"
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-500 mb-1">Card Number</label>
                <input
                  value={cardDetails.number}
                  onChange={(e) => setCardDetails({ ...cardDetails, number: formatCardNumber(e.target.value) })}
                  placeholder="4532 1234 5678 9010"
                  maxLength={19}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-sm font-mono tracking-wider focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-500 mb-1">Expiry (MM/YY)</label>
                  <input
                    value={cardDetails.expiry}
                    onChange={(e) => {
                      const d = e.target.value.replace(/\D/g, '').slice(0, 4);
                      const formatted = d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d;
                      setCardDetails({ ...cardDetails, expiry: formatted });
                    }}
                    placeholder="08/29"
                    maxLength={5}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-sm font-mono focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-500 mb-1">CVV</label>
                  <input
                    type="password"
                    value={cardDetails.cvv}
                    onChange={(e) => setCardDetails({ ...cardDetails, cvv: e.target.value.replace(/\D/g, '').slice(0, 4) })}
                    placeholder="•••"
                    maxLength={4}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-sm font-mono focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>
              <p className="text-[10px] text-slate-400">
                For security, only the masked last 4 digits are saved in the invoice record.
              </p>
            </div>
          )}

          <button
            onClick={finalizeBill}
            className="w-full py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-sm"
          >
            {paymentMode === 'UPI' ? 'Confirm UPI Payment & Generate Invoice' : paymentMode === 'Card' ? 'Confirm Card Payment & Generate Invoice' : 'Confirm & Generate Invoice'}
          </button>
        </Modal>
      )}

      {/* Receipt Preview Modal */}
      {receiptInvoice && (
        <Modal title={`Receipt ${receiptInvoice.id}`} onClose={() => setReceiptInvoice(null)}>
          <div className="font-mono text-xs bg-slate-50 p-4 rounded-xl border border-dashed border-slate-300 space-y-2">
            <div className="text-center border-b border-dashed border-slate-300 pb-2">
              <p className="font-bold text-sm text-slate-900">{state.user.shopName}</p>
              <p className="text-slate-500">{state.user.address}</p>
              <p className="text-slate-500">GSTIN: {state.user.gstin}</p>
            </div>
            <div className="flex justify-between text-slate-600">
              <span>Bill: {receiptInvoice.id}</span>
              <span>{receiptInvoice.date}</span>
            </div>
            <div className="text-slate-600">Customer: {receiptInvoice.customerName}</div>
            <div className="border-t border-b border-dashed border-slate-300 py-2 space-y-1">
              {receiptInvoice.items.map((it, i) => (
                <div key={i} className="flex justify-between">
                  <span>
                    {it.name} ({it.unitLabel})
                  </span>
                  <span>{fmt(it.lineTotal - (it.discountAmt || 0))}</span>
                </div>
              ))}
            </div>
            <div className="flex justify-between font-bold text-sm text-slate-900">
              <span>Grand Total</span>
              <span>{fmt(receiptInvoice.grandTotal)}</span>
            </div>
            <div className="flex justify-between text-slate-600">
              <span>Paid ({receiptInvoice.paymentMode})</span>
              <span>{fmt(receiptInvoice.amountPaid)}</span>
            </div>
            {receiptInvoice.paymentMode === 'Cash' && receiptInvoice.changeReturned > 0 && (
              <div className="flex justify-between text-emerald-700 font-bold">
                <span>Change Returned</span>
                <span>{fmt(receiptInvoice.changeReturned)}</span>
              </div>
            )}
            {receiptInvoice.paymentMode === 'UPI' && (
              <div className="pt-1 border-t border-dashed border-slate-200 space-y-1 text-indigo-800">
                <div className="flex justify-between">
                  <span>UPI ID:</span>
                  <span>{receiptInvoice.upiId || state.user.upiId || 'smartbill@upi'}</span>
                </div>
                <div className="flex justify-between">
                  <span>Ref ID:</span>
                  <span>{receiptInvoice.upiRef || 'UPI-VERIFIED'}</span>
                </div>
              </div>
            )}
            {receiptInvoice.paymentMode === 'Card' && receiptInvoice.cardLast4 && (
              <div className="pt-1 border-t border-dashed border-slate-200 space-y-1 text-slate-700">
                <div className="flex justify-between">
                  <span>Card ({receiptInvoice.cardBrand || 'Card'}):</span>
                  <span>**** **** **** {receiptInvoice.cardLast4}</span>
                </div>
                {receiptInvoice.cardHolder && (
                  <div className="flex justify-between">
                    <span>Holder:</span>
                    <span>{receiptInvoice.cardHolder}</span>
                  </div>
                )}
              </div>
            )}
            {receiptInvoice.pendingDue > 0 && (
              <div className="flex justify-between text-rose-600 font-bold">
                <span>Pending Due</span>
                <span>{fmt(receiptInvoice.pendingDue)}</span>
              </div>
            )}
          </div>
          <button
            onClick={() => window.print()}
            className="w-full mt-4 py-2.5 rounded-xl bg-slate-900 text-white text-sm font-semibold flex items-center justify-center gap-2"
          >
            <Printer className="w-4 h-4" /> Print / Save Receipt
          </button>
        </Modal>
      )}
    </div>
  );
}

// ============================================================================
// 8. PRODUCT & STOCK VIEW
// ============================================================================
function StockView({ state, t, updateState, showToast }) {
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({
    name: '',
    barcode: '',
    category: 'Essentials',
    unitType: 'unit',
    price: '',
    gst: '5',
    stock: '',
  });

  const openAdd = () => {
    setEditingId(null);
    setForm({ name: '', barcode: `890${Math.floor(1000000 + Math.random() * 9000000)}`, category: 'Essentials', unitType: 'unit', price: '', gst: '5', stock: '' });
    setModalOpen(true);
  };

  const openEdit = (p) => {
    setEditingId(p.id);
    setForm({ ...p, price: String(p.price), gst: String(p.gst), stock: String(p.stock) });
    setModalOpen(true);
  };

  const saveProduct = (e) => {
    e.preventDefault();
    const payload = {
      id: editingId || `p-${Date.now()}`,
      name: form.name,
      barcode: form.barcode,
      category: form.category,
      unitType: form.unitType,
      price: parseFloat(form.price) || 0,
      gst: parseFloat(form.gst) || 0,
      stock: parseFloat(form.stock) || 0,
    };
    const next = editingId
      ? state.products.map((p) => (p.id === editingId ? payload : p))
      : [payload, ...state.products];
    updateState({ products: next });
    setModalOpen(false);
    showToast(editingId ? 'Product updated.' : 'Product added.');
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-600">{state.products.length} products in inventory</p>
        <button
          onClick={openAdd}
          className="px-4 py-2.5 rounded-xl bg-emerald-600 text-white text-sm font-semibold flex items-center gap-2 hover:bg-emerald-700"
        >
          <Plus className="w-4 h-4" />
          {t.addProduct}
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-slate-500 text-xs uppercase border-b border-slate-200">
              <tr>
                <th className="px-4 py-3">Product</th>
                <th className="px-4 py-3">Barcode</th>
                <th className="px-4 py-3">Type</th>
                <th className="px-4 py-3">Price</th>
                <th className="px-4 py-3">GST</th>
                <th className="px-4 py-3">Stock</th>
                <th className="px-4 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {state.products.map((p) => (
                <tr key={p.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3 font-semibold text-slate-900">{p.name}</td>
                  <td className="px-4 py-3 font-mono text-xs text-slate-500">{p.barcode}</td>
                  <td className="px-4 py-3 text-xs">{p.unitType === 'weight' ? 'Grams / Kg' : 'Piece'}</td>
                  <td className="px-4 py-3 font-bold tabular-nums">
                    {fmt(p.price)}
                    {p.unitType === 'weight' ? '/kg' : ''}
                  </td>
                  <td className="px-4 py-3 text-xs">{p.gst}%</td>
                  <td className="px-4 py-3">
                    <span
                      className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                        p.stock <= 10 ? 'bg-rose-50 text-rose-700' : 'bg-emerald-50 text-emerald-700'
                      }`}
                    >
                      {p.stock} {p.unitType === 'weight' ? 'kg' : 'pcs'} · {p.stock <= 10 ? t.lowStock : t.inStock}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button onClick={() => openEdit(p)} className="text-indigo-600 hover:underline text-xs font-semibold">
                      {t.edit}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {modalOpen && (
        <Modal title={editingId ? 'Edit Product' : 'Add Product'} onClose={() => setModalOpen(false)}>
          <form onSubmit={saveProduct} className="space-y-3">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Product Name</label>
              <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Barcode</label>
                <input required value={form.barcode} onChange={(e) => setForm({ ...form, barcode: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm font-mono" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Unit Type</label>
                <select value={form.unitType} onChange={(e) => setForm({ ...form, unitType: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm">
                  <option value="unit">Piece / Unit</option>
                  <option value="weight">Grams / Kg</option>
                </select>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Price (₹)</label>
                <input required type="number" step="0.01" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">GST %</label>
                <input type="number" value={form.gst} onChange={(e) => setForm({ ...form, gst: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Stock Qty</label>
                <input required type="number" step="0.01" value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm" />
              </div>
            </div>
            <button type="submit" className="w-full py-3 rounded-xl bg-emerald-600 text-white font-bold text-sm hover:bg-emerald-700 mt-2">
              {t.save}
            </button>
          </form>
        </Modal>
      )}
    </div>
  );
}

// ============================================================================
// 9. CUSTOMERS VIEW (WITH 7-DAY STREAK LOYALTY INDICATOR)
// ============================================================================
function CustomersView({ state, t, updateState, showToast }) {
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({ name: '', phone: '' });

  const addCustomer = (e) => {
    e.preventDefault();
    const newC = {
      id: `c-${Date.now()}`,
      name: form.name,
      phone: form.phone,
      totalSpend: 0,
      pendingDue: 0,
      purchaseHistory: {},
    };
    updateState({ customers: [newC, ...state.customers] });
    setModalOpen(false);
    setForm({ name: '', phone: '' });
    showToast('Customer added!');
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-600">
          Customers buying the same product for 7 continuous days automatically get <span className="font-bold text-amber-700">20% off</span>.
        </p>
        <button
          onClick={() => setModalOpen(true)}
          className="px-4 py-2.5 rounded-xl bg-emerald-600 text-white text-sm font-semibold flex items-center gap-2 shrink-0"
        >
          <Plus className="w-4 h-4" />
          {t.addCustomer}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {state.customers.map((c) => {
          const eligibleProducts = state.products.filter((p) => hasSevenDayStreak(c, p.id));
          return (
            <div key={c.id} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-3">
              <div className="flex items-start justify-between">
                <div>
                  <h4 className="font-bold text-slate-900">{c.name}</h4>
                  <p className="text-xs text-slate-500">{c.phone}</p>
                </div>
                {eligibleProducts.length > 0 && (
                  <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-amber-100 text-amber-800 text-[10px] font-bold">
                    <Award className="w-3 h-3" /> 20% Eligible
                  </span>
                )}
              </div>

              <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-100 text-xs">
                <div>
                  <span className="text-slate-500 block">Total Spend</span>
                  <span className="font-bold text-slate-900 text-sm tabular-nums">{fmt(c.totalSpend)}</span>
                </div>
                <div>
                  <span className="text-slate-500 block">Pending Due</span>
                  <span className={`font-bold text-sm tabular-nums ${c.pendingDue > 0 ? 'text-rose-600' : 'text-emerald-700'}`}>
                    {fmt(c.pendingDue)}
                  </span>
                </div>
              </div>

              {eligibleProducts.length > 0 && (
                <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-100 text-xs text-amber-900">
                  <span className="font-bold">7-Day Streak on:</span>{' '}
                  {eligibleProducts.map((p) => p.name).join(', ')}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {modalOpen && (
        <Modal title="Add Customer" onClose={() => setModalOpen(false)}>
          <form onSubmit={addCustomer} className="space-y-3">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Customer Name</label>
              <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Phone Number</label>
              <input required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm" />
            </div>
            <button type="submit" className="w-full py-3 rounded-xl bg-emerald-600 text-white font-bold text-sm">
              {t.save}
            </button>
          </form>
        </Modal>
      )}
    </div>
  );
}

// ============================================================================
// 10. PAYMENTS VIEW (LOG + COLLECT PENDING)
// ============================================================================
function PaymentsView({ state, t, updateState, showToast }) {
  const [collectTarget, setCollectTarget] = useState(null);
  const [collectAmount, setCollectAmount] = useState('');
  const [collectMode, setCollectMode] = useState('Cash');

  const dueCustomers = state.customers.filter((c) => c.pendingDue > 0);

  const handleCollect = () => {
    const amt = parseFloat(collectAmount);
    if (!amt || amt <= 0) return;
    const paid = Math.min(amt, collectTarget.pendingDue);

    const updatedCustomers = state.customers.map((c) =>
      c.id === collectTarget.id ? { ...c, pendingDue: Math.max(0, Number((c.pendingDue - paid).toFixed(2))) } : c
    );
    const newPay = {
      id: `PAY-${Date.now()}`,
      invoiceId: 'DUE-CLEAR',
      customerName: collectTarget.name,
      date: getPastDateStr(0),
      amount: paid,
      mode: collectMode,
      note: 'Pending Due Collected',
    };
    updateState({ customers: updatedCustomers, payments: [newPay, ...state.payments] });
    setCollectTarget(null);
    setCollectAmount('');
    showToast(`Collected ${fmt(paid)} from ${collectTarget.name}`);
  };

  return (
    <div className="space-y-6">
      {/* Pending Dues Section */}
      {dueCustomers.length > 0 && (
        <div className="bg-rose-50/70 border border-rose-200 rounded-2xl p-4 sm:p-5">
          <h4 className="font-bold text-rose-900 mb-3">Pending Customer Dues ({dueCustomers.length})</h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {dueCustomers.map((c) => (
              <div key={c.id} className="bg-white p-3.5 rounded-xl border border-rose-100 flex items-center justify-between">
                <div>
                  <p className="font-semibold text-sm text-slate-900">{c.name}</p>
                  <p className="text-xs text-rose-600 font-bold tabular-nums">Due: {fmt(c.pendingDue)}</p>
                </div>
                <button
                  onClick={() => {
                    setCollectTarget(c);
                    setCollectAmount(String(c.pendingDue));
                  }}
                  className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700"
                >
                  {t.collectPending}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Payment History Table */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        <div className="p-4 border-b border-slate-100 font-bold text-slate-900">Payment Log</div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-slate-500 text-xs uppercase border-b border-slate-200">
              <tr>
                <th className="px-4 py-3">Date</th>
                <th className="px-4 py-3">Customer</th>
                <th className="px-4 py-3">Ref</th>
                <th className="px-4 py-3">Mode</th>
                <th className="px-4 py-3 text-right">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {state.payments.map((pay) => (
                <tr key={pay.id}>
                  <td className="px-4 py-3 text-slate-500">{pay.date}</td>
                  <td className="px-4 py-3 font-semibold text-slate-900">{pay.customerName}</td>
                  <td className="px-4 py-3 text-xs text-slate-500">{pay.invoiceId} · {pay.note}</td>
                  <td className="px-4 py-3">
                    <span className="text-xs font-semibold px-2 py-0.5 rounded bg-slate-100 text-slate-700">{pay.mode}</span>
                  </td>
                  <td className="px-4 py-3 text-right font-bold text-emerald-700 tabular-nums">{fmt(pay.amount)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {collectTarget && (
        <Modal title={`Collect Pending — ${collectTarget.name}`} onClose={() => setCollectTarget(null)}>
          <p className="text-sm text-slate-600 mb-3">
            Total Pending: <span className="font-bold text-rose-600">{fmt(collectTarget.pendingDue)}</span>
          </p>
          <input
            type="number"
            value={collectAmount}
            onChange={(e) => setCollectAmount(e.target.value)}
            className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-lg font-bold mb-3"
          />
          <div className="grid grid-cols-3 gap-2 mb-4">
            {['Cash', 'UPI', 'Card'].map((m) => (
              <button
                key={m}
                onClick={() => setCollectMode(m)}
                className={`py-2 rounded-xl text-xs font-bold border ${collectMode === m ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-slate-50'}`}
              >
                {m}
              </button>
            ))}
          </div>
          <button onClick={handleCollect} className="w-full py-3 rounded-xl bg-emerald-600 text-white font-bold text-sm">
            Confirm Collection
          </button>
        </Modal>
      )}
    </div>
  );
}

// ============================================================================
// 11. REPORTS VIEW (PLAN-GATED DAILY / WEEKLY / MONTHLY)
// ============================================================================
function ReportsView({ state, t, activePlan, onUpgrade }) {
  const [period, setPeriod] = useState('daily');
  const allowed = activePlan ? activePlan.reportsAllowed : ['daily'];
  const isLocked = !allowed.includes(period);

  const totalSales = state.invoices.reduce((s, i) => s + i.grandTotal, 0);
  const multiplier = period === 'daily' ? 1 : period === 'weekly' ? 6.4 : 26;
  const chartData =
    period === 'daily'
      ? [
          { label: '9AM', val: 30 },
          { label: '12PM', val: 80 },
          { label: '3PM', val: 55 },
          { label: '6PM', val: 95 },
          { label: '9PM', val: 65 },
        ]
      : period === 'weekly'
      ? [
          { label: 'Mon', val: 60 },
          { label: 'Tue', val: 75 },
          { label: 'Wed', val: 50 },
          { label: 'Thu', val: 90 },
          { label: 'Fri', val: 85 },
          { label: 'Sat', val: 100 },
          { label: 'Sun', val: 70 },
        ]
      : [
          { label: 'W1', val: 68 },
          { label: 'W2', val: 82 },
          { label: 'W3', val: 74 },
          { label: 'W4', val: 96 },
        ];

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 bg-white p-1 rounded-xl border border-slate-200">
          {['daily', 'weekly', 'monthly'].map((p) => {
            const locked = !allowed.includes(p);
            return (
              <button
                key={p}
                onClick={() => setPeriod(p)}
                className={`px-4 py-2 rounded-lg text-sm font-semibold flex items-center gap-1.5 transition ${
                  period === p ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                {locked && <Lock className="w-3.5 h-3.5 text-amber-500" />}
                {t[p]}
              </button>
            );
          })}
        </div>
        <span className="text-xs font-semibold text-indigo-700 bg-indigo-50 px-3 py-1.5 rounded-full">
          Plan: {activePlan?.name || 'Single'}
        </span>
      </div>

      {isLocked ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center max-w-lg mx-auto">
          <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center mx-auto mb-3">
            <Lock className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-slate-900 capitalize">{period} Reports Locked</h3>
          <p className="text-sm text-slate-500 mt-1 mb-5">
            Upgrade to the {period === 'weekly' ? 'Growth (₹399/mo)' : 'Business (₹699/mo)'} plan or activate the 7-Day Free Trial to unlock {period} analytics.
          </p>
          <button
            onClick={onUpgrade}
            className="px-5 py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700"
          >
            Upgrade Plan
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-white p-5 rounded-2xl border border-slate-200">
              <p className="text-xs text-slate-500 capitalize">{period} Revenue</p>
              <p className="text-2xl font-extrabold text-slate-900 mt-1 tabular-nums">{fmt(totalSales * multiplier)}</p>
            </div>
            <div className="bg-white p-5 rounded-2xl border border-slate-200">
              <p className="text-xs text-slate-500 capitalize">Estimated Bills</p>
              <p className="text-2xl font-extrabold text-indigo-700 mt-1 tabular-nums">
                {Math.round(state.invoices.length * multiplier)}
              </p>
            </div>
            <div className="bg-white p-5 rounded-2xl border border-slate-200">
              <p className="text-xs text-slate-500 capitalize">Avg. Bill Value</p>
              <p className="text-2xl font-extrabold text-emerald-700 mt-1 tabular-nums">
                {fmt(state.invoices.length ? totalSales / state.invoices.length : 0)}
              </p>
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200">
            <h4 className="font-bold text-slate-900 mb-4 capitalize">{period} Sales Trend</h4>
            <div className="flex items-end justify-between gap-2 h-48 pt-4">
              {chartData.map((bar) => (
                <div key={bar.label} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                  <div
                    className="w-full max-w-[48px] bg-gradient-to-t from-emerald-600 to-emerald-400 rounded-t-xl transition-all"
                    style={{ height: `${bar.val}%` }}
                  />
                  <span className="text-xs font-medium text-slate-500">{bar.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// 12. STAFF & PERMISSIONS VIEW
// ============================================================================
function StaffView({ state, t, updateState, showToast }) {
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({ name: '', role: 'Cashier', phone: '' });

  const togglePermission = (staffId, permKey) => {
    const updated = state.staff.map((s) =>
      s.id === staffId
        ? { ...s, permissions: { ...s.permissions, [permKey]: !s.permissions[permKey] } }
        : s
    );
    updateState({ staff: updated });
  };

  const addStaff = (e) => {
    e.preventDefault();
    const newS = {
      id: `s-${Date.now()}`,
      name: form.name,
      role: form.role,
      phone: form.phone,
      permissions: { billing: true, stockEdit: false, reports: false, discounts: false, settings: false },
    };
    updateState({ staff: [...state.staff, newS] });
    setModalOpen(false);
    setForm({ name: '', role: 'Cashier', phone: '' });
    showToast('Staff member added.');
  };

  const permLabels = [
    { key: 'billing', label: 'Billing' },
    { key: 'stockEdit', label: 'Stock Edit' },
    { key: 'reports', label: 'Reports' },
    { key: 'discounts', label: 'Discounts' },
    { key: 'settings', label: 'Settings' },
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-600">Manage staff role-based access toggles.</p>
        <button
          onClick={() => setModalOpen(true)}
          className="px-4 py-2.5 rounded-xl bg-emerald-600 text-white text-sm font-semibold flex items-center gap-2"
        >
          <Plus className="w-4 h-4" /> Add Staff
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {state.staff.map((member) => (
          <div key={member.id} className="bg-white p-5 rounded-2xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-bold text-slate-900">{member.name}</h4>
                <p className="text-xs text-slate-500">
                  {member.role} · {member.phone}
                </p>
              </div>
              <ShieldCheck className="w-5 h-5 text-indigo-600" />
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {permLabels.map((pl) => {
                const enabled = member.permissions[pl.key];
                return (
                  <button
                    key={pl.key}
                    onClick={() => togglePermission(member.id, pl.key)}
                    className={`px-2.5 py-2 rounded-xl text-xs font-semibold border transition flex items-center justify-between ${
                      enabled
                        ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                        : 'bg-slate-50 text-slate-400 border-slate-200'
                    }`}
                  >
                    <span>{pl.label}</span>
                    <span className={`w-2 h-2 rounded-full ${enabled ? 'bg-emerald-500' : 'bg-slate-300'}`} />
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {modalOpen && (
        <Modal title="Add Staff Member" onClose={() => setModalOpen(false)}>
          <form onSubmit={addStaff} className="space-y-3">
            <input required placeholder="Full Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm" />
            <input required placeholder="Role (e.g. Cashier)" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm" />
            <input required placeholder="Phone Number" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm" />
            <button type="submit" className="w-full py-3 rounded-xl bg-emerald-600 text-white font-bold text-sm">
              {t.save}
            </button>
          </form>
        </Modal>
      )}
    </div>
  );
}

// ============================================================================
// 13. EXTRA FEATURES (STOCK TRANSFER, PURCHASES, EXPENSES, VOICE ASSISTANT)
// ============================================================================
function ExtrasView({ state, t, updateState, showToast, onNavigate, onVoicePayment }) {
  const [tab, setTab] = useState('voice'); // voice | transfer | purchases | expenses
  const [expenseForm, setExpenseForm] = useState({ category: 'Electricity', amount: '', note: '' });
  const [purchaseForm, setPurchaseForm] = useState({ supplier: '', productId: state.products[0]?.id || '', qty: '10', cost: '' });
  const [voiceInput, setVoiceInput] = useState('');
  const [voiceReply, setVoiceReply] = useState('Try saying or tapping: "Pay by UPI", "Show QR", "Pay by Cash", "Pay by Card", or "Total sales today".');
  const [listening, setListening] = useState(false);

  const speak = (msg) => {
    try {
      if (window.speechSynthesis) {
        const u = new SpeechSynthesisUtterance(msg);
        u.lang = 'en-IN';
        window.speechSynthesis.speak(u);
      }
    } catch (_) {}
  };

  const runVoiceCommand = (text) => {
    const q = (text || '').toLowerCase();
    if (q.includes('upi') || q.includes('qr')) {
      const msg = 'Opening invoice with UPI QR Code ready for payment.';
      setVoiceReply(msg);
      speak(msg);
      if (onVoicePayment) onVoicePayment('UPI');
    } else if (q.includes('card')) {
      const msg = 'Opening invoice with Card details form ready.';
      setVoiceReply(msg);
      speak(msg);
      if (onVoicePayment) onVoicePayment('Card');
    } else if (q.includes('cash') || q.includes('balance')) {
      const msg = 'Opening invoice with Cash balance calculator ready.';
      setVoiceReply(msg);
      speak(msg);
      if (onVoicePayment) onVoicePayment('Cash');
    } else if (q.includes('invoice') || q.includes('bill')) {
      const msg = 'Opening Bills & Invoices.';
      setVoiceReply(msg);
      speak(msg);
      if (onNavigate) onNavigate('bills');
    } else if (q.includes('sales') || q.includes('total')) {
      const total = state.invoices.reduce((s, i) => s + i.grandTotal, 0);
      const msg = `Total sales recorded is ${fmt(total)} across ${state.invoices.length} bills.`;
      setVoiceReply(msg);
      speak(msg);
    } else if (q.includes('pending') || q.includes('due')) {
      const due = state.customers.reduce((s, c) => s + c.pendingDue, 0);
      const msg = `Total pending customer dues are ${fmt(due)}.`;
      setVoiceReply(msg);
      speak(msg);
    } else if (q.includes('stock') || q.includes('low')) {
      const low = state.products.filter((p) => p.stock <= 10).map((p) => p.name);
      const msg = low.length ? `Low stock items: ${low.join(', ')}.` : 'All products have healthy stock.';
      setVoiceReply(msg);
      speak(msg);
    } else {
      setVoiceReply(`Heard: "${text}". Try "Pay by UPI", "Show QR", "Pay by Cash", "Pay by Card", or "Total sales today".`);
    }
  };

  const startListening = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      showToast('Voice API not supported in this browser; use text input.', 'error');
      return;
    }
    const rec = new SpeechRecognition();
    rec.lang = state.lang === 'ta' ? 'ta-IN' : state.lang === 'hi' ? 'hi-IN' : state.lang === 'te' ? 'te-IN' : 'en-IN';
    rec.onstart = () => setListening(true);
    rec.onend = () => setListening(false);
    rec.onresult = (e) => {
      const transcript = e.results[0][0].transcript;
      setVoiceInput(transcript);
      runVoiceCommand(transcript);
    };
    rec.start();
  };

  const addExpense = (e) => {
    e.preventDefault();
    const newExp = {
      id: `EXP-${Date.now()}`,
      date: getPastDateStr(0),
      category: expenseForm.category,
      amount: parseFloat(expenseForm.amount) || 0,
      note: expenseForm.note,
    };
    updateState({ expenses: [newExp, ...state.expenses] });
    setExpenseForm({ category: 'Electricity', amount: '', note: '' });
    showToast('Expense logged.');
  };

  const addPurchase = (e) => {
    e.preventDefault();
    const prod = state.products.find((p) => p.id === purchaseForm.productId);
    if (!prod) return;
    const qtyNum = parseFloat(purchaseForm.qty) || 0;
    const updatedProducts = state.products.map((p) =>
      p.id === prod.id ? { ...p, stock: Number((p.stock + qtyNum).toFixed(2)) } : p
    );
    const newPo = {
      id: `PO-${Date.now()}`,
      date: getPastDateStr(0),
      supplier: purchaseForm.supplier || 'Local Supplier',
      productName: prod.name,
      qty: `${qtyNum} ${prod.unitType === 'weight' ? 'kg' : 'pcs'}`,
      cost: parseFloat(purchaseForm.cost) || 0,
    };
    updateState({ products: updatedProducts, purchases: [newPo, ...state.purchases] });
    setPurchaseForm({ supplier: '', productId: state.products[0]?.id || '', qty: '10', cost: '' });
    showToast(`Restocked ${prod.name}!`);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2 bg-white p-1.5 rounded-xl border border-slate-200 w-fit">
        {[
          { id: 'voice', label: t.voiceAssistant, icon: Mic },
          { id: 'transfer', label: t.stockTransfer, icon: ArrowRightLeft },
          { id: 'purchases', label: t.purchases, icon: ShoppingBag },
          { id: 'expenses', label: t.expenses, icon: TrendingDown },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => setTab(item.id)}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition ${
                tab === item.id ? 'bg-indigo-600 text-white' : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              {item.label}
            </button>
          );
        })}
      </div>

      {tab === 'voice' && (
        <div className="bg-white p-5 rounded-2xl border border-slate-200 max-w-2xl">
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-bold text-slate-900">{t.voiceAssistant}</h4>
            <button
              onClick={startListening}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition ${
                listening ? 'bg-rose-600 text-white animate-pulse' : 'bg-indigo-600 text-white hover:bg-indigo-700'
              }`}
            >
              {listening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
              {listening ? 'Listening...' : 'Tap to Speak'}
            </button>
          </div>
          <div className="p-4 rounded-xl bg-indigo-50 text-indigo-900 text-sm mb-3">{voiceReply}</div>
          <div className="flex flex-wrap gap-2 mb-4">
            {['Pay by UPI', 'Show QR', 'Pay by Cash', 'Pay by Card', 'Total sales today', 'Pending dues'].map((chip) => (
              <button
                key={chip}
                type="button"
                onClick={() => {
                  setVoiceInput(chip);
                  runVoiceCommand(chip);
                }}
                className="px-3 py-1.5 rounded-full bg-slate-100 hover:bg-indigo-100 hover:text-indigo-700 text-xs font-semibold text-slate-700 transition"
              >
                {chip}
              </button>
            ))}
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              runVoiceCommand(voiceInput);
            }}
            className="flex gap-2"
          >
            <input
              value={voiceInput}
              onChange={(e) => setVoiceInput(e.target.value)}
              placeholder='e.g. "Total sales today" or "Pending dues"'
              className="flex-1 px-3 py-2.5 rounded-xl border border-slate-200 text-sm"
            />
            <button type="submit" className="px-4 py-2.5 rounded-xl bg-slate-900 text-white text-sm font-semibold">
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}

      {tab === 'transfer' && (
        <div className="bg-white p-5 rounded-2xl border border-slate-200 space-y-3">
          <h4 className="font-bold text-slate-900">Recent Stock Transfers</h4>
          {state.transfers.map((tr) => (
            <div key={tr.id} className="p-3 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-between text-sm">
              <div>
                <p className="font-semibold text-slate-900">{tr.productName} ({tr.qty})</p>
                <p className="text-xs text-slate-500">{tr.from} → {tr.to}</p>
              </div>
              <span className="text-xs text-slate-400">{tr.date}</span>
            </div>
          ))}
        </div>
      )}

      {tab === 'purchases' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <form onSubmit={addPurchase} className="bg-white p-5 rounded-2xl border border-slate-200 space-y-3">
            <h4 className="font-bold text-slate-900">Record Supplier Purchase (Auto Restock)</h4>
            <input required placeholder="Supplier Name" value={purchaseForm.supplier} onChange={(e) => setPurchaseForm({ ...purchaseForm, supplier: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm" />
            <select value={purchaseForm.productId} onChange={(e) => setPurchaseForm({ ...purchaseForm, productId: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm">
              {state.products.map((p) => (
                <option key={p.id} value={p.id}>{p.name}</option>
              ))}
            </select>
            <div className="grid grid-cols-2 gap-2">
              <input required type="number" placeholder="Qty added" value={purchaseForm.qty} onChange={(e) => setPurchaseForm({ ...purchaseForm, qty: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm" />
              <input required type="number" placeholder="Total Cost (₹)" value={purchaseForm.cost} onChange={(e) => setPurchaseForm({ ...purchaseForm, cost: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm" />
            </div>
            <button type="submit" className="w-full py-2.5 rounded-xl bg-emerald-600 text-white text-sm font-semibold">
              Add Purchase & Increment Stock
            </button>
          </form>
          <div className="bg-white p-5 rounded-2xl border border-slate-200 space-y-2.5">
            <h4 className="font-bold text-slate-900">Purchase History</h4>
            {state.purchases.map((po) => (
              <div key={po.id} className="p-3 rounded-xl bg-slate-50 text-sm flex justify-between">
                <div>
                  <p className="font-semibold text-slate-900">{po.productName} (+{po.qty})</p>
                  <p className="text-xs text-slate-500">{po.supplier} · {po.date}</p>
                </div>
                <span className="font-bold text-slate-900">{fmt(po.cost)}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'expenses' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <form onSubmit={addExpense} className="bg-white p-5 rounded-2xl border border-slate-200 space-y-3">
            <h4 className="font-bold text-slate-900">Log Shop Expense</h4>
            <select value={expenseForm.category} onChange={(e) => setExpenseForm({ ...expenseForm, category: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm">
              <option>Electricity</option>
              <option>Rent</option>
              <option>Delivery</option>
              <option>Tea / Misc</option>
            </select>
            <input required type="number" placeholder="Amount (₹)" value={expenseForm.amount} onChange={(e) => setExpenseForm({ ...expenseForm, amount: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm" />
            <input placeholder="Short note" value={expenseForm.note} onChange={(e) => setExpenseForm({ ...expenseForm, note: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm" />
            <button type="submit" className="w-full py-2.5 rounded-xl bg-slate-900 text-white text-sm font-semibold">
              Save Expense
            </button>
          </form>
          <div className="bg-white p-5 rounded-2xl border border-slate-200 space-y-2.5">
            <h4 className="font-bold text-slate-900">Recent Expenses</h4>
            {state.expenses.map((ex) => (
              <div key={ex.id} className="p-3 rounded-xl bg-slate-50 text-sm flex justify-between">
                <div>
                  <p className="font-semibold text-slate-900">{ex.category}</p>
                  <p className="text-xs text-slate-500">{ex.note} · {ex.date}</p>
                </div>
                <span className="font-bold text-rose-600">{fmt(ex.amount)}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// 14. BUSINESS SETTINGS VIEW
// ============================================================================
function SettingsView({ state, t, activePlan, updateState, showToast, onOpenSubscription, onLogout, onReset }) {
  const [form, setForm] = useState(state.user);

  const saveProfile = (e) => {
    e.preventDefault();
    updateState({ user: form });
    showToast('Business settings saved.');
  };

  return (
    <div className="max-w-3xl space-y-5">
      <form onSubmit={saveProfile} className="bg-white p-5 rounded-2xl border border-slate-200 space-y-4">
        <h4 className="font-bold text-slate-900">Owner Profile & GST Settings</h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Owner Name</label>
            <input value={form.ownerName} onChange={(e) => setForm({ ...form, ownerName: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Shop Name</label>
            <input value={form.shopName} onChange={(e) => setForm({ ...form, shopName: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">GSTIN</label>
            <input value={form.gstin} onChange={(e) => setForm({ ...form, gstin: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm font-mono" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Phone</label>
            <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm" />
          </div>
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">Shop Address</label>
          <input value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">Business UPI ID (for Invoice QR Code)</label>
          <input
            value={form.upiId || ''}
            onChange={(e) => setForm({ ...form, upiId: e.target.value })}
            placeholder="smartbill@upi"
            className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm font-mono"
          />
        </div>
        <button type="submit" className="px-5 py-2.5 rounded-xl bg-emerald-600 text-white text-sm font-semibold">
          {t.save}
        </button>
      </form>

      {/* Subscription Card */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 flex items-center justify-between gap-4">
        <div>
          <h4 className="font-bold text-slate-900">Active Subscription Plan</h4>
          <p className="text-sm text-indigo-700 font-semibold mt-0.5">{activePlan ? activePlan.name : 'No Plan Selected'}</p>
        </div>
        <button onClick={onOpenSubscription} className="px-4 py-2 rounded-xl bg-indigo-50 text-indigo-700 text-xs font-bold hover:bg-indigo-100">
          Manage Plan
        </button>
      </div>

      {/* Actions */}
      <div className="flex flex-wrap gap-3">
        <button onClick={onLogout} className="px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-700 text-sm font-semibold flex items-center gap-2">
          <LogOut className="w-4 h-4" /> {t.logout}
        </button>
        <button onClick={onReset} className="px-4 py-2.5 rounded-xl border border-rose-200 bg-rose-50 text-rose-700 text-sm font-semibold flex items-center gap-2">
          <RotateCcw className="w-4 h-4" /> Reset Demo Data
        </button>
      </div>
    </div>
  );
}

// ============================================================================
// 15. REUSABLE MODAL COMPONENT
// ============================================================================
function Modal({ title, onClose, children }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-[1px]" onClick={onClose} />
      <div className="relative bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-md max-h-[90vh] overflow-y-auto p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-slate-900">{title}</h3>
          <button onClick={onClose} className="p-1 rounded-lg hover:bg-slate-100 text-slate-500">
            <X className="w-5 h-5" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}