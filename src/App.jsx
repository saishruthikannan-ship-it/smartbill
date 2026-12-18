import React, { useState, useMemo, useRef, useEffect } from 'react';
import {
  LayoutDashboard,
  Package,
  FileText,
  Users,
  Boxes,
  Truck,
  ShoppingCart,
  Wallet,
  BarChart3,
  Building2,
  UserCheck,
  Gift,
  Sparkles,
  Mic,
  MicOff,
  Bell,
  Settings,
  CreditCard,
  Search,
  Plus,
  Edit3,
  Trash2,
  CheckCircle2,
  AlertTriangle,
  Clock,
  Printer,
  Download,
  ArrowRightLeft,
  ChevronRight,
  ChevronDown,
  Menu,
  X,
  IndianRupee,
  Shield,
  Volume2,
  Send,
  RefreshCw,
  LogOut,
  Eye,
  Lock,
  Globe,
  Check,
  Receipt,
  TrendingUp,
  TrendingDown,
  Calendar,
  Tag,
  History,
  Mail
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  Legend
} from 'recharts';

// --- SUPABASE AUTH REST CLIENT (Real Email OTP Auth — Zero External Package Needed) ---
const SUPABASE_URL = 'https://hydzdqlcvhwwkzuefqfg.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_6PbjSHUB_BPuuL4pzYLI9A_KasR7Nga';

const supabaseAuthFetch = async (endpoint, body, accessToken) => {
  const headers = {
    'Content-Type': 'application/json',
    apikey: SUPABASE_ANON_KEY
  };
  if (accessToken) headers.Authorization = `Bearer ${accessToken}`;
  const res = await fetch(`${SUPABASE_URL}${endpoint}`, {
    method: 'POST',
    headers,
    body: body ? JSON.stringify(body) : undefined
  });
  let data = null;
  try {
    data = await res.json();
  } catch {
    data = null;
  }
  if (!res.ok) {
    return {
      data: null,
      error: { message: data?.msg || data?.error_description || data?.message || 'Request failed. Please try again.' }
    };
  }
  return { data, error: null };
};

const supabase = {
  auth: {
    signUp: ({ email, password, options }) =>
      supabaseAuthFetch('/auth/v1/signup', { email, password, data: options?.data || {} }),
    verifyOtp: ({ email, token, type }) =>
      supabaseAuthFetch('/auth/v1/verify', { email, token, type }),
    resend: ({ type, email }) =>
      supabaseAuthFetch('/auth/v1/resend', { type, email }),
    signInWithPassword: ({ email, password }) =>
      supabaseAuthFetch('/auth/v1/token?grant_type=password', { email, password }),
    signOut: () => supabaseAuthFetch('/auth/v1/logout', null)
  }
};

// --- SUPABASE POSTGRES REST CLIENT (Cloud Sync for Live Multi-Device Data) ---
const supabaseDb = async (method, table, body = null, query = '', token = null) => {
  if (!token) return { data: null, error: null };
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/${table}${query}`, {
      method,
      headers: {
        'Content-Type': 'application/json',
        apikey: SUPABASE_ANON_KEY,
        Authorization: `Bearer ${token}`,
        Prefer: 'return=representation'
      },
      body: body ? JSON.stringify(body) : undefined
    });
    if (!res.ok) return { data: null, error: await res.text() };
    const text = await res.text();
    return { data: text ? JSON.parse(text) : null, error: null };
  } catch (err) {
    return { data: null, error: err?.message || 'Cloud sync failed' };
  }
};

// --- RAZORPAY TEST / LIVE KEY (Replace with your key from dashboard.razorpay.com) ---
const RAZORPAY_KEY_ID = 'rzp_test_SmartBillDemoKey';

// --- TRANSLATIONS (English, Tamil, Hindi, Telugu) ---
const TRANSLATIONS = {
  en: {
    brand: 'SmartBill',
    tagline: 'One Billing Platform. Every Type of Business.',
    dashboard: 'Dashboard',
    billing: 'Invoices & Billing',
    products: 'Products & Categories',
    customers: 'Customers & Payments',
    inventory: 'Inventory & Stock',
    suppliers: 'Suppliers & Purchases',
    expenses: 'Expenses',
    reports: 'Reports & Analytics',
    branches: 'Branches & Staff',
    rewards: 'Smart Rewards',
    aiAssistant: 'Smart AI Assistant',
    subscription: 'Subscription & Plans',
    settings: 'Business Settings',
    todaySales: "Today's Sales",
    totalSales: 'Total Sales',
    invoicesIssued: 'Invoices Issued',
    totalPurchases: 'Total Purchases',
    totalExpenses: 'Total Expenses',
    pendingPayments: 'Pending Payments',
    availableStock: 'Available Stock Units',
    lowStock: 'Low-Stock Items',
    newInvoice: 'New Invoice',
    addProduct: 'Add Product',
    recordExpense: 'Record Expense',
    readOnlyBanner: 'Read-Only Mode Active: Your free trial grace period has ended. Subscribe to resume creating or editing records.',
    trialBadge: '7-Day Free Trial — 5 days left'
  },
  ta: {
    brand: 'ஸ்மார்ட்பில்',
    tagline: 'ஒரே பில்லிங் தளம். அனைத்து வகை வணிகங்களுக்கும்.',
    dashboard: 'முகப்புப் பலகை',
    billing: 'விலைப்பட்டியல் & பில்லிங்',
    products: 'பொருட்கள் & வகைகள்',
    customers: 'வாடிக்கையாளர்கள் & பணம்',
    inventory: 'சரக்கு & இருப்பு',
    suppliers: 'சப்ளையர்கள் & கொள்முதல்',
    expenses: 'செலவுகள்',
    reports: 'அறிக்கைகள்',
    branches: 'கிளைகள் & பணியாளர்கள்',
    rewards: 'ஸ்மார்ட் வெகுமதிகள்',
    aiAssistant: 'ஸ்மார்ட் AI உதவியாளர்',
    subscription: 'சந்தா திட்டங்கள்',
    settings: 'வணிக அமைப்புகள்',
    todaySales: 'இன்றைய விற்பனை',
    totalSales: 'மொத்த விற்பனை',
    invoicesIssued: 'வழங்கப்பட்ட பில்கள்',
    totalPurchases: 'மொத்த கொள்முதல்',
    totalExpenses: 'மொத்த செலவுகள்',
    pendingPayments: 'நிலுவைத் தொகை',
    availableStock: 'உள்ள இருப்பு',
    lowStock: 'குறைந்த இருப்பு',
    newInvoice: 'புதிய பில்',
    addProduct: 'பொருள் சேர்',
    recordExpense: 'செலவு பதிவு',
    readOnlyBanner: 'படிக்க மட்டும் பயன்முறை: இலவச சோதனை காலம் முடிந்தது.',
    trialBadge: '7-நாள் இலவச சோதனை — 5 நாட்கள் மீதம்'
  },
  hi: {
    brand: 'स्मार्टबिल',
    tagline: 'एक बिलिंग प्लेटफॉर्म। हर प्रकार का व्यवसाय।',
    dashboard: 'डैशबोर्ड',
    billing: 'इनवॉइस और बिलिंग',
    products: 'उत्पाद और श्रेणियां',
    customers: 'ग्राहक और भुगतान',
    inventory: 'इन्वेंटरी और स्टॉक',
    suppliers: 'आपूर्तिकर्ता और खरीद',
    expenses: 'खर्च',
    reports: 'रिपोर्ट और विश्लेषण',
    branches: 'शाखाएं और स्टाफ',
    rewards: 'स्मार्ट रिवार्ड्स',
    aiAssistant: 'स्मार्ट AI सहायक',
    subscription: 'सदस्यता योजनाएं',
    settings: 'व्यवसाय सेटिंग्स',
    todaySales: 'आज की बिक्री',
    totalSales: 'कुल बिक्री',
    invoicesIssued: 'जारी इनवॉइस',
    totalPurchases: 'कुल खरीद',
    totalExpenses: 'कुल खर्च',
    pendingPayments: 'बकाया भुगतान',
    availableStock: 'उपलब्ध स्टॉक',
    lowStock: 'कम स्टॉक उत्पाद',
    newInvoice: 'नया बिल',
    addProduct: 'उत्पाद जोड़ें',
    recordExpense: 'खर्च दर्ज करें',
    readOnlyBanner: 'रीड-ओनली मोड: आपका निःशुल्क परीक्षण समाप्त हो गया है।',
    trialBadge: '7-दिन का निःशुल्क परीक्षण — 5 दिन शेष'
  },
  te: {
    brand: 'స్మార్ట్‌బిల్',
    tagline: 'ఒక బిల్లింగ్ ప్లాట్‌ఫారమ్. ప్రతి వ్యాపారానికి.',
    dashboard: 'డ్యాష్‌బోర్డ్',
    billing: 'ఇన్‌వాయిస్ & బిల్లింగ్',
    products: 'ఉత్పత్తులు & వర్గాలు',
    customers: 'కస్టమర్లు & చెల్లింపులు',
    inventory: 'ఇన్వెంటరీ & స్టాక్',
    suppliers: 'సప్లయర్లు & కొనుగోళ్లు',
    expenses: 'ఖర్చులు',
    reports: 'నివేదికలు',
    branches: 'శాఖలు & సిబ్బంది',
    rewards: 'స్మార్ట్ రివార్డ్స్',
    aiAssistant: 'స్మార్ట్ AI అసిస్టెంట్',
    subscription: 'సబ్‌స్క్రిప్షన్ ప్లాన్‌లు',
    settings: 'వ్యాపార సెట్టింగ్‌లు',
    todaySales: 'నేటి అమ్మకాలు',
    totalSales: 'మొత్తం అమ్మకాలు',
    invoicesIssued: 'జారీ చేసిన బిల్లులు',
    totalPurchases: 'మొత్తం కొనుగోళ్లు',
    totalExpenses: 'మొత్తం ఖర్చులు',
    pendingPayments: 'బకాయి చెల్లింపులు',
    availableStock: 'అందుబాటులో ఉన్న స్టాక్',
    lowStock: 'తక్కువ స్టాక్ వస్తువులు',
    newInvoice: 'కొత్త బిల్',
    addProduct: 'ఉత్పత్తిని జోడించండి',
    recordExpense: 'ఖర్చు నమోదు',
    readOnlyBanner: 'రీడ్-ఓన్లీ మోడ్: మీ ఉచిత ట్రయల్ గడువు ముగిసింది.',
    trialBadge: '7-రోజుల ఉచిత ట్రయల్ — 5 రోజులు మిగిలి ఉన్నాయి'
  }
};

// --- RBAC PERMISSIONS ---
const ROLE_PERMISSIONS = {
  Owner: ['dashboard', 'billing', 'products', 'customers', 'inventory', 'suppliers', 'expenses', 'reports', 'branches', 'rewards', 'aiAssistant', 'subscription', 'settings'],
  Manager: ['dashboard', 'billing', 'products', 'customers', 'inventory', 'suppliers', 'expenses', 'reports', 'rewards', 'aiAssistant'],
  'Billing Staff': ['dashboard', 'billing', 'customers', 'products', 'rewards', 'aiAssistant'],
  'Accountant/CA': ['dashboard', 'billing', 'customers', 'suppliers', 'expenses', 'reports', 'aiAssistant']
};

// --- INITIAL CLEAN SLATE DATA ---
const STORAGE_KEY = 'smartbill_clean_v1';

const DEFAULT_BUSINESS = {
  name: 'My Business',
  type: 'Supermarket',
  owner: 'Demo User',
  gstin: '',
  phone: '',
  email: '',
  address: '',
  city: '',
  state: 'Tamil Nadu',
  pin: '',
  financialYear: '2026-27',
  invoicePrefix: 'SB/2026-27/',
  language: 'en'
};

const DEFAULT_BRANCHES = [
  { id: 'br-1', name: 'Main Branch', address: '', gstin: '', phone: '', manager: 'Owner', staffCount: 1 }
];

const CATEGORIES = ['Groceries', 'Dairy', 'Fresh Produce', 'Snacks & Beverages', 'Household'];

const INITIAL_PRODUCTS = [];
const INITIAL_CUSTOMERS = [];
const INITIAL_SUPPLIERS = [];

const todayStr = '2026-12-17';

const INITIAL_INVOICES = [];
const INITIAL_PURCHASES = [];
const INITIAL_EXPENSES = [];
const INITIAL_REWARDS = [];
const INITIAL_STAFF = [];
const INITIAL_MOVEMENTS = [];
const INITIAL_NOTIFICATIONS = [];
const INITIAL_AUDITS = [];

const SUBSCRIPTION_PLANS = [
  {
    id: 'starter',
    name: 'Starter',
    tagline: 'Best for single retail shops',
    monthly: 499,
    annual: 399,
    features: ['1 Business & 1 Branch', 'Up to 2 Staff Users', 'Unlimited GST Invoices & PDF', 'Basic Inventory & Low-Stock Alerts', 'Customer Ledger & Payments', 'Email Support']
  },
  {
    id: 'growth',
    name: 'Growth',
    tagline: 'Most Popular for Supermarkets',
    monthly: 999,
    annual: 799,
    popular: true,
    features: ['Up to 3 Branches', 'Up to 10 Staff Users (RBAC)', 'Smart AI Assistant & Voice Commands', 'Smart Rewards Loyalty Engine', 'Branch-to-Branch Stock Transfers', 'WhatsApp & SMS Alerts Ready']
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    tagline: 'For growing chains & wholesalers',
    monthly: 1999,
    annual: 1599,
    features: ['Unlimited Businesses & Branches', 'Unlimited Staff & Custom Roles', 'Priority AI & Multilingual Voice', 'Advanced Profit & GST Filing Reports', 'Full Audit Trail & API Access', 'Dedicated Onboarding Manager']
  }
];

const SALES_TREND_DATA = [
  { day: '11 Dec', sales: 18400, expenses: 2100 },
  { day: '12 Dec', sales: 22100, expenses: 3200 },
  { day: '13 Dec', sales: 19800, expenses: 1500 },
  { day: '14 Dec', sales: 26500, expenses: 4200 },
  { day: '15 Dec', sales: 24300, expenses: 1800 },
  { day: '16 Dec', sales: 28900, expenses: 1850 },
  { day: '17 Dec', sales: 31200, expenses: 950 }
];

const PIE_COLORS = ['#059669', '#0ea5e9', '#f59e0b', '#8b5cf6', '#f43f5e'];

const formatINR = (num) => {
  const n = Number(num) || 0;
  return '₹' + n.toLocaleString('en-IN', { maximumFractionDigits: 2 });
};

const loadStoredState = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
};

export default function App() {
  const saved = useMemo(() => loadStoredState(), []);

  // --- ONBOARDING FLOW STATE ---
  const [onboardingStep, setOnboardingStep] = useState(saved?.onboardingStep || 'auth');
  const [authTab, setAuthTab] = useState('login');
  const [currentUser, setCurrentUser] = useState(saved?.currentUser || null);
  const [sessionToken, setSessionToken] = useState(saved?.sessionToken || null);
  const [cloudBusinessId, setCloudBusinessId] = useState(saved?.cloudBusinessId || null);
  const [registeredUsers, setRegisteredUsers] = useState(saved?.registeredUsers || []);
  const [pendingVerifyEmail, setPendingVerifyEmail] = useState('');
  const [emailVerifiedNotice, setEmailVerifiedNotice] = useState(false);

  // OTP state
  const [otpInput, setOtpInput] = useState('');
  const [otpError, setOtpError] = useState('');
  const [authLoading, setAuthLoading] = useState(false);

  // Auth form state
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [regForm, setRegForm] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: ''
  });
  const [authError, setAuthError] = useState('');
  const [unverifiedAttemptEmail, setUnverifiedAttemptEmail] = useState('');

  // Business Setup form state
  const [setupBusiness, setSetupBusiness] = useState({
    name: '',
    type: 'Supermarket',
    branchName: 'Main Branch',
    address: '',
    state: 'Tamil Nadu',
    pin: '',
    phone: '',
    email: '',
    gstin: '',
    financialYear: '2026-27',
    language: 'en'
  });

  // --- GLOBAL APP STATE ---
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [lang, setLang] = useState(saved?.lang || 'en');
  const [role, setRole] = useState(saved?.role || 'Owner');
  const [activeBranchId, setActiveBranchId] = useState(saved?.activeBranchId || 'br-1');
  const [business, setBusiness] = useState(saved?.business || DEFAULT_BUSINESS);
  const [branches, setBranches] = useState(saved?.branches || DEFAULT_BRANCHES);
  const [products, setProducts] = useState(saved?.products || INITIAL_PRODUCTS);
  const [customers, setCustomers] = useState(saved?.customers || INITIAL_CUSTOMERS);
  const [suppliers, setSuppliers] = useState(saved?.suppliers || INITIAL_SUPPLIERS);
  const [invoices, setInvoices] = useState(saved?.invoices || INITIAL_INVOICES);
  const [purchases, setPurchases] = useState(saved?.purchases || INITIAL_PURCHASES);
  const [expenses, setExpenses] = useState(saved?.expenses || INITIAL_EXPENSES);
  const [rewards, setRewards] = useState(saved?.rewards || INITIAL_REWARDS);
  const [staff, setStaff] = useState(saved?.staff || INITIAL_STAFF);
  const [movements, setMovements] = useState(saved?.movements || INITIAL_MOVEMENTS);
  const [notifications, setNotifications] = useState(saved?.notifications || INITIAL_NOTIFICATIONS);
  const [audits, setAudits] = useState(saved?.audits || INITIAL_AUDITS);
  const [invoiceSeq, setInvoiceSeq] = useState(saved?.invoiceSeq || 1);

  // Subscription state
  const [subPlan, setSubPlan] = useState(saved?.subPlan || 'trial');
  const [billingCycle, setBillingCycle] = useState('monthly');
  const [readOnlyMode, setReadOnlyMode] = useState(saved?.readOnlyMode || false);
  const [checkoutPlan, setCheckoutPlan] = useState(null);

  // UI & Modal state
  const [toast, setToast] = useState(null);
  const [dateFilter, setDateFilter] = useState('all');
  const [notifOpen, setNotifOpen] = useState(false);
  const [showProductModal, setShowProductModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [showInvoiceModal, setShowInvoiceModal] = useState(false);
  const [previewInvoice, setPreviewInvoice] = useState(null);
  const [paymentModalInv, setPaymentModalInv] = useState(null);
  const [ledgerCustomer, setLedgerCustomer] = useState(null);
  const [showExpenseModal, setShowExpenseModal] = useState(false);
  const [showAdjustModal, setShowAdjustModal] = useState(null);
  const [showTransferModal, setShowTransferModal] = useState(false);
  const [showPurchaseModal, setShowPurchaseModal] = useState(false);
  const [showCustomerModal, setShowCustomerModal] = useState(false);
  const [showStaffModal, setShowStaffModal] = useState(false);
  const [showBranchModal, setShowBranchModal] = useState(false);
  const [showRewardModal, setShowRewardModal] = useState(false);

  const t = TRANSLATIONS[lang] || TRANSLATIONS.en;
  const allowedTabs = ROLE_PERMISSIONS[role] || ROLE_PERMISSIONS.Owner;
  const activeBranch = branches.find((b) => b.id === activeBranchId) || branches[0];

  const notify = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3200);
  };

  const addNotification = (title, msg, type = 'info') => {
    setNotifications((prev) => [{ id: `n-${Date.now()}`, title, msg, type, time: 'Just now', read: false }, ...prev]);
  };

  const addAudit = (action) => {
    const now = new Date().toISOString().slice(0, 16).replace('T', ' ');
    setAudits((prev) => [{ id: `a-${Date.now()}`, timestamp: now, user: role, action }, ...prev]);
  };

  // Persist all user-entered data to localStorage
  useEffect(() => {
    try {
      const payload = {
        onboardingStep,
        currentUser,
        sessionToken,
        cloudBusinessId,
        registeredUsers,
        lang,
        role,
        activeBranchId,
        business,
        branches,
        products,
        customers,
        suppliers,
        invoices,
        purchases,
        expenses,
        rewards,
        staff,
        movements,
        notifications,
        audits,
        invoiceSeq,
        subPlan,
        readOnlyMode
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota errors
    }
  }, [
    onboardingStep,
    currentUser,
    sessionToken,
    cloudBusinessId,
    registeredUsers,
    lang,
    role,
    activeBranchId,
    business,
    branches,
    products,
    customers,
    suppliers,
    invoices,
    purchases,
    expenses,
    rewards,
    staff,
    movements,
    notifications,
    audits,
    invoiceSeq,
    subPlan,
    readOnlyMode
  ]);

  // --- ONBOARDING HANDLERS (REAL SUPABASE 6-DIGIT EMAIL OTP) ---
  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setAuthError('');
    setUnverifiedAttemptEmail('');
    const email = loginEmail.trim().toLowerCase();
    if (!email || !loginPassword) {
      setAuthError('Please enter both your email address and password.');
      return;
    }

    setAuthLoading(true);
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password: loginPassword
      });

      if (error) {
        if (error.message?.toLowerCase().includes('email not confirmed')) {
          setUnverifiedAttemptEmail(email);
          setAuthError('Email not verified. Please enter the 6-digit OTP sent to your email before logging in.');
        } else {
          setAuthError(error.message || 'Invalid email or password.');
        }
        return;
      }

      const user = data?.user;
      if (!user || !user.email_confirmed_at) {
        setUnverifiedAttemptEmail(email);
        setAuthError('Email not verified. Please verify your email with the 6-digit OTP first.');
        return;
      }

      const fullName = user.user_metadata?.name || email.split('@')[0];
      const phone = user.user_metadata?.phone || '';
      const existingLocal = registeredUsers.find((u) => u.email.toLowerCase() === email);
      const token = data?.access_token || null;
      if (token) {
        setSessionToken(token);
        const bizRes = await supabaseDb('GET', 'businesses', null, `?owner_id=eq.${user.id}&limit=1`, token);
        const cloudBiz = bizRes?.data?.[0];
        if (cloudBiz) {
          setCloudBusinessId(cloudBiz.id);
          setBusiness((prev) => ({
            ...prev,
            name: cloudBiz.name,
            type: cloudBiz.type,
            owner: cloudBiz.owner_name || fullName,
            gstin: cloudBiz.gstin || '',
            phone: cloudBiz.phone || phone,
            email: cloudBiz.email || user.email,
            address: cloudBiz.address || '',
            state: cloudBiz.state || 'Tamil Nadu',
            pin: cloudBiz.pin || '',
            financialYear: cloudBiz.financial_year || '2026-27',
            invoicePrefix: cloudBiz.invoice_prefix || 'SB/2026-27/'
          }));
          const prodRes = await supabaseDb('GET', 'products', null, `?business_id=eq.${cloudBiz.id}`, token);
          if (Array.isArray(prodRes?.data)) {
            setProducts(prodRes.data.map((p) => ({
              id: p.id,
              name: p.name,
              sku: p.sku || '',
              barcode: p.barcode || '',
              category: p.category || 'Groceries',
              sellingPrice: Number(p.selling_price) || 0,
              purchasePrice: Number(p.purchase_price) || 0,
              gstRate: Number(p.gst_rate) || 0,
              hsn: p.hsn || '',
              unit: p.unit || 'pack',
              stock: p.stock || { [activeBranchId]: 0 },
              minStock: Number(p.min_stock) || 5
            })));
          }
          const [custRes, invRes, expRes, supRes] = await Promise.all([
            supabaseDb('GET', 'customers', null, `?business_id=eq.${cloudBiz.id}`, token),
            supabaseDb('GET', 'invoices', null, `?business_id=eq.${cloudBiz.id}`, token),
            supabaseDb('GET', 'expenses', null, `?business_id=eq.${cloudBiz.id}`, token),
            supabaseDb('GET', 'suppliers', null, `?business_id=eq.${cloudBiz.id}`, token)
          ]);
          if (Array.isArray(custRes?.data)) {
            setCustomers(custRes.data.map((c) => ({
              id: c.id,
              name: c.name,
              phone: c.phone || '',
              email: c.email || '',
              address: c.address || '',
              gstin: c.gstin || '',
              totalPurchases: Number(c.total_purchases) || 0,
              totalPaid: Number(c.total_paid) || 0,
              rewardsEarned: Number(c.rewards_earned) || 0
            })));
          }
          if (Array.isArray(invRes?.data)) {
            setInvoices(invRes.data.map((i) => ({
              id: i.id,
              invoiceNo: i.invoice_no,
              date: i.date,
              branchId: i.branch_id || activeBranchId,
              customerId: i.customer_id || '',
              customerName: i.customer_name || 'Walk-in Customer',
              isIgst: !!i.is_igst,
              items: i.items || [],
              discount: Number(i.discount) || 0,
              rewardApplied: !!i.reward_applied,
              taxableAmount: Number(i.taxable_amount) || 0,
              cgst: Number(i.cgst) || 0,
              sgst: Number(i.sgst) || 0,
              igst: Number(i.igst) || 0,
              total: Number(i.total) || 0,
              amountPaid: Number(i.amount_paid) || 0,
              status: i.status || 'Issued',
              paymentStatus: i.payment_status || 'Unpaid',
              payments: i.payments || []
            })));
          }
          if (Array.isArray(expRes?.data)) {
            setExpenses(expRes.data.map((e) => ({
              id: e.id,
              date: e.date,
              category: e.category || 'Other',
              amount: Number(e.amount) || 0,
              description: e.description || '',
              ref: e.ref || ''
            })));
          }
          if (Array.isArray(supRes?.data)) {
            setSuppliers(supRes.data.map((s) => ({
              id: s.id,
              name: s.name,
              phone: s.phone || '',
              email: s.email || '',
              gstin: s.gstin || '',
              totalPurchased: Number(s.total_purchased) || 0,
              payable: Number(s.payable) || 0
            })));
          }
        }
      }

      setCurrentUser({ id: user.id, name: fullName, email: user.email, phone, verified: true });
      setOnboardingStep(existingLocal?.businessSetupComplete || cloudBusinessId ? 'app' : 'business');
      notify(`Welcome back, ${fullName}!`);
    } catch (err) {
      setAuthError(err?.message || 'Unable to log in right now. Please try again.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    setAuthError('');
    setUnverifiedAttemptEmail('');
    const email = regForm.email.trim().toLowerCase();
    if (!regForm.name.trim() || !email || !regForm.phone.trim() || !regForm.password) {
      setAuthError('Please fill in all required fields.');
      return;
    }
    if (regForm.password !== regForm.confirmPassword) {
      setAuthError('Passwords do not match.');
      return;
    }

    setAuthLoading(true);
    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password: regForm.password,
        options: {
          data: {
            name: regForm.name.trim(),
            phone: regForm.phone.trim()
          }
        }
      });

      if (error) {
        setAuthError(error.message || 'Could not create account. Please try again.');
        return;
      }

      if (data?.user && data.user.identities && data.user.identities.length === 0) {
        setAuthError('An account with this email already exists. Please log in.');
        return;
      }

      setPendingVerifyEmail(email);
      setOtpInput('');
      setOtpError('');
      setEmailVerifiedNotice(false);
      setOnboardingStep('verify-email');
      notify(`Real 6-digit OTP sent to ${email}. Check your inbox & spam folder!`);
    } catch (err) {
      setAuthError(err?.message || 'Registration failed. Please try again.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleVerifyOtpSubmit = async (e) => {
    e.preventDefault();
    setOtpError('');
    const targetEmail = pendingVerifyEmail.toLowerCase();
    const entered = otpInput.trim();
    if (entered.length < 6 || entered.length > 8) {
      setOtpError('Please enter the complete 6 to 8-digit OTP from your email.');
      return;
    }

    setAuthLoading(true);
    try {
      const { data, error } = await supabase.auth.verifyOtp({
        email: targetEmail,
        token: entered,
        type: 'signup'
      });

      if (error) {
        setOtpError(error.message || 'Invalid or expired OTP. Please click "Resend New OTP" and enter the latest code.');
        return;
      }

      const user = data?.user;
      const fullName = user?.user_metadata?.name || regForm.name.trim() || targetEmail.split('@')[0];
      const phone = user?.user_metadata?.phone || regForm.phone.trim() || '';
      if (data?.access_token) setSessionToken(data.access_token);

      setRegisteredUsers((prev) => {
        const exists = prev.some((u) => u.email.toLowerCase() === targetEmail);
        if (exists) {
          return prev.map((u) => (u.email.toLowerCase() === targetEmail ? { ...u, verified: true } : u));
        }
        return [...prev, { name: fullName, email: targetEmail, phone, verified: true, businessSetupComplete: false }];
      });

      setCurrentUser({ id: user?.id || null, name: fullName, email: targetEmail, phone, verified: true });
      setSetupBusiness((prev) => ({
        ...prev,
        owner: fullName,
        email: targetEmail,
        phone
      }));
      setEmailVerifiedNotice(true);
      setUnverifiedAttemptEmail('');
      setAuthError('');
      setOtpInput('');
      setOtpError('');
      setOnboardingStep('business');
      notify('OTP verified! Your email is now authorized.');
    } catch (err) {
      setOtpError(err?.message || 'Verification failed. Please try again.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleResendOtp = async () => {
    setOtpError('');
    if (!pendingVerifyEmail) return;
    setAuthLoading(true);
    try {
      const { error } = await supabase.auth.resend({
        type: 'signup',
        email: pendingVerifyEmail.toLowerCase()
      });
      if (error) {
        setOtpError(error.message || 'Could not resend OTP. Please try again in a moment.');
      } else {
        notify(`A fresh OTP has been sent to ${pendingVerifyEmail}`);
      }
    } catch (err) {
      setOtpError(err?.message || 'Failed to resend OTP.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleDemoQuickLogin = () => {
    setCurrentUser({ id: 'demo-user', name: 'Demo Owner', email: 'demo@smartbill.in', phone: '+91 98401 00000', verified: true });
    setOnboardingStep('app');
    notify('Entered Demo Clean Slate Workspace!');
  };

  const handleBusinessSetupSubmit = async (e) => {
    e.preventDefault();
    setBusiness((prev) => ({
      ...prev,
      ...setupBusiness,
      owner: currentUser?.name || prev.owner
    }));
    if (setupBusiness.branchName?.trim()) {
      setBranches((prev) =>
        prev.map((b, i) => (i === 0 ? { ...b, name: setupBusiness.branchName.trim(), address: setupBusiness.address, gstin: setupBusiness.gstin, phone: setupBusiness.phone, manager: currentUser?.name || 'Owner' } : b))
      );
    }
    if (sessionToken && currentUser?.id) {
      const { data: createdBiz } = await supabaseDb(
        'POST',
        'businesses',
        {
          owner_id: currentUser.id,
          name: setupBusiness.name,
          type: setupBusiness.type,
          owner_name: currentUser.name || '',
          gstin: setupBusiness.gstin || '',
          phone: setupBusiness.phone || '',
          email: setupBusiness.email || currentUser.email || '',
          address: setupBusiness.address || '',
          state: setupBusiness.state || 'Tamil Nadu',
          pin: setupBusiness.pin || '',
          financial_year: setupBusiness.financialYear || '2026-27',
          language: setupBusiness.language || 'en'
        },
        '',
        sessionToken
      );
      if (createdBiz?.[0]?.id) {
        setCloudBusinessId(createdBiz[0].id);
        notify('Business saved to Supabase Cloud!');
      }
    }
    if (currentUser?.email) {
      setRegisteredUsers((prev) =>
        prev.map((u) => (u.email.toLowerCase() === currentUser.email.toLowerCase() ? { ...u, businessSetupComplete: true } : u))
      );
    }
    setLang(setupBusiness.language || 'en');
    setOnboardingStep('subscription');
  };

  const handleResetAllData = () => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
    setBusiness(DEFAULT_BUSINESS);
    setBranches(DEFAULT_BRANCHES);
    setActiveBranchId('br-1');
    setProducts([]);
    setCustomers([]);
    setSuppliers([]);
    setInvoices([]);
    setPurchases([]);
    setExpenses([]);
    setRewards([]);
    setStaff([]);
    setMovements([]);
    setNotifications([]);
    setAudits([]);
    setInvoiceSeq(1);
    setSubPlan('trial');
    setReadOnlyMode(false);
    setActiveTab('dashboard');
    notify('All stored data has been wiped back to a clean slate.');
  };

  const handleActivatePlan = (planId, planLabel) => {
    setSubPlan(planId);
    setReadOnlyMode(false);
    addAudit(`Activated ${planLabel}`);
    setOnboardingStep('app');
    notify(`${planLabel} activated! Welcome to SmartBill.`);
  };

  const handlePaymentSuccess = ({ plan, cycle, method, totalPaid, paymentId }) => {
    setSubPlan(plan.id);
    setReadOnlyMode(false);
    setCheckoutPlan(null);
    addAudit(`Subscription payment successful: ${plan.name} (${cycle}) • ${formatINR(totalPaid)} via ${method} • Ref: ${paymentId}`);
    if (onboardingStep === 'subscription') {
      setOnboardingStep('app');
    }
    notify(`Payment successful (${paymentId})! ${plan.name} Plan is now active.`);
  };

  const handleLogout = async () => {
    try {
      await supabase.auth.signOut();
    } catch {
      // Ignore sign out error if demo user
    }
    setOnboardingStep('auth');
    setCurrentUser(null);
    setSessionToken(null);
    setCloudBusinessId(null);
    setEmailVerifiedNotice(false);
    notify('Logged out safely.');
  };

  // --- COMPUTED METRICS (LIVE FROM STATE) ---
  const issuedInvoices = useMemo(() => invoices.filter((i) => i.status === 'Issued'), [invoices]);
  const todaySales = useMemo(
    () => issuedInvoices.filter((i) => i.date === todayStr).reduce((acc, i) => acc + i.total, 0),
    [issuedInvoices]
  );
  const totalSales = useMemo(() => issuedInvoices.reduce((acc, i) => acc + i.total, 0), [issuedInvoices]);
  const totalPurchases = useMemo(() => purchases.reduce((acc, p) => acc + p.total, 0), [purchases]);
  const totalExpenses = useMemo(() => expenses.reduce((acc, e) => acc + e.amount, 0), [expenses]);
  const pendingCustomerPayments = useMemo(
    () => issuedInvoices.reduce((acc, i) => acc + Math.max(0, i.total - i.amountPaid), 0),
    [issuedInvoices]
  );
  const availableStockUnits = useMemo(
    () => products.reduce((acc, p) => acc + (p.stock[activeBranchId] || 0), 0),
    [products, activeBranchId]
  );
  const lowStockProducts = useMemo(
    () => products.filter((p) => (p.stock[activeBranchId] || 0) <= p.minStock),
    [products, activeBranchId]
  );
  const unreadNotifs = notifications.filter((n) => !n.read).length;

  const categoryChartData = useMemo(() => {
    const map = {};
    CATEGORIES.forEach((c) => { map[c] = 0; });
    products.forEach((p) => {
      map[p.category] = (map[p.category] || 0) + (p.stock[activeBranchId] || 0) * p.sellingPrice;
    });
    return Object.entries(map).map(([name, value]) => ({ name, value }));
  }, [products, activeBranchId]);

  const guardReadOnly = () => {
    if (readOnlyMode) {
      notify('Account is in Read-Only Mode. Upgrade your subscription to make changes.', 'error');
      return true;
    }
    return false;
  };

  // --- CSV EXPORT HELPER ---
  const exportCSV = (filename, headers, rows) => {
    const csvContent = [headers.join(','), ...rows.map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    notify(`Exported ${filename}`);
  };

  // --- NAV ITEMS ---
  const navItems = [
    { id: 'dashboard', label: t.dashboard, icon: LayoutDashboard },
    { id: 'billing', label: t.billing, icon: FileText },
    { id: 'products', label: t.products, icon: Package },
    { id: 'customers', label: t.customers, icon: Users },
    { id: 'inventory', label: t.inventory, icon: Boxes },
    { id: 'suppliers', label: t.suppliers, icon: Truck },
    { id: 'expenses', label: t.expenses, icon: Wallet },
    { id: 'reports', label: t.reports, icon: BarChart3 },
    { id: 'branches', label: t.branches, icon: Building2 },
    { id: 'rewards', label: t.rewards, icon: Gift },
    { id: 'aiAssistant', label: t.aiAssistant, icon: Sparkles },
    { id: 'subscription', label: t.subscription, icon: CreditCard },
    { id: 'settings', label: t.settings, icon: Settings }
  ].filter((item) => allowedTabs.includes(item.id));

  // ===================================================================
  // ONBOARDING STEP 1: LOGIN & REGISTER (REAL SUPABASE AUTH)
  // ===================================================================
  if (onboardingStep === 'auth') {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 sm:p-6">
        <div className="w-full max-w-4xl bg-white rounded-3xl shadow-xl border border-slate-200 overflow-hidden grid grid-cols-1 md:grid-cols-2">
          <div className="bg-slate-900 text-white p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2.5 mb-8">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400 to-teal-600 flex items-center justify-center shadow-lg">
                  <Receipt className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h1 className="font-bold text-lg leading-tight">{t.brand}</h1>
                  <p className="text-[11px] text-emerald-400 font-medium">GST Billing & Inventory</p>
                </div>
              </div>
              <h2 className="text-2xl font-extrabold leading-snug mb-3">{t.tagline}</h2>
              <p className="text-xs text-slate-300 leading-relaxed">
                Manage GST invoices, real-time stock across branches, customer ledgers, supplier purchases, and AI insights—protected by real email OTP verification.
              </p>
            </div>
            <div className="mt-8 pt-6 border-t border-slate-800 space-y-2 text-xs text-slate-300">
              <p className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> Real 6–8 digit Email OTP Verification</p>
              <p className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> Multi-branch GST Billing & Inventory</p>
              <p className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> 7-Day Free Trial (No Card Required)</p>
            </div>
          </div>

          <div className="p-6 sm:p-8 flex flex-col justify-center">
            <div className="flex bg-slate-100 p-1 rounded-xl mb-6">
              <button
                type="button"
                onClick={() => { setAuthTab('login'); setAuthError(''); setUnverifiedAttemptEmail(''); }}
                className={`flex-1 py-2 rounded-lg text-xs font-bold transition ${authTab === 'login' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-800'}`}
              >
                Login
              </button>
              <button
                type="button"
                onClick={() => { setAuthTab('register'); setAuthError(''); setUnverifiedAttemptEmail(''); }}
                className={`flex-1 py-2 rounded-lg text-xs font-bold transition ${authTab === 'register' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-800'}`}
              >
                Create Account
              </button>
            </div>

            {authError && (
              <div className="mb-4 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-medium space-y-2">
                <div className="flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{authError}</span>
                </div>
                {unverifiedAttemptEmail && (
                  <button
                    type="button"
                    onClick={() => {
                      setPendingVerifyEmail(unverifiedAttemptEmail);
                      setOtpInput('');
                      setOtpError('');
                      setOnboardingStep('verify-email');
                    }}
                    className="text-emerald-700 font-bold underline hover:text-emerald-800"
                  >
                    Enter OTP for {unverifiedAttemptEmail} →
                  </button>
                )}
              </div>
            )}

            {authTab === 'login' ? (
              <form onSubmit={handleLoginSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Email ID</label>
                  <input
                    type="email"
                    required
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    placeholder="owner@shop.in"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Password</label>
                  <input
                    type="password"
                    required
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="Enter password"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
                <button
                  type="submit"
                  disabled={authLoading}
                  className="w-full bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white font-bold py-3 rounded-xl text-sm shadow-sm transition"
                >
                  {authLoading ? 'Logging in...' : 'Login to SmartBill'}
                </button>
                <div className="relative py-2">
                  <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-200" /></div>
                  <div className="relative flex justify-center text-[11px]"><span className="bg-white px-2 text-slate-400">or</span></div>
                </div>
                <button
                  type="button"
                  onClick={handleDemoQuickLogin}
                  className="w-full bg-slate-900 hover:bg-slate-800 text-white font-semibold py-2.5 rounded-xl text-xs transition"
                >
                  Demo Login (Clean Slate Workspace)
                </button>
              </form>
            ) : (
              <form onSubmit={handleRegisterSubmit} className="space-y-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Full Name</label>
                  <input
                    type="text"
                    required
                    value={regForm.name}
                    onChange={(e) => setRegForm({ ...regForm, name: e.target.value })}
                    placeholder="e.g., Rajesh Kumar"
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Email ID</label>
                    <input
                      type="email"
                      required
                      value={regForm.email}
                      onChange={(e) => setRegForm({ ...regForm, email: e.target.value })}
                      placeholder="owner@shop.in"
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Mobile Number</label>
                    <input
                      type="tel"
                      required
                      value={regForm.phone}
                      onChange={(e) => setRegForm({ ...regForm, phone: e.target.value })}
                      placeholder="+91 98401 23456"
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Password</label>
                    <input
                      type="password"
                      required
                      value={regForm.password}
                      onChange={(e) => setRegForm({ ...regForm, password: e.target.value })}
                      placeholder="Create password"
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Confirm Password</label>
                    <input
                      type="password"
                      required
                      value={regForm.confirmPassword}
                      onChange={(e) => setRegForm({ ...regForm, confirmPassword: e.target.value })}
                      placeholder="Confirm password"
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  disabled={authLoading}
                  className="w-full bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white font-bold py-3 rounded-xl text-sm shadow-sm transition mt-2"
                >
                  {authLoading ? 'Sending OTP...' : 'Create Account & Send OTP →'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    );
  }

  // ===================================================================
  // ONBOARDING STEP 1B: MANDATORY OTP EMAIL VERIFICATION (6–8 DIGITS)
  // ===================================================================
  if (onboardingStep === 'verify-email') {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 sm:p-6">
        <div className="w-full max-w-xl bg-white rounded-3xl shadow-xl border border-slate-200 p-8 text-center">
          <div className="w-16 h-16 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto mb-5">
            <Mail className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-extrabold text-slate-900">Enter Verification OTP</h2>
          <p className="text-sm text-slate-600 mt-2">
            We sent a real verification OTP (6–8 digits) to <strong className="text-slate-900">{pendingVerifyEmail}</strong>.
            Check your inbox (and spam folder) and enter it below to unlock SmartBill.
          </p>

          <form onSubmit={handleVerifyOtpSubmit} className="mt-6 space-y-4">
            <input
              type="text"
              inputMode="numeric"
              maxLength={8}
              value={otpInput}
              onChange={(e) => setOtpInput(e.target.value.replace(/\D/g, '').slice(0, 8))}
              placeholder="00000000"
              className="w-full text-center tracking-[0.35em] text-2xl sm:text-3xl font-extrabold px-4 py-4 rounded-2xl border-2 border-slate-200 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-200 text-slate-900"
            />
            {otpError && (
              <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-medium flex items-center justify-center gap-2">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <span>{otpError}</span>
              </div>
            )}
            <button
              type="submit"
              disabled={authLoading}
              className="w-full bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white font-bold py-3.5 rounded-xl text-sm shadow-sm transition flex items-center justify-center gap-2"
            >
              <CheckCircle2 className="w-4 h-4" />
              {authLoading ? 'Verifying...' : 'Verify OTP & Continue'}
            </button>
          </form>

          <div className="mt-6 flex items-center justify-between gap-3 text-xs">
            <button
              type="button"
              onClick={() => { setAuthTab('login'); setOnboardingStep('auth'); }}
              className="text-slate-600 hover:text-slate-900 font-semibold"
            >
              ← Back to Login
            </button>
            <button
              type="button"
              disabled={authLoading}
              onClick={handleResendOtp}
              className="text-emerald-700 hover:text-emerald-800 font-semibold disabled:opacity-60"
            >
              Resend New OTP
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ===================================================================
  // ONBOARDING STEP 2: BUSINESS REGISTRATION & SETUP
  // ===================================================================
  if (onboardingStep === 'business') {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 sm:p-6">
        <div className="w-full max-w-2xl bg-white rounded-3xl shadow-xl border border-slate-200 p-6 sm:p-8">
          <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-6">
            <span className="text-emerald-600">✓ 1. OTP Verified</span>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full">2. Business Setup</span>
            <ChevronRight className="w-3.5 h-3.5" />
            <span>3. Subscription</span>
          </div>

          {emailVerifiedNotice && (
            <div className="mb-5 p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-medium flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>OTP verified for <strong>{currentUser?.email}</strong>! You are authorized to continue.</span>
            </div>
          )}

          <h2 className="text-xl sm:text-2xl font-bold text-slate-900">Register your business</h2>
          <p className="text-xs text-slate-500 mt-1 mb-6">These details will automatically appear on your GST invoices and reports.</p>

          <form onSubmit={handleBusinessSetupSubmit} className="space-y-4 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="font-semibold text-slate-700 block mb-1">Business Name *</label>
                <input
                  type="text"
                  required
                  value={setupBusiness.name}
                  onChange={(e) => setSetupBusiness({ ...setupBusiness, name: e.target.value })}
                  placeholder="Annapurna Fresh Supermarket"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
              <div>
                <label className="font-semibold text-slate-700 block mb-1">Business Type *</label>
                <select
                  value={setupBusiness.type}
                  onChange={(e) => setSetupBusiness({ ...setupBusiness, type: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  <option>Supermarket</option>
                  <option>Grocery & Provision Store</option>
                  <option>Clothing & Textile</option>
                  <option>Electronics & Mobile</option>
                  <option>Pharmacy / Medical</option>
                  <option>Wholesale & Distribution</option>
                  <option>General Retail</option>
                </select>
              </div>
              <div>
                <label className="font-semibold text-slate-700 block mb-1">Default Language</label>
                <select
                  value={setupBusiness.language}
                  onChange={(e) => setSetupBusiness({ ...setupBusiness, language: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  <option value="en">English</option>
                  <option value="ta">தமிழ் (Tamil)</option>
                  <option value="hi">हिन्दी (Hindi)</option>
                  <option value="te">తెలుగు (Telugu)</option>
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="font-semibold text-slate-700 block mb-1">Business Address *</label>
                <input
                  type="text"
                  required
                  value={setupBusiness.address}
                  onChange={(e) => setSetupBusiness({ ...setupBusiness, address: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
              <div>
                <label className="font-semibold text-slate-700 block mb-1">State *</label>
                <input
                  type="text"
                  required
                  value={setupBusiness.state}
                  onChange={(e) => setSetupBusiness({ ...setupBusiness, state: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
              <div>
                <label className="font-semibold text-slate-700 block mb-1">PIN Code *</label>
                <input
                  type="text"
                  required
                  value={setupBusiness.pin}
                  onChange={(e) => setSetupBusiness({ ...setupBusiness, pin: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
              <div>
                <label className="font-semibold text-slate-700 block mb-1">Contact Number *</label>
                <input
                  type="tel"
                  required
                  value={setupBusiness.phone}
                  onChange={(e) => setSetupBusiness({ ...setupBusiness, phone: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
              <div>
                <label className="font-semibold text-slate-700 block mb-1">Business Email</label>
                <input
                  type="email"
                  value={setupBusiness.email}
                  onChange={(e) => setSetupBusiness({ ...setupBusiness, email: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
              <div>
                <label className="font-semibold text-slate-700 block mb-1">GSTIN (Optional)</label>
                <input
                  type="text"
                  value={setupBusiness.gstin}
                  onChange={(e) => setSetupBusiness({ ...setupBusiness, gstin: e.target.value })}
                  placeholder="33AABCA1234F1Z5"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
              <div>
                <label className="font-semibold text-slate-700 block mb-1">Financial Year</label>
                <input
                  type="text"
                  value={setupBusiness.financialYear}
                  onChange={(e) => setSetupBusiness({ ...setupBusiness, financialYear: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
            </div>

            <div className="pt-4 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setOnboardingStep('auth')}
                className="px-4 py-2.5 rounded-xl border border-slate-200 text-slate-600 font-semibold hover:bg-slate-50"
              >
                ← Back
              </button>
              <button
                type="submit"
                className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-6 py-3 rounded-xl text-sm shadow-sm transition"
              >
                Save Business & Choose Plan →
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  // ===================================================================
  // ONBOARDING STEP 3: SUBSCRIPTION & 7-DAY FREE TRIAL
  // ===================================================================
  if (onboardingStep === 'subscription') {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4 sm:p-8">
        <div className="w-full max-w-5xl">
          <div className="flex items-center justify-center gap-2 text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-6">
            <span className="text-emerald-600">✓ 1. OTP Verified</span>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-emerald-600">✓ 2. Business Setup</span>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="bg-emerald-100 text-emerald-800 px-2.5 py-0.5 rounded-full">3. Subscription</span>
          </div>

          <div className="text-center max-w-2xl mx-auto mb-8">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Choose a plan for {business.name}
            </h2>
            <p className="text-sm text-slate-500 mt-2">
              Start immediately with our 7-day free trial (no card required), or pick a monthly plan below.
            </p>
            <button
              onClick={() => handleActivatePlan('trial', '7-Day Free Trial')}
              className="mt-5 inline-flex items-center gap-2 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-bold px-8 py-3.5 rounded-2xl text-sm shadow-lg shadow-emerald-600/25 transition"
            >
              <Sparkles className="w-4 h-4" />
              Start 7-Day Free Trial (No Card Required)
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {SUBSCRIPTION_PLANS.map((plan) => (
              <div
                key={plan.id}
                className={`bg-white rounded-2xl p-6 border flex flex-col justify-between relative ${
                  plan.popular ? 'border-emerald-500 ring-2 ring-emerald-500/20 shadow-lg' : 'border-slate-200 shadow-sm'
                }`}
              >
                {plan.popular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-emerald-600 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                    Most Popular
                  </span>
                )}
                <div>
                  <h3 className="font-bold text-slate-900 text-lg">{plan.name}</h3>
                  <p className="text-xs text-slate-500">{plan.tagline}</p>
                  <div className="my-5 flex items-baseline gap-1">
                    <span className="text-3xl font-extrabold text-slate-900">₹{plan.monthly}</span>
                    <span className="text-xs text-slate-500">/ month</span>
                  </div>
                  <ul className="space-y-2.5 text-xs text-slate-700 mb-6">
                    {plan.features.map((f, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <button
                  onClick={() => setCheckoutPlan({ plan, cycle: billingCycle })}
                  className={`w-full py-2.5 rounded-xl text-xs font-bold transition ${
                    plan.popular
                      ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                      : 'bg-slate-900 hover:bg-slate-800 text-white'
                  }`}
                >
                  Pay & Select {plan.name}
                </button>
              </div>
            ))}
          </div>
        </div>

        {checkoutPlan && (
          <SubscriptionCheckoutModal
            plan={checkoutPlan.plan}
            cycle={checkoutPlan.cycle}
            business={business}
            onClose={() => setCheckoutPlan(null)}
            onSuccess={handlePaymentSuccess}
          />
        )}
      </div>
    );
  }

  // --- RENDER ACTIVE MODULE ---
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans">
      {toast && (
        <div className={`fixed bottom-5 right-5 z-[100] flex items-center gap-2.5 px-4 py-3 rounded-xl shadow-lg border text-sm font-medium transition-all ${
          toast.type === 'error' ? 'bg-rose-600 text-white border-rose-700' : 'bg-slate-900 text-white border-slate-800'
        }`}>
          {toast.type === 'error' ? <AlertTriangle className="w-4 h-4 shrink-0" /> : <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />}
          <span>{toast.msg}</span>
        </div>
      )}

      {readOnlyMode && (
        <div className="bg-amber-500 text-amber-950 px-4 py-2 text-xs sm:text-sm font-semibold flex flex-wrap items-center justify-center gap-3 z-50">
          <div className="flex items-center gap-2">
            <Lock className="w-4 h-4" />
            <span>{t.readOnlyBanner}</span>
          </div>
          <button
            onClick={() => setActiveTab('subscription')}
            className="bg-amber-950 text-white px-3 py-1 rounded-full text-xs hover:bg-amber-900 transition"
          >
            Choose Plan
          </button>
        </div>
      )}

      <div className="flex flex-1 min-h-0">
        {sidebarOpen && (
          <div
            className="fixed inset-0 bg-slate-900/50 z-40 lg:hidden backdrop-blur-sm"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        <aside className={`fixed lg:sticky top-0 left-0 z-50 h-screen w-64 bg-slate-900 text-slate-200 flex flex-col transition-transform duration-200 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}>
          <div className="p-4 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-400 to-teal-600 flex items-center justify-center shadow-lg shadow-emerald-900/40">
                <Receipt className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="font-bold text-white text-base leading-tight tracking-tight">{t.brand}</h1>
                <p className="text-[10px] text-emerald-400 font-medium leading-tight">Supermarket Edition</p>
              </div>
            </div>
            <button onClick={() => setSidebarOpen(false)} className="lg:hidden text-slate-400 hover:text-white p-1">
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="px-3 py-3 border-b border-slate-800 space-y-2">
            <div className="bg-slate-800/80 rounded-lg px-2.5 py-2 border border-slate-700/60">
              <p className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold">Active Business</p>
              <p className="text-xs font-semibold text-white truncate">{business.name}</p>
            </div>
            <div className="relative">
              <label className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold block mb-1 px-1">Active Branch</label>
              <select
                value={activeBranchId}
                onChange={(e) => {
                  setActiveBranchId(e.target.value);
                  notify(`Switched to ${branches.find((b) => b.id === e.target.value)?.name}`);
                }}
                className="w-full bg-slate-800 text-white text-xs font-medium rounded-lg px-2.5 py-2 border border-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                {branches.map((b) => (
                  <option key={b.id} value={b.id}>{b.name}</option>
                ))}
              </select>
            </div>
          </div>

          <nav className="flex-1 overflow-y-auto px-2.5 py-3 space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => { setActiveTab(item.id); setSidebarOpen(false); }}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-emerald-600 text-white shadow-md shadow-emerald-900/30'
                      : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span className="truncate">{item.label}</span>
                  {item.id === 'aiAssistant' && (
                    <span className="ml-auto text-[10px] px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-semibold">AI</span>
                  )}
                </button>
              );
            })}
          </nav>

          <div className="p-3 border-t border-slate-800">
            <button
              onClick={() => setActiveTab('subscription')}
              className="w-full text-left bg-gradient-to-r from-emerald-900/60 to-teal-900/60 border border-emerald-700/40 rounded-xl p-2.5 hover:border-emerald-500/60 transition"
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400">
                  {subPlan === 'trial' ? 'Free Trial' : `${subPlan} Plan`}
                </span>
                <CreditCard className="w-3.5 h-3.5 text-emerald-400" />
              </div>
              <p className="text-xs text-white font-medium truncate">
                {subPlan === 'trial' ? '5 days remaining' : 'Active Subscription'}
              </p>
            </button>
          </div>
        </aside>

        <div className="flex-1 flex flex-col min-w-0">
          <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-slate-200 px-4 sm:px-6 py-3 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <button
                onClick={() => setSidebarOpen(true)}
                className="lg:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100"
              >
                <Menu className="w-5 h-5" />
              </button>
              <div className="min-w-0">
                <h2 className="text-base sm:text-lg font-bold text-slate-900 truncate">
                  {navItems.find((n) => n.id === activeTab)?.label || t.dashboard}
                </h2>
                <p className="text-[11px] text-slate-500 hidden sm:block truncate">
                  {activeBranch.name} • GSTIN: {business.gstin} • FY {business.financialYear}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 sm:gap-3 shrink-0">
              <div className="hidden md:flex items-center gap-1.5 bg-slate-100 rounded-lg px-2 py-1 border border-slate-200">
                <Shield className="w-3.5 h-3.5 text-emerald-600" />
                <select
                  value={role}
                  onChange={(e) => {
                    setRole(e.target.value);
                    notify(`Role switched to ${e.target.value} (RBAC Demo)`);
                  }}
                  className="bg-transparent text-xs font-semibold text-slate-700 focus:outline-none cursor-pointer"
                  title="Switch User Role (RBAC Demo)"
                >
                  <option value="Owner">Owner</option>
                  <option value="Manager">Manager</option>
                  <option value="Billing Staff">Billing Staff</option>
                  <option value="Accountant/CA">Accountant/CA</option>
                </select>
              </div>

              <div className="flex items-center gap-1 bg-slate-100 rounded-lg px-2 py-1 border border-slate-200">
                <Globe className="w-3.5 h-3.5 text-slate-500" />
                <select
                  value={lang}
                  onChange={(e) => setLang(e.target.value)}
                  className="bg-transparent text-xs font-semibold text-slate-700 focus:outline-none cursor-pointer"
                >
                  <option value="en">EN</option>
                  <option value="ta">தமிழ்</option>
                  <option value="hi">हिन्दी</option>
                  <option value="te">తెలుగు</option>
                </select>
              </div>

              <div className="relative">
                <button
                  onClick={() => setNotifOpen(!notifOpen)}
                  className="relative p-2 rounded-lg text-slate-600 hover:bg-slate-100 transition"
                >
                  <Bell className="w-5 h-5" />
                  {unreadNotifs > 0 && (
                    <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-rose-500 ring-2 ring-white" />
                  )}
                </button>
                {notifOpen && (
                  <div className="absolute right-0 mt-2 w-80 bg-white rounded-2xl shadow-xl border border-slate-200 z-50 overflow-hidden">
                    <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between">
                      <span className="font-bold text-sm text-slate-900">Notifications</span>
                      <button
                        onClick={() => setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))}
                        className="text-xs text-emerald-600 font-medium hover:underline"
                      >
                        Mark all read
                      </button>
                    </div>
                    <div className="max-h-80 overflow-y-auto divide-y divide-slate-100">
                      {notifications.map((n) => (
                        <div key={n.id} className={`p-3.5 text-xs ${n.read ? 'bg-white' : 'bg-emerald-50/40'}`}>
                          <div className="flex items-start justify-between gap-2">
                            <p className="font-semibold text-slate-800">{n.title}</p>
                            <span className="text-[10px] text-slate-400 shrink-0">{n.time}</span>
                          </div>
                          <p className="text-slate-600 mt-1">{n.msg}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <button
                onClick={() => { if (!guardReadOnly()) setShowInvoiceModal(true); }}
                className="hidden sm:flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold px-3.5 py-2 rounded-xl shadow-sm transition"
              >
                <Plus className="w-4 h-4" />
                <span>{t.newInvoice}</span>
              </button>

              <button
                onClick={handleLogout}
                title="Logout"
                className="p-2 rounded-lg text-slate-500 hover:text-rose-600 hover:bg-rose-50 transition"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          </header>

          <main className="flex-1 p-4 sm:p-6 max-w-[1600px] w-full mx-auto">
            {activeTab === 'dashboard' && (
              <DashboardModule
                t={t}
                dateFilter={dateFilter}
                setDateFilter={setDateFilter}
                todaySales={todaySales}
                totalSales={totalSales}
                issuedCount={issuedInvoices.length}
                totalPurchases={totalPurchases}
                totalExpenses={totalExpenses}
                pendingPayments={pendingCustomerPayments}
                availableStock={availableStockUnits}
                lowStockProducts={lowStockProducts}
                activeBranchId={activeBranchId}
                invoices={invoices}
                categoryChartData={categoryChartData}
                onNewInvoice={() => { if (!guardReadOnly()) setShowInvoiceModal(true); }}
                onAddProduct={() => { if (!guardReadOnly()) { setEditingProduct(null); setShowProductModal(true); } }}
                onRecordExpense={() => { if (!guardReadOnly()) setShowExpenseModal(true); }}
                onRestock={(prod) => {
                  if (guardReadOnly()) return;
                  setShowAdjustModal(prod);
                }}
                onViewInvoice={(inv) => setPreviewInvoice(inv)}
              />
            )}

            {activeTab === 'products' && (
              <ProductsModule
                products={products}
                activeBranchId={activeBranchId}
                role={role}
                onAdd={() => { if (!guardReadOnly()) { setEditingProduct(null); setShowProductModal(true); } }}
                onEdit={(p) => { if (!guardReadOnly()) { setEditingProduct(p); setShowProductModal(true); } }}
                onDelete={(id) => {
                  if (guardReadOnly()) return;
                  setProducts((prev) => prev.filter((p) => p.id !== id));
                  addAudit('Deleted a product from catalog');
                  notify('Product removed');
                }}
              />
            )}

            {activeTab === 'billing' && (
              <BillingModule
                invoices={invoices}
                onNewInvoice={() => { if (!guardReadOnly()) setShowInvoiceModal(true); }}
                onPreview={(inv) => setPreviewInvoice(inv)}
                onRecordPayment={(inv) => { if (!guardReadOnly()) setPaymentModalInv(inv); }}
                onIssueDraft={(draft) => {
                  if (guardReadOnly()) return;
                  for (const item of draft.items) {
                    const prod = products.find((p) => p.id === item.productId);
                    if (prod && (prod.stock[draft.branchId] || 0) < item.qty) {
                      notify(`Cannot issue: Insufficient stock for ${prod.name}`, 'error');
                      return;
                    }
                  }
                  const officialNo = `${business.invoicePrefix}${String(invoiceSeq).padStart(4, '0')}`;
                  setInvoiceSeq((s) => s + 1);
                  setInvoices((prev) => prev.map((i) => i.id === draft.id ? { ...i, invoiceNo: officialNo, status: 'Issued', paymentStatus: 'Unpaid' } : i));
                  setProducts((prev) => prev.map((p) => {
                    const line = draft.items.find((li) => li.productId === p.id);
                    if (!line) return p;
                    return { ...p, stock: { ...p.stock, [draft.branchId]: (p.stock[draft.branchId] || 0) - line.qty } };
                  }));
                  const now = new Date().toISOString().slice(0, 16).replace('T', ' ');
                  const newMoves = draft.items.map((li, idx) => ({
                    id: `m-${Date.now()}-${idx}`, timestamp: now, product: li.name, branch: activeBranch.name,
                    type: 'Sale', qtyChange: -li.qty, ref: officialNo, user: role, reason: 'Draft Converted & Issued'
                  }));
                  setMovements((prev) => [...newMoves, ...prev]);
                  addAudit(`Issued draft invoice as ${officialNo} for ${formatINR(draft.total)}`);
                  notify(`Issued Official Invoice ${officialNo} & deducted stock`);
                }}
              />
            )}

            {activeTab === 'customers' && (
              <CustomersModule
                customers={customers}
                invoices={invoices}
                onAddCustomer={() => { if (!guardReadOnly()) setShowCustomerModal(true); }}
                onOpenLedger={(c) => setLedgerCustomer(c)}
                onRecordPayment={(inv) => { if (!guardReadOnly()) setPaymentModalInv(inv); }}
              />
            )}

            {activeTab === 'inventory' && (
              <InventoryModule
                products={products}
                activeBranchId={activeBranchId}
                branches={branches}
                movements={movements}
                onAdjust={(p) => { if (!guardReadOnly()) setShowAdjustModal(p); }}
                onTransfer={() => { if (!guardReadOnly()) setShowTransferModal(true); }}
              />
            )}

            {activeTab === 'suppliers' && (
              <SuppliersModule
                suppliers={suppliers}
                purchases={purchases}
                onNewPurchase={() => { if (!guardReadOnly()) setShowPurchaseModal(true); }}
                onPaySupplier={(supId, amount) => {
                  if (guardReadOnly()) return;
                  setSuppliers((prev) => prev.map((s) => s.id === supId ? { ...s, payable: Math.max(0, s.payable - amount) } : s));
                  addAudit(`Recorded supplier payment of ${formatINR(amount)}`);
                  notify(`Recorded payment of ${formatINR(amount)} to supplier`);
                }}
              />
            )}

            {activeTab === 'expenses' && (
              <ExpensesModule
                expenses={expenses}
                onAddExpense={() => { if (!guardReadOnly()) setShowExpenseModal(true); }}
                onDeleteExpense={async (id) => {
                  if (guardReadOnly()) return;
                  setExpenses((prev) => prev.filter((e) => e.id !== id));
                  if (sessionToken && cloudBusinessId) {
                    await supabaseDb('DELETE', 'expenses', null, `?id=eq.${id}`, sessionToken);
                  }
                  notify('Expense entry deleted');
                }}
              />
            )}

            {activeTab === 'reports' && (
              <ReportsModule
                invoices={issuedInvoices}
                products={products}
                customers={customers}
                purchases={purchases}
                expenses={expenses}
                activeBranchId={activeBranchId}
                onExportCSV={exportCSV}
              />
            )}

            {activeTab === 'branches' && (
              <BranchesStaffModule
                branches={branches}
                staff={staff}
                onAddBranch={() => { if (!guardReadOnly()) setShowBranchModal(true); }}
                onInviteStaff={() => { if (!guardReadOnly()) setShowStaffModal(true); }}
              />
            )}

            {activeTab === 'rewards' && (
              <RewardsModule
                rewards={rewards}
                customers={customers}
                onToggle={(id) => {
                  if (guardReadOnly()) return;
                  setRewards((prev) => prev.map((r) => r.id === id ? { ...r, active: !r.active } : r));
                  notify('Reward rule status updated');
                }}
                onCreate={() => { if (!guardReadOnly()) setShowRewardModal(true); }}
              />
            )}

            {activeTab === 'aiAssistant' && (
              <AIAssistantModule
                todaySales={todaySales}
                totalSales={totalSales}
                totalPurchases={totalPurchases}
                totalExpenses={totalExpenses}
                lowStockProducts={lowStockProducts}
                pendingCustomerPayments={pendingCustomerPayments}
                issuedInvoices={issuedInvoices}
                customers={customers}
                activeBranchId={activeBranchId}
                onPrepareInvoice={() => {
                  if (!guardReadOnly()) setShowInvoiceModal(true);
                }}
              />
            )}

            {activeTab === 'subscription' && (
              <SubscriptionModule
                subPlan={subPlan}
                setSubPlan={setSubPlan}
                billingCycle={billingCycle}
                setBillingCycle={setBillingCycle}
                readOnlyMode={readOnlyMode}
                setReadOnlyMode={setReadOnlyMode}
                onActivate={(plan) => setCheckoutPlan({ plan, cycle: billingCycle })}
              />
            )}

            {activeTab === 'settings' && (
              <SettingsModule
                business={business}
                setBusiness={setBusiness}
                audits={audits}
                onSave={() => {
                  if (guardReadOnly()) return;
                  addAudit('Updated business profile & invoice settings');
                  notify('Business settings saved successfully');
                }}
                onResetAllData={handleResetAllData}
              />
            )}
          </main>
        </div>
      </div>

      {/* --- MODALS --- */}
      {showProductModal && (
        <ProductModal
          product={editingProduct}
          activeBranchId={activeBranchId}
          onClose={() => setShowProductModal(false)}
          onSave={async (prod) => {
            if (editingProduct) {
              setProducts((prev) => prev.map((p) => p.id === prod.id ? prod : p));
              if (sessionToken && cloudBusinessId) {
                await supabaseDb(
                  'PATCH',
                  'products',
                  {
                    name: prod.name,
                    sku: prod.sku,
                    category: prod.category,
                    selling_price: prod.sellingPrice,
                    purchase_price: prod.purchasePrice,
                    gst_rate: prod.gstRate,
                    hsn: prod.hsn,
                    unit: prod.unit,
                    stock: prod.stock,
                    min_stock: prod.minStock
                  },
                  `?id=eq.${prod.id}`,
                  sessionToken
                );
              }
              addAudit(`Updated product: ${prod.name}`);
              notify('Product updated');
            } else {
              let savedId = `p-${Date.now()}`;
              if (sessionToken && currentUser?.id && cloudBusinessId) {
                const { data: created } = await supabaseDb(
                  'POST',
                  'products',
                  {
                    owner_id: currentUser.id,
                    business_id: cloudBusinessId,
                    name: prod.name,
                    sku: prod.sku,
                    barcode: prod.barcode || '',
                    category: prod.category,
                    selling_price: prod.sellingPrice,
                    purchase_price: prod.purchasePrice,
                    gst_rate: prod.gstRate,
                    hsn: prod.hsn || '',
                    unit: prod.unit || 'pack',
                    stock: prod.stock || { [activeBranchId]: 10 },
                    min_stock: prod.minStock || 5
                  },
                  '',
                  sessionToken
                );
                if (created?.[0]?.id) savedId = created[0].id;
              }
              setProducts((prev) => [{ ...prod, id: savedId }, ...prev]);
              addAudit(`Added new product: ${prod.name}`);
              notify('Product added & synced to cloud');
            }
            setShowProductModal(false);
          }}
        />
      )}

      {showInvoiceModal && (
        <NewInvoiceModal
          business={business}
          activeBranch={activeBranch}
          products={products}
          customers={customers}
          rewards={rewards}
          invoiceSeq={invoiceSeq}
          onClose={() => setShowInvoiceModal(false)}
          onSave={async (invData, isDraft) => {
            if (!isDraft) {
              for (const item of invData.items) {
                const prod = products.find((p) => p.id === item.productId);
                if (prod && (prod.stock[activeBranchId] || 0) < item.qty) {
                  notify(`Negative stock blocked: Only ${prod.stock[activeBranchId] || 0} available for ${prod.name}`, 'error');
                  return;
                }
              }
              const officialNo = `${business.invoicePrefix}${String(invoiceSeq).padStart(4, '0')}`;
              setInvoiceSeq((s) => s + 1);
              let savedInvId = `inv-${Date.now()}`;
              const paymentStatus = invData.amountPaid >= invData.total ? 'Paid' : invData.amountPaid > 0 ? 'Partial' : 'Unpaid';
              if (sessionToken && currentUser?.id && cloudBusinessId) {
                const { data: created } = await supabaseDb(
                  'POST',
                  'invoices',
                  {
                    owner_id: currentUser.id,
                    business_id: cloudBusinessId,
                    invoice_no: officialNo,
                    date: invData.date,
                    customer_name: invData.customerName,
                    is_igst: invData.isIgst,
                    items: invData.items,
                    discount: invData.discount,
                    reward_applied: invData.rewardApplied,
                    taxable_amount: invData.taxableAmount,
                    cgst: invData.cgst,
                    sgst: invData.sgst,
                    igst: invData.igst,
                    total: invData.total,
                    amount_paid: invData.amountPaid,
                    status: 'Issued',
                    payment_status: paymentStatus,
                    payments: invData.payments || []
                  },
                  '',
                  sessionToken
                );
                if (created?.[0]?.id) savedInvId = created[0].id;
              }
              const finalInv = { ...invData, id: savedInvId, invoiceNo: officialNo, status: 'Issued', paymentStatus };
              setInvoices((prev) => [finalInv, ...prev]);

              setProducts((prev) => prev.map((p) => {
                const line = invData.items.find((li) => li.productId === p.id);
                if (!line) return p;
                const newQty = (p.stock[activeBranchId] || 0) - line.qty;
                if (newQty <= p.minStock) {
                  addNotification('Low Stock Alert', `${p.name} dropped to ${newQty} ${p.unit} in ${activeBranch.name}.`, 'warning');
                }
                return { ...p, stock: { ...p.stock, [activeBranchId]: newQty } };
              }));

              setCustomers((prev) => prev.map((c) => c.id === invData.customerId ? {
                ...c,
                totalPurchases: c.totalPurchases + finalInv.total,
                totalPaid: c.totalPaid + finalInv.amountPaid,
                rewardsEarned: invData.rewardApplied ? c.rewardsEarned + 1 : c.rewardsEarned
              } : c));

              const now = new Date().toISOString().slice(0, 16).replace('T', ' ');
              setMovements((prev) => [
                ...invData.items.map((li, idx) => ({
                  id: `m-${Date.now()}-${idx}`, timestamp: now, product: li.name, branch: activeBranch.name,
                  type: 'Sale', qtyChange: -li.qty, ref: officialNo, user: role, reason: 'Invoice Issued'
                })),
                ...prev
              ]);

              addAudit(`Issued GST Invoice ${officialNo} (${formatINR(finalInv.total)})`);
              notify(`Invoice ${officialNo} issued & synced to cloud`);
              setShowInvoiceModal(false);
              setPreviewInvoice(finalInv);
            } else {
              const draftNo = `DRAFT-${Math.floor(100 + Math.random() * 899)}`;
              const draftInv = { ...invData, id: `inv-${Date.now()}`, invoiceNo: draftNo, status: 'Draft', paymentStatus: 'Draft', amountPaid: 0, payments: [] };
              setInvoices((prev) => [draftInv, ...prev]);
              addAudit(`Saved draft invoice ${draftNo} (no stock deducted)`);
              notify(`Saved ${draftNo} as Draft (stock untouched)`);
              setShowInvoiceModal(false);
            }
          }}
        />
      )}

      {previewInvoice && (
        <InvoicePreviewModal
          invoice={previewInvoice}
          business={business}
          branch={branches.find((b) => b.id === previewInvoice.branchId) || activeBranch}
          onClose={() => setPreviewInvoice(null)}
        />
      )}

      {paymentModalInv && (
        <PaymentModal
          invoice={paymentModalInv}
          onClose={() => setPaymentModalInv(null)}
          onSave={(amount, method) => {
            const newPaid = Math.min(paymentModalInv.total, paymentModalInv.amountPaid + amount);
            const newStatus = newPaid >= paymentModalInv.total ? 'Paid' : 'Partial';
            setInvoices((prev) => prev.map((i) => i.id === paymentModalInv.id ? {
              ...i,
              amountPaid: newPaid,
              paymentStatus: newStatus,
              payments: [...(i.payments || []), { date: todayStr, amount, method }]
            } : i));
            setCustomers((prev) => prev.map((c) => c.id === paymentModalInv.customerId ? { ...c, totalPaid: c.totalPaid + amount } : c));
            addAudit(`Recorded ${method} payment of ${formatINR(amount)} for ${paymentModalInv.invoiceNo}`);
            notify(`Recorded ${formatINR(amount)} (${method}). Invoice is now ${newStatus}.`);
            setPaymentModalInv(null);
          }}
        />
      )}

      {ledgerCustomer && (
        <CustomerLedgerModal
          customer={ledgerCustomer}
          invoices={invoices.filter((i) => i.customerId === ledgerCustomer.id)}
          onClose={() => setLedgerCustomer(null)}
          onRecordPayment={(inv) => {
            setLedgerCustomer(null);
            setPaymentModalInv(inv);
          }}
        />
      )}

      {showExpenseModal && (
        <SimpleExpenseModal
          onClose={() => setShowExpenseModal(false)}
          onSave={async (exp) => {
            let savedId = `e-${Date.now()}`;
            if (sessionToken && currentUser?.id && cloudBusinessId) {
              const { data: created } = await supabaseDb(
                'POST',
                'expenses',
                {
                  owner_id: currentUser.id,
                  business_id: cloudBusinessId,
                  date: exp.date,
                  category: exp.category,
                  amount: exp.amount,
                  description: exp.description || '',
                  ref: exp.ref || ''
                },
                '',
                sessionToken
              );
              if (created?.[0]?.id) savedId = created[0].id;
            }
            setExpenses((prev) => [{ ...exp, id: savedId }, ...prev]);
            addAudit(`Recorded expense: ${exp.category} (${formatINR(exp.amount)})`);
            notify('Expense recorded & synced to cloud');
            setShowExpenseModal(false);
          }}
        />
      )}

      {showAdjustModal && (
        <StockAdjustModal
          product={showAdjustModal}
          branch={activeBranch}
          onClose={() => setShowAdjustModal(null)}
          onSave={(qtyChange, reason) => {
            const current = showAdjustModal.stock[activeBranchId] || 0;
            const next = Math.max(0, current + qtyChange);
            setProducts((prev) => prev.map((p) => p.id === showAdjustModal.id ? { ...p, stock: { ...p.stock, [activeBranchId]: next } } : p));
            const now = new Date().toISOString().slice(0, 16).replace('T', ' ');
            setMovements((prev) => [{
              id: `m-${Date.now()}`, timestamp: now, product: showAdjustModal.name, branch: activeBranch.name,
              type: 'Adjustment', qtyChange, ref: `ADJ-${Math.floor(100 + Math.random() * 899)}`, user: role, reason
            }, ...prev]);
            addAudit(`Adjusted stock for ${showAdjustModal.name} (${qtyChange >= 0 ? '+' : ''}${qtyChange}) — ${reason}`);
            notify(`Stock adjusted to ${next} ${showAdjustModal.unit}`);
            setShowAdjustModal(null);
          }}
        />
      )}

      {showTransferModal && (
        <StockTransferModal
          products={products}
          branches={branches}
          onClose={() => setShowTransferModal(false)}
          onTransfer={(prodId, fromBr, toBr, qty) => {
            const prod = products.find((p) => p.id === prodId);
            if (!prod || (prod.stock[fromBr] || 0) < qty) {
              notify('Insufficient stock in source branch', 'error');
              return;
            }
            setProducts((prev) => prev.map((p) => p.id === prodId ? {
              ...p,
              stock: { ...p.stock, [fromBr]: (p.stock[fromBr] || 0) - qty, [toBr]: (p.stock[toBr] || 0) + qty }
            } : p));
            const now = new Date().toISOString().slice(0, 16).replace('T', ' ');
            const fromName = branches.find((b) => b.id === fromBr)?.name;
            const toName = branches.find((b) => b.id === toBr)?.name;
            setMovements((prev) => [{
              id: `m-${Date.now()}`, timestamp: now, product: prod.name, branch: `${fromName} → ${toName}`,
              type: 'Transfer', qtyChange: qty, ref: `TRF-${Math.floor(100 + Math.random() * 899)}`, user: role, reason: 'Branch Stock Transfer'
            }, ...prev]);
            addAudit(`Transferred ${qty} ${prod.unit} of ${prod.name} from ${fromName} to ${toName}`);
            notify(`Transferred ${qty} units to ${toName}`);
            setShowTransferModal(false);
          }}
        />
      )}

      {showPurchaseModal && (
        <NewPurchaseModal
          suppliers={suppliers}
          products={products}
          activeBranch={activeBranch}
          onClose={() => setShowPurchaseModal(false)}
          onSave={(supId, prodId, qty, cost) => {
            const sup = suppliers.find((s) => s.id === supId);
            const prod = products.find((p) => p.id === prodId);
            const total = qty * cost;
            const ref = `PO-2026-${Math.floor(100 + Math.random() * 899)}`;
            setPurchases((prev) => [{
              id: `po-${Date.now()}`, ref, date: todayStr, supplierId: supId, supplierName: sup.name,
              branchId: activeBranchId, items: `${prod.name} (${qty} ${prod.unit})`, total, paid: 0, status: 'Unpaid'
            }, ...prev]);
            setSuppliers((prev) => prev.map((s) => s.id === supId ? { ...s, totalPurchased: s.totalPurchased + total, payable: s.payable + total } : s));
            setProducts((prev) => prev.map((p) => p.id === prodId ? { ...p, stock: { ...p.stock, [activeBranchId]: (p.stock[activeBranchId] || 0) + qty } } : p));
            const now = new Date().toISOString().slice(0, 16).replace('T', ' ');
            setMovements((prev) => [{
              id: `m-${Date.now()}`, timestamp: now, product: prod.name, branch: activeBranch.name,
              type: 'Purchase', qtyChange: qty, ref, user: role, reason: `Supplier: ${sup.name}`
            }, ...prev]);
            addAudit(`Recorded purchase ${ref} from ${sup.name} (+${qty} ${prod.name})`);
            notify(`Purchase saved & +${qty} stock added to ${activeBranch.name}`);
            setShowPurchaseModal(false);
          }}
        />
      )}

      {showCustomerModal && (
        <SimpleCustomerModal
          onClose={() => setShowCustomerModal(false)}
          onSave={async (c) => {
            let savedId = `c-${Date.now()}`;
            if (sessionToken && currentUser?.id && cloudBusinessId) {
              const { data: created } = await supabaseDb(
                'POST',
                'customers',
                {
                  owner_id: currentUser.id,
                  business_id: cloudBusinessId,
                  name: c.name,
                  phone: c.phone || '',
                  email: c.email || '',
                  address: c.address || '',
                  gstin: c.gstin || '',
                  total_purchases: 0,
                  total_paid: 0,
                  rewards_earned: 0
                },
                '',
                sessionToken
              );
              if (created?.[0]?.id) savedId = created[0].id;
            }
            setCustomers((prev) => [{ ...c, id: savedId, totalPurchases: 0, totalPaid: 0, rewardsEarned: 0 }, ...prev]);
            addAudit(`Added new customer: ${c.name}`);
            notify('Customer added & synced to cloud');
            setShowCustomerModal(false);
          }}
        />
      )}

      {showStaffModal && (
        <SimpleStaffModal
          branches={branches}
          onClose={() => setShowStaffModal(false)}
          onSave={(st) => {
            setStaff((prev) => [{ ...st, id: `st-${Date.now()}`, status: 'Invited' }, ...prev]);
            addAudit(`Invited staff member ${st.name} as ${st.role}`);
            addNotification('Staff Invitation Sent', `Invitation sent to ${st.email} (${st.role}).`, 'info');
            notify(`Invitation sent to ${st.email}`);
            setShowStaffModal(false);
          }}
        />
      )}

      {showBranchModal && (
        <SimpleBranchModal
          onClose={() => setShowBranchModal(false)}
          onSave={(br) => {
            const newId = `br-${Date.now()}`;
            setBranches((prev) => [...prev, { ...br, id: newId, staffCount: 1 }]);
            setProducts((prev) => prev.map((p) => ({ ...p, stock: { ...p.stock, [newId]: 0 } })));
            addAudit(`Added new branch: ${br.name}`);
            notify(`Branch "${br.name}" created`);
            setShowBranchModal(false);
          }}
        />
      )}

      {showRewardModal && (
        <SimpleRewardModal
          products={products}
          onClose={() => setShowRewardModal(false)}
          onSave={(rule) => {
            const prod = products.find((p) => p.id === rule.productId);
            setRewards((prev) => [{ ...rule, id: `r-${Date.now()}`, productName: prod.name, active: true, redeemedCount: 0 }, ...prev]);
            addAudit(`Created Smart Reward rule for ${prod.name}`);
            notify('Smart Reward rule created');
            setShowRewardModal(false);
          }}
        />
      )}

      {checkoutPlan && (
        <SubscriptionCheckoutModal
          plan={checkoutPlan.plan}
          cycle={checkoutPlan.cycle}
          business={business}
          onClose={() => setCheckoutPlan(null)}
          onSuccess={handlePaymentSuccess}
        />
      )}
    </div>
  );
}

// =====================================================================
// MODULE 1: DASHBOARD
// =====================================================================
function DashboardModule({
  t,
  dateFilter,
  setDateFilter,
  todaySales,
  totalSales,
  issuedCount,
  totalPurchases,
  totalExpenses,
  pendingPayments,
  availableStock,
  lowStockProducts,
  activeBranchId,
  invoices,
  categoryChartData,
  onNewInvoice,
  onAddProduct,
  onRecordExpense,
  onRestock,
  onViewInvoice
}) {
  const kpis = [
    { label: t.todaySales, value: formatINR(todaySales), icon: IndianRupee, color: 'text-emerald-600 bg-emerald-50' },
    { label: t.totalSales, value: formatINR(totalSales), icon: TrendingUp, color: 'text-sky-600 bg-sky-50' },
    { label: t.invoicesIssued, value: String(issuedCount), icon: FileText, color: 'text-indigo-600 bg-indigo-50' },
    { label: t.totalPurchases, value: formatINR(totalPurchases), icon: ShoppingCart, color: 'text-amber-600 bg-amber-50' },
    { label: t.totalExpenses, value: formatINR(totalExpenses), icon: Wallet, color: 'text-rose-600 bg-rose-50' },
    { label: t.pendingPayments, value: formatINR(pendingPayments), icon: Clock, color: 'text-orange-600 bg-orange-50' },
    { label: t.availableStock, value: String(availableStock), icon: Boxes, color: 'text-teal-600 bg-teal-50' },
    { label: t.lowStock, value: String(lowStockProducts.length), icon: AlertTriangle, color: lowStockProducts.length > 0 ? 'text-rose-600 bg-rose-50' : 'text-emerald-600 bg-emerald-50' }
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <button onClick={onNewInvoice} className="flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow-sm transition">
            <Plus className="w-4 h-4" /> {t.newInvoice}
          </button>
          <button onClick={onAddProduct} className="flex items-center gap-1.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow-sm transition">
            <Package className="w-4 h-4" /> {t.addProduct}
          </button>
          <button onClick={onRecordExpense} className="flex items-center gap-1.5 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 text-xs font-bold px-4 py-2.5 rounded-xl transition">
            <Wallet className="w-4 h-4" /> {t.recordExpense}
          </button>
        </div>
        <select
          value={dateFilter}
          onChange={(e) => setDateFilter(e.target.value)}
          className="bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500"
        >
          <option value="all">All Time</option>
          <option value="today">Today</option>
          <option value="week">Last 7 Days</option>
          <option value="month">This Month</option>
        </select>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((k, i) => {
          const Icon = k.icon;
          return (
            <div key={i} className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm flex items-start justify-between">
              <div>
                <p className="text-[11px] font-semibold text-slate-500">{k.label}</p>
                <p className="text-xl font-extrabold text-slate-900 mt-1">{k.value}</p>
              </div>
              <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${k.color}`}>
                <Icon className="w-4 h-4" />
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
          <h3 className="font-bold text-slate-900 text-sm mb-4">Sales vs Expenses Trend (Last 7 Days)</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={SALES_TREND_DATA}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="day" tick={{ fontSize: 11 }} stroke="#64748b" />
                <YAxis tick={{ fontSize: 11 }} stroke="#64748b" />
                <Tooltip formatter={(val) => formatINR(val)} />
                <Area type="monotone" dataKey="sales" stroke="#059669" fill="#d1fae5" strokeWidth={2} name="Sales" />
                <Area type="monotone" dataKey="expenses" stroke="#f43f5e" fill="#ffe4e6" strokeWidth={2} name="Expenses" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
          <h3 className="font-bold text-slate-900 text-sm mb-4">Stock Value by Category</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={categoryChartData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={75} label>
                  {categoryChartData.map((_, idx) => (
                    <Cell key={idx} fill={PIE_COLORS[idx % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(val) => formatINR(val)} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-5 py-3.5 border-b border-slate-100 flex items-center justify-between">
            <h3 className="font-bold text-slate-900 text-sm">Recent Invoices</h3>
          </div>
          {invoices.length === 0 ? (
            <div className="p-8 text-center text-xs text-slate-400">No invoices yet. Click <strong>New Invoice</strong> to create your first GST bill.</div>
          ) : (
            <div className="divide-y divide-slate-100">
              {invoices.slice(0, 5).map((inv) => (
                <div key={inv.id} className="px-5 py-3 flex items-center justify-between text-xs hover:bg-slate-50">
                  <div>
                    <p className="font-bold text-slate-900">{inv.invoiceNo}</p>
                    <p className="text-slate-500">{inv.customerName} • {inv.date}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-bold text-slate-900">{formatINR(inv.total)}</span>
                    <StatusBadge status={inv.paymentStatus} />
                    <button onClick={() => onViewInvoice(inv)} className="text-emerald-600 font-semibold hover:underline">View</button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-5 py-3.5 border-b border-slate-100 flex items-center justify-between">
            <h3 className="font-bold text-slate-900 text-sm">Low-Stock Alerts</h3>
          </div>
          {lowStockProducts.length === 0 ? (
            <div className="p-8 text-center text-xs text-slate-400">All products are well-stocked (or add products to begin tracking).</div>
          ) : (
            <div className="divide-y divide-slate-100">
              {lowStockProducts.slice(0, 5).map((p) => (
                <div key={p.id} className="px-5 py-3 flex items-center justify-between text-xs hover:bg-slate-50">
                  <div>
                    <p className="font-bold text-slate-900">{p.name}</p>
                    <p className="text-rose-600 font-medium">Stock: {p.stock[activeBranchId] || 0} {p.unit} (Min: {p.minStock})</p>
                  </div>
                  <button onClick={() => onRestock(p)} className="bg-slate-900 text-white px-3 py-1.5 rounded-lg text-[11px] font-semibold hover:bg-slate-800">Restock</button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// =====================================================================
// MODULE 2: PRODUCTS & CATEGORIES
// =====================================================================
function ProductsModule({ products, activeBranchId, role, onAdd, onEdit, onDelete }) {
  const [search, setSearch] = useState('');
  const [cat, setCat] = useState('All');
  const filtered = products.filter((p) =>
    (cat === 'All' || p.category === cat) &&
    (p.name.toLowerCase().includes(search.toLowerCase()) || p.sku.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2 flex-1">
          <div className="relative flex-1 min-w-[200px] max-w-sm">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search products or SKU..." className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 bg-white text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500" />
          </div>
          <select value={cat} onChange={(e) => setCat(e.target.value)} className="px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs font-semibold">
            <option>All</option>
            {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>
        <button onClick={onAdd} className="flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-4 py-2 rounded-xl shadow-sm">
          <Plus className="w-4 h-4" /> Add Product
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-x-auto">
        <table className="w-full text-left text-xs min-w-[700px]">
          <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase text-[10px]">
            <tr>
              <th className="py-3 px-4">Product</th>
              <th className="py-3 px-4">Category</th>
              <th className="py-3 px-4 text-right">Selling Price</th>
              <th className="py-3 px-4 text-center">GST</th>
              <th className="py-3 px-4 text-center">Branch Stock</th>
              <th className="py-3 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filtered.length === 0 ? (
              <tr><td colSpan={6} className="py-8 text-center text-slate-400">No products found. Click <strong>Add Product</strong> to build your catalog.</td></tr>
            ) : filtered.map((p) => {
              const qty = p.stock[activeBranchId] || 0;
              return (
                <tr key={p.id} className="hover:bg-slate-50">
                  <td className="py-3 px-4">
                    <p className="font-bold text-slate-900">{p.name}</p>
                    <p className="text-[11px] text-slate-400">SKU: {p.sku} • HSN: {p.hsn}</p>
                  </td>
                  <td className="py-3 px-4"><span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 font-semibold text-[11px]">{p.category}</span></td>
                  <td className="py-3 px-4 text-right font-bold text-slate-900">{formatINR(p.sellingPrice)}</td>
                  <td className="py-3 px-4 text-center">{p.gstRate}%</td>
                  <td className="py-3 px-4 text-center">
                    <span className={`px-2 py-0.5 rounded-full font-bold text-[11px] ${qty <= p.minStock ? 'bg-rose-100 text-rose-700' : 'bg-emerald-100 text-emerald-700'}`}>
                      {qty} {p.unit}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right space-x-2">
                    <button onClick={() => onEdit(p)} className="text-slate-600 hover:text-emerald-600 font-semibold"><Edit3 className="w-4 h-4 inline" /></button>
                    {role === 'Owner' && (
                      <button onClick={() => onDelete(p.id)} className="text-slate-400 hover:text-rose-600 font-semibold"><Trash2 className="w-4 h-4 inline" /></button>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// =====================================================================
// MODULE 3: BILLING & INVOICES
// =====================================================================
function BillingModule({ invoices, onNewInvoice, onPreview, onRecordPayment, onIssueDraft }) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-bold text-slate-900 text-base">GST Invoices & Drafts</h3>
          <p className="text-xs text-slate-500">Create official GST tax invoices or save drafts without deducting stock.</p>
        </div>
        <button onClick={onNewInvoice} className="flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-4 py-2 rounded-xl shadow-sm">
          <Plus className="w-4 h-4" /> New Invoice
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-x-auto">
        <table className="w-full text-left text-xs min-w-[700px]">
          <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase text-[10px]">
            <tr>
              <th className="py-3 px-4">Invoice No</th>
              <th className="py-3 px-4">Date</th>
              <th className="py-3 px-4">Customer</th>
              <th className="py-3 px-4 text-right">Total</th>
              <th className="py-3 px-4 text-right">Paid</th>
              <th className="py-3 px-4 text-center">Status</th>
              <th className="py-3 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {invoices.length === 0 ? (
              <tr><td colSpan={7} className="py-8 text-center text-slate-400">No invoices created yet. Click <strong>New Invoice</strong> to start billing.</td></tr>
            ) : invoices.map((inv) => (
              <tr key={inv.id} className="hover:bg-slate-50">
                <td className="py-3 px-4 font-bold text-slate-900">{inv.invoiceNo}</td>
                <td className="py-3 px-4 text-slate-500">{inv.date}</td>
                <td className="py-3 px-4 font-medium text-slate-800">{inv.customerName}</td>
                <td className="py-3 px-4 text-right font-bold">{formatINR(inv.total)}</td>
                <td className="py-3 px-4 text-right text-emerald-700 font-semibold">{formatINR(inv.amountPaid)}</td>
                <td className="py-3 px-4 text-center"><StatusBadge status={inv.paymentStatus} /></td>
                <td className="py-3 px-4 text-right space-x-2">
                  <button onClick={() => onPreview(inv)} className="text-slate-600 hover:text-slate-900 font-semibold">Preview</button>
                  {inv.status === 'Draft' && (
                    <button onClick={() => onIssueDraft(inv)} className="text-emerald-600 font-bold hover:underline">Issue</button>
                  )}
                  {inv.status === 'Issued' && inv.paymentStatus !== 'Paid' && (
                    <button onClick={() => onRecordPayment(inv)} className="text-amber-600 font-bold hover:underline">Record Pay</button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// =====================================================================
// MODULE 4: CUSTOMERS & PAYMENTS
// =====================================================================
function CustomersModule({ customers, onAddCustomer, onOpenLedger }) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-bold text-slate-900 text-base">Customers & Credit Ledger</h3>
          <p className="text-xs text-slate-500">Track customer purchases, payments received, and outstanding balances.</p>
        </div>
        <button onClick={onAddCustomer} className="flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-4 py-2 rounded-xl shadow-sm">
          <Plus className="w-4 h-4" /> Add Customer
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-x-auto">
        <table className="w-full text-left text-xs min-w-[650px]">
          <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase text-[10px]">
            <tr>
              <th className="py-3 px-4">Customer</th>
              <th className="py-3 px-4">Phone</th>
              <th className="py-3 px-4 text-right">Total Purchases</th>
              <th className="py-3 px-4 text-right">Paid</th>
              <th className="py-3 px-4 text-right">Balance</th>
              <th className="py-3 px-4 text-right">Ledger</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {customers.length === 0 ? (
              <tr><td colSpan={6} className="py-8 text-center text-slate-400">No customers added yet.</td></tr>
            ) : customers.map((c) => {
              const bal = Math.max(0, c.totalPurchases - c.totalPaid);
              return (
                <tr key={c.id} className="hover:bg-slate-50">
                  <td className="py-3 px-4 font-bold text-slate-900">{c.name}</td>
                  <td className="py-3 px-4 text-slate-500">{c.phone}</td>
                  <td className="py-3 px-4 text-right font-semibold">{formatINR(c.totalPurchases)}</td>
                  <td className="py-3 px-4 text-right text-emerald-700 font-semibold">{formatINR(c.totalPaid)}</td>
                  <td className={`py-3 px-4 text-right font-bold ${bal > 0 ? 'text-rose-600' : 'text-slate-400'}`}>{formatINR(bal)}</td>
                  <td className="py-3 px-4 text-right">
                    <button onClick={() => onOpenLedger(c)} className="text-emerald-600 font-bold hover:underline">View Ledger</button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// =====================================================================
// MODULE 5: INVENTORY & STOCK
// =====================================================================
function InventoryModule({ products, activeBranchId, movements, onAdjust, onTransfer }) {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-bold text-slate-900 text-base">Inventory & Branch Stock</h3>
          <p className="text-xs text-slate-500">Adjust stock levels with full audit logging or transfer between branches.</p>
        </div>
        <button onClick={onTransfer} className="flex items-center gap-1.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold px-4 py-2 rounded-xl shadow-sm">
          <ArrowRightLeft className="w-4 h-4" /> Transfer Stock
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-x-auto">
        <table className="w-full text-left text-xs min-w-[600px]">
          <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase text-[10px]">
            <tr><th className="py-3 px-4">Product</th><th className="py-3 px-4 text-center">Current Stock</th><th className="py-3 px-4 text-center">Min Stock</th><th className="py-3 px-4 text-right">Action</th></tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {products.length === 0 ? (
              <tr><td colSpan={4} className="py-8 text-center text-slate-400">No inventory items yet.</td></tr>
            ) : products.map((p) => {
              const qty = p.stock[activeBranchId] || 0;
              return (
                <tr key={p.id}>
                  <td className="py-3 px-4 font-bold text-slate-900">{p.name}</td>
                  <td className="py-3 px-4 text-center font-bold">{qty} {p.unit}</td>
                  <td className="py-3 px-4 text-center text-slate-500">{p.minStock}</td>
                  <td className="py-3 px-4 text-right">
                    <button onClick={() => onAdjust(p)} className="bg-emerald-50 text-emerald-700 hover:bg-emerald-100 px-3 py-1.5 rounded-lg font-bold">Adjust</button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-x-auto">
        <div className="px-5 py-3.5 border-b border-slate-100"><h4 className="font-bold text-slate-900 text-sm">Stock Movement History</h4></div>
        <table className="w-full text-left text-xs min-w-[650px]">
          <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase text-[10px]">
            <tr><th className="py-2.5 px-4">Time</th><th className="py-2.5 px-4">Product</th><th className="py-2.5 px-4">Type</th><th className="py-2.5 px-4 text-center">Qty Change</th><th className="py-2.5 px-4">Ref / Reason</th></tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {movements.length === 0 ? (
              <tr><td colSpan={5} className="py-6 text-center text-slate-400">No stock movements recorded yet.</td></tr>
            ) : movements.slice(0, 10).map((m) => (
              <tr key={m.id}>
                <td className="py-2.5 px-4 text-slate-500">{m.timestamp}</td>
                <td className="py-2.5 px-4 font-semibold text-slate-800">{m.product}</td>
                <td className="py-2.5 px-4">{m.type}</td>
                <td className={`py-2.5 px-4 text-center font-bold ${m.qtyChange >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>{m.qtyChange >= 0 ? `+${m.qtyChange}` : m.qtyChange}</td>
                <td className="py-2.5 px-4 text-slate-500">{m.ref} — {m.reason}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// =====================================================================
// MODULE 6: SUPPLIERS & PURCHASES
// =====================================================================
function SuppliersModule({ suppliers, purchases, onNewPurchase, onPaySupplier }) {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-bold text-slate-900 text-base">Suppliers & Purchase Orders</h3>
          <p className="text-xs text-slate-500">Record supplier restocks and manage payable balances.</p>
        </div>
        <button onClick={onNewPurchase} className="flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-4 py-2 rounded-xl shadow-sm">
          <Plus className="w-4 h-4" /> New Purchase
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {suppliers.length === 0 ? (
          <div className="md:col-span-2 bg-white rounded-2xl border border-slate-200 p-6 text-center text-xs text-slate-400">No suppliers added yet.</div>
        ) : suppliers.map((s) => (
          <div key={s.id} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm flex items-center justify-between">
            <div>
              <h4 className="font-bold text-slate-900 text-sm">{s.name}</h4>
              <p className="text-xs text-slate-500">Total Purchased: {formatINR(s.totalPurchased)}</p>
              <p className="text-xs font-bold text-rose-600 mt-1">Payable: {formatINR(s.payable)}</p>
            </div>
            {s.payable > 0 && (
              <button onClick={() => onPaySupplier(s.id, s.payable)} className="bg-slate-900 text-white text-xs font-bold px-3.5 py-2 rounded-xl">Mark Paid</button>
            )}
          </div>
        ))}
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-x-auto">
        <table className="w-full text-left text-xs min-w-[600px]">
          <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase text-[10px]">
            <tr><th className="py-3 px-4">PO Ref</th><th className="py-3 px-4">Date</th><th className="py-3 px-4">Supplier</th><th className="py-3 px-4">Items</th><th className="py-3 px-4 text-right">Total</th></tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {purchases.length === 0 ? (
              <tr><td colSpan={5} className="py-6 text-center text-slate-400">No purchases recorded yet.</td></tr>
            ) : purchases.map((po) => (
              <tr key={po.id}>
                <td className="py-3 px-4 font-bold">{po.ref}</td>
                <td className="py-3 px-4 text-slate-500">{po.date}</td>
                <td className="py-3 px-4">{po.supplierName}</td>
                <td className="py-3 px-4 text-slate-600">{po.items}</td>
                <td className="py-3 px-4 text-right font-bold">{formatINR(po.total)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// =====================================================================
// MODULE 7: EXPENSES
// =====================================================================
function ExpensesModule({ expenses, onAddExpense, onDeleteExpense }) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-bold text-slate-900 text-base">Operating Expenses</h3>
          <p className="text-xs text-slate-500">Track rent, electricity, salaries, packaging, and other daily costs.</p>
        </div>
        <button onClick={onAddExpense} className="flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-4 py-2 rounded-xl shadow-sm">
          <Plus className="w-4 h-4" /> Record Expense
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-x-auto">
        <table className="w-full text-left text-xs min-w-[600px]">
          <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase text-[10px]">
            <tr><th className="py-3 px-4">Date</th><th className="py-3 px-4">Category</th><th className="py-3 px-4">Description</th><th className="py-3 px-4 text-right">Amount</th><th className="py-3 px-4 text-right">Action</th></tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {expenses.length === 0 ? (
              <tr><td colSpan={5} className="py-8 text-center text-slate-400">No expenses recorded yet.</td></tr>
            ) : expenses.map((e) => (
              <tr key={e.id}>
                <td className="py-3 px-4 text-slate-500">{e.date}</td>
                <td className="py-3 px-4"><span className="px-2 py-0.5 rounded-full bg-rose-50 text-rose-700 font-semibold text-[11px]">{e.category}</span></td>
                <td className="py-3 px-4 text-slate-700">{e.description || '-'}</td>
                <td className="py-3 px-4 text-right font-bold text-slate-900">{formatINR(e.amount)}</td>
                <td className="py-3 px-4 text-right"><button onClick={() => onDeleteExpense(e.id)} className="text-slate-400 hover:text-rose-600"><Trash2 className="w-4 h-4 inline" /></button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// =====================================================================
// MODULE 8: REPORTS & ANALYTICS
// =====================================================================
function ReportsModule({ invoices, purchases, expenses, onExportCSV }) {
  const totalSales = invoices.reduce((a, b) => a + b.total, 0);
  const totalPur = purchases.reduce((a, b) => a + b.total, 0);
  const totalExp = expenses.reduce((a, b) => a + b.amount, 0);
  const netProfit = totalSales - totalPur - totalExp;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-bold text-slate-900 text-base">Profit & GST Reports</h3>
          <p className="text-xs text-slate-500">Live business summary with one-click CSV export.</p>
        </div>
        <button
          onClick={() =>
            onExportCSV(
              'smartbill_invoices.csv',
              ['Invoice No', 'Date', 'Customer', 'Taxable', 'CGST', 'SGST', 'IGST', 'Total', 'Paid', 'Status'],
              invoices.map((i) => [i.invoiceNo, i.date, i.customerName, i.taxableAmount, i.cgst, i.sgst, i.igst, i.total, i.amountPaid, i.paymentStatus])
            )
          }
          className="flex items-center gap-1.5 bg-slate-900 text-white text-xs font-bold px-4 py-2 rounded-xl"
        >
          <Download className="w-4 h-4" /> Export Invoices CSV
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm"><p className="text-xs text-slate-500">Total Sales</p><p className="text-2xl font-extrabold text-emerald-700 mt-1">{formatINR(totalSales)}</p></div>
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm"><p className="text-xs text-slate-500">Total Purchases</p><p className="text-2xl font-extrabold text-amber-700 mt-1">{formatINR(totalPur)}</p></div>
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm"><p className="text-xs text-slate-500">Operating Expenses</p><p className="text-2xl font-extrabold text-rose-700 mt-1">{formatINR(totalExp)}</p></div>
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm"><p className="text-xs text-slate-500">Estimated Net Profit</p><p className={`text-2xl font-extrabold mt-1 ${netProfit >= 0 ? 'text-emerald-700' : 'text-rose-700'}`}>{formatINR(netProfit)}</p></div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
        <h4 className="font-bold text-slate-900 text-sm mb-4">7-Day Sales Performance</h4>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={SALES_TREND_DATA}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="day" tick={{ fontSize: 11 }} stroke="#64748b" />
              <YAxis tick={{ fontSize: 11 }} stroke="#64748b" />
              <Tooltip formatter={(v) => formatINR(v)} />
              <Bar dataKey="sales" fill="#059669" radius={[6, 6, 0, 0]} name="Sales" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

// =====================================================================
// MODULE 9: BRANCHES & STAFF (RBAC)
// =====================================================================
function BranchesStaffModule({ branches, staff, onAddBranch, onInviteStaff }) {
  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-bold text-slate-900 text-base">Business Branches</h3>
          <button onClick={onAddBranch} className="flex items-center gap-1.5 bg-slate-900 text-white text-xs font-semibold px-3.5 py-2 rounded-xl"><Plus className="w-4 h-4" /> Add Branch</button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {branches.map((b) => (
            <div key={b.id} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
              <div className="flex items-center justify-between">
                <h4 className="font-bold text-slate-900 text-sm">{b.name}</h4>
                <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700">{b.staffCount} Staff</span>
              </div>
              <p className="text-xs text-slate-500 mt-1">{b.address}</p>
              <p className="text-[11px] text-slate-400 mt-2">GSTIN: {b.gstin} • Manager: {b.manager}</p>
            </div>
          ))}
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-bold text-slate-900 text-base">Staff Members & Role-Based Access</h3>
          <button onClick={onInviteStaff} className="flex items-center gap-1.5 bg-emerald-600 text-white text-xs font-semibold px-3.5 py-2 rounded-xl"><Plus className="w-4 h-4" /> Invite Staff</button>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase text-[10px]"><tr><th className="py-3 px-4">Name</th><th className="py-3 px-4">Email</th><th className="py-3 px-4">Role</th><th className="py-3 px-4">Branch Access</th><th className="py-3 px-4 text-center">Status</th></tr></thead>
            <tbody className="divide-y divide-slate-100">
              {staff.map((st) => (
                <tr key={st.id}>
                  <td className="py-3 px-4 font-semibold text-slate-900">{st.name}</td>
                  <td className="py-3 px-4 text-slate-500">{st.email}</td>
                  <td className="py-3 px-4"><span className="px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 font-semibold text-[11px]">{st.role}</span></td>
                  <td className="py-3 px-4 text-slate-600">{st.branch}</td>
                  <td className="py-3 px-4 text-center"><StatusBadge status={st.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// =====================================================================
// MODULE 10: SMART REWARDS
// =====================================================================
function RewardsModule({ rewards, onToggle, onCreate }) {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-bold text-slate-900 text-base">Smart Rewards Loyalty Rules</h3>
          <p className="text-xs text-slate-500">Automatically reward customers who buy eligible products in qualifying quantities.</p>
        </div>
        <button onClick={onCreate} className="flex items-center gap-1.5 bg-emerald-600 text-white text-xs font-semibold px-4 py-2 rounded-xl"><Plus className="w-4 h-4" /> New Reward Rule</button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {rewards.map((r) => (
          <div key={r.id} className={`bg-white p-5 rounded-2xl border shadow-sm transition ${r.active ? 'border-emerald-200' : 'border-slate-200 opacity-75'}`}>
            <div className="flex items-center justify-between mb-3">
              <div className="w-9 h-9 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center"><Gift className="w-5 h-5" /></div>
              <button
                onClick={() => onToggle(r.id)}
                className={`text-[11px] font-bold px-2.5 py-1 rounded-full ${r.active ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-200 text-slate-600'}`}
              >
                {r.active ? 'Active' : 'Paused'}
              </button>
            </div>
            <h4 className="font-bold text-slate-900 text-sm">{r.productName}</h4>
            <p className="text-xs text-slate-600 mt-1">Buy <span className="font-bold">{r.minQty}+</span> units → Get <span className="font-bold text-emerald-600">{r.discountPct}% OFF</span></p>
            <p className="text-[11px] text-slate-400 mt-3 pt-3 border-t border-slate-100">Redeemed {r.redeemedCount} times</p>
          </div>
        ))}
      </div>
    </div>
  );
}

// =====================================================================
// MODULE 11: SMART AI ASSISTANT & VOICE
// =====================================================================
function AIAssistantModule({ todaySales, totalSales, totalPurchases, totalExpenses, lowStockProducts, pendingCustomerPayments, issuedInvoices, customers, activeBranchId, onPrepareInvoice }) {
  const [messages, setMessages] = useState([
    { sender: 'ai', text: 'Hello! I am your SmartBill AI Assistant. Ask me anything about your business using your live records—or click the microphone to speak a command.' }
  ]);
  const [input, setInput] = useState('');
  const [listening, setListening] = useState(false);

  const quickPrompts = [
    "What were today's sales?",
    'Which products are running low?',
    'Which customers have pending payments?',
    'What is my total purchase amount?',
    'Show my recent invoices',
    'Prepare a new invoice'
  ];

  const respond = (query) => {
    const q = query.toLowerCase();
    let reply = '';
    let action = null;

    if (q.includes('today') && q.includes('sale')) {
      reply = `Today's sales total ${formatINR(todaySales)} from issued invoices recorded on ${todayStr}.`;
    } else if (q.includes('low') || q.includes('stock')) {
      if (lowStockProducts.length === 0) reply = 'Good news! All products in the active branch are above their minimum stock levels.';
      else reply = `There are ${lowStockProducts.length} low-stock products: ${lowStockProducts.map((p) => `${p.name} (${p.stock[activeBranchId] || 0} ${p.unit})`).join(', ')}.`;
    } else if (q.includes('pending') || q.includes('outstanding')) {
      const pendingList = customers.filter((c) => c.totalPurchases > c.totalPaid);
      reply = `Total pending customer payments are ${formatINR(pendingCustomerPayments)}. Top pending accounts: ${pendingList.map((c) => `${c.name} (${formatINR(c.totalPurchases - c.totalPaid)})`).join(', ')}.`;
    } else if (q.includes('expense')) {
      reply = `Total recorded operating expenses are ${formatINR(totalExpenses)}.`;
    } else if (q.includes('purchase')) {
      reply = `Your total recorded supplier purchases amount to ${formatINR(totalPurchases)}.`;
    } else if (q.includes('recent') || q.includes('invoice')) {
      reply = `Your recent issued invoices are: ${issuedInvoices.slice(0, 3).map((i) => `${i.invoiceNo} (${i.customerName}: ${formatINR(i.total)})`).join(' | ')}.`;
    } else if (q.includes('prepare') || q.includes('new invoice') || q.includes('create bill')) {
      reply = 'I have prepared the New Invoice workflow for you. Please review and confirm below before proceeding.';
      action = { label: 'Open New Invoice Form', type: 'invoice' };
    } else {
      reply = `Based on your authorized SmartBill records: Total Sales are ${formatINR(totalSales)}, Total Expenses are ${formatINR(totalExpenses)}, Pending Payments are ${formatINR(pendingCustomerPayments)}, and ${lowStockProducts.length} items are low in stock.`;
    }

    setMessages((prev) => [...prev, { sender: 'user', text: query }, { sender: 'ai', text: reply, action }]);
    if ('speechSynthesis' in window) {
      const utter = new SpeechSynthesisUtterance(reply);
      utter.lang = 'en-IN';
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(utter);
    }
  };

  const handleVoice = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      respond("What were today's sales?");
      return;
    }
    const recognition = new SpeechRecognition();
    recognition.lang = 'en-IN';
    setListening(true);
    recognition.onresult = (e) => {
      const text = e.results[0][0].transcript;
      setListening(false);
      respond(text);
    };
    recognition.onerror = () => setListening(false);
    recognition.onend = () => setListening(false);
    recognition.start();
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm flex flex-col h-[calc(100vh-170px)] min-h-[500px] overflow-hidden">
      <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between bg-gradient-to-r from-emerald-50 to-teal-50">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-emerald-600 text-white flex items-center justify-center"><Sparkles className="w-5 h-5" /></div>
          <div>
            <h3 className="font-bold text-slate-900 text-sm">Smart AI & Voice Assistant</h3>
            <p className="text-[11px] text-slate-500">Answers using live SmartBill data</p>
          </div>
        </div>
        <button
          onClick={handleVoice}
          className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold transition ${
            listening ? 'bg-rose-600 text-white animate-pulse' : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
          }`}
        >
          {listening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4 text-emerald-600" />}
          {listening ? 'Listening...' : 'Voice Command'}
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-5 space-y-4">
        {messages.map((m, idx) => (
          <div key={idx} className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[80%] rounded-2xl px-4 py-3 text-xs leading-relaxed ${
              m.sender === 'user' ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-800'
            }`}>
              <p>{m.text}</p>
              {m.action && (
                <button
                  onClick={onPrepareInvoice}
                  className="mt-3 flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-3 py-1.5 rounded-lg"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" /> {m.action.label}
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="px-4 py-2 border-t border-slate-100 flex flex-wrap gap-1.5 bg-slate-50/70">
        {quickPrompts.map((qp) => (
          <button
            key={qp}
            onClick={() => respond(qp)}
            className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-white border border-slate-200 text-slate-600 hover:border-emerald-500 hover:text-emerald-700 transition"
          >
            {qp}
          </button>
        ))}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (!input.trim()) return;
          respond(input.trim());
          setInput('');
        }}
        className="p-3 border-t border-slate-200 flex gap-2"
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about sales, low stock, pending payments..."
          className="flex-1 px-4 py-2.5 rounded-xl bg-slate-100 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500"
        />
        <button type="submit" className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2.5 rounded-xl flex items-center gap-1.5 text-xs font-semibold">
          <Send className="w-4 h-4" /> Send
        </button>
      </form>
    </div>
  );
}

// =====================================================================
// MODULE 12: SUBSCRIPTION & FREE TRIAL
// =====================================================================
function SubscriptionModule({ subPlan, billingCycle, setBillingCycle, readOnlyMode, setReadOnlyMode, onActivate }) {
  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-slate-900 to-emerald-950 text-white rounded-2xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-md">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
            {subPlan === 'trial' ? '7-Day Free Trial Active • No Card Required' : `Active Plan: ${subPlan.toUpperCase()}`}
          </span>
          <h3 className="text-xl font-bold mt-2">
            {subPlan === 'trial' ? '5 days remaining in your free trial' : 'Your SmartBill subscription is active'}
          </h3>
          <p className="text-xs text-slate-300 mt-1">
            After trial expiry and grace period, accounts enter read-only mode until a plan is activated.
          </p>
        </div>
        <button
          onClick={() => setReadOnlyMode(!readOnlyMode)}
          className={`px-4 py-2 rounded-xl text-xs font-semibold border transition shrink-0 ${
            readOnlyMode ? 'bg-amber-400 text-amber-950 border-amber-300' : 'bg-white/10 text-white border-white/20 hover:bg-white/20'
          }`}
        >
          {readOnlyMode ? 'Exit Read-Only Demo' : 'Simulate Read-Only Mode'}
        </button>
      </div>

      <div className="flex items-center justify-center gap-3">
        <button
          onClick={() => setBillingCycle('monthly')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold ${billingCycle === 'monthly' ? 'bg-slate-900 text-white' : 'bg-white border border-slate-200 text-slate-600'}`}
        >
          Monthly Billing
        </button>
        <button
          onClick={() => setBillingCycle('annual')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 ${billingCycle === 'annual' ? 'bg-emerald-600 text-white' : 'bg-white border border-slate-200 text-slate-600'}`}
        >
          Annual Billing <span className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-500/30 font-bold">Save 20%</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {SUBSCRIPTION_PLANS.map((plan) => {
          const price = billingCycle === 'monthly' ? plan.monthly : plan.annual;
          const isCurrent = subPlan === plan.id;
          return (
            <div key={plan.id} className={`bg-white rounded-2xl p-6 border flex flex-col justify-between relative ${
              plan.popular ? 'border-emerald-500 ring-2 ring-emerald-500/20 shadow-lg' : 'border-slate-200 shadow-sm'
            }`}>
              {plan.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-emerald-600 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                  Most Popular
                </span>
              )}
              <div>
                <h4 className="font-bold text-slate-900 text-lg">{plan.name}</h4>
                <p className="text-xs text-slate-500">{plan.tagline}</p>
                <div className="my-5 flex items-baseline gap-1">
                  <span className="text-3xl font-extrabold text-slate-900">₹{price}</span>
                  <span className="text-xs text-slate-500">/ month</span>
                </div>
                <ul className="space-y-2.5 text-xs text-slate-700 mb-6">
                  {plan.features.map((f, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <button
                onClick={() => onActivate(plan)}
                disabled={isCurrent}
                className={`w-full py-2.5 rounded-xl text-xs font-bold transition ${
                  isCurrent
                    ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 cursor-default'
                    : plan.popular
                    ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                    : 'bg-slate-900 hover:bg-slate-800 text-white'
                }`}
              >
                {isCurrent ? 'Current Active Plan' : `Pay & Activate ${plan.name}`}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// =====================================================================
// MODULE 13: BUSINESS SETTINGS & AUDIT TRAIL
// =====================================================================
function SettingsModule({ business, setBusiness, audits, onSave, onResetAllData }) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
        <h3 className="font-bold text-slate-900 text-base">Business Profile & Invoice Preferences</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div><label className="text-slate-500 font-semibold block mb-1">Business Name</label><input value={business.name} onChange={(e) => setBusiness({ ...business, name: e.target.value })} className="w-full px-3 py-2 rounded-lg border border-slate-200" /></div>
          <div><label className="text-slate-500 font-semibold block mb-1">GSTIN</label><input value={business.gstin} onChange={(e) => setBusiness({ ...business, gstin: e.target.value })} className="w-full px-3 py-2 rounded-lg border border-slate-200" /></div>
          <div><label className="text-slate-500 font-semibold block mb-1">Owner Name</label><input value={business.owner} onChange={(e) => setBusiness({ ...business, owner: e.target.value })} className="w-full px-3 py-2 rounded-lg border border-slate-200" /></div>
          <div><label className="text-slate-500 font-semibold block mb-1">Contact Number</label><input value={business.phone} onChange={(e) => setBusiness({ ...business, phone: e.target.value })} className="w-full px-3 py-2 rounded-lg border border-slate-200" /></div>
          <div className="sm:col-span-2"><label className="text-slate-500 font-semibold block mb-1">Address</label><input value={business.address} onChange={(e) => setBusiness({ ...business, address: e.target.value })} className="w-full px-3 py-2 rounded-lg border border-slate-200" /></div>
          <div><label className="text-slate-500 font-semibold block mb-1">Invoice Prefix</label><input value={business.invoicePrefix} onChange={(e) => setBusiness({ ...business, invoicePrefix: e.target.value })} className="w-full px-3 py-2 rounded-lg border border-slate-200" /></div>
          <div><label className="text-slate-500 font-semibold block mb-1">Financial Year</label><input value={business.financialYear} onChange={(e) => setBusiness({ ...business, financialYear: e.target.value })} className="w-full px-3 py-2 rounded-lg border border-slate-200" /></div>
        </div>
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <button onClick={onSave} className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold px-4 py-2 rounded-xl">Save Settings</button>
          <button onClick={onResetAllData} className="bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 text-xs font-semibold px-4 py-2 rounded-xl flex items-center gap-1.5">
            <Trash2 className="w-3.5 h-3.5" /> Reset All Data
          </button>
        </div>
      </div>
    </div>
  );
}

// =====================================================================
// HELPER UI & MODALS
// =====================================================================
function StatusBadge({ status }) {
  const styles = {
    Paid: 'bg-emerald-100 text-emerald-700',
    Active: 'bg-emerald-100 text-emerald-700',
    Partial: 'bg-amber-100 text-amber-700',
    Unpaid: 'bg-rose-100 text-rose-700',
    Draft: 'bg-slate-200 text-slate-700',
    Invited: 'bg-sky-100 text-sky-700'
  };
  return <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${styles[status] || 'bg-slate-100 text-slate-600'}`}>{status}</span>;
}

function ModalShell({ title, onClose, wide, children }) {
  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className={`bg-white rounded-2xl shadow-2xl w-full ${wide ? 'max-w-3xl' : 'max-w-lg'} max-h-[90vh] flex flex-col overflow-hidden`}>
        <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
          <h3 className="font-bold text-slate-900 text-sm">{title}</h3>
          <button onClick={onClose} className="p-1 text-slate-400 hover:text-slate-700"><X className="w-5 h-5" /></button>
        </div>
        <div className="p-5 overflow-y-auto flex-1">{children}</div>
      </div>
    </div>
  );
}

function NewInvoiceModal({ business, activeBranch, products, customers, rewards, invoiceSeq, onClose, onSave }) {
  const [customerId, setCustomerId] = useState(customers[0]?.id || '');
  const [isIgst, setIsIgst] = useState(false);
  const [discount, setDiscount] = useState(0);
  const [amountPaid, setAmountPaid] = useState(0);
  const [paymentMethod, setPaymentMethod] = useState('UPI');
  const [lines, setLines] = useState([{ productId: products[0]?.id || '', qty: 1 }]);

  const enriched = lines.map((l) => {
    const p = products.find((pr) => pr.id === l.productId) || products[0] || { name: 'Item', hsn: '', sellingPrice: 0, gstRate: 0 };
    const taxable = p.sellingPrice * l.qty;
    const tax = (taxable * p.gstRate) / 100;
    return { ...l, name: p.name, hsn: p.hsn, unitPrice: p.sellingPrice, gstRate: p.gstRate, taxable, tax };
  });

  const eligibleReward = rewards.find((r) => r.active && enriched.some((e) => e.productId === r.productId && e.qty >= r.minQty));
  const rewardDiscount = eligibleReward ? Math.round((enriched.find((e) => e.productId === eligibleReward.productId).taxable * eligibleReward.discountPct) / 100) : 0;

  const subtotal = enriched.reduce((a, b) => a + b.taxable, 0);
  const totalTax = enriched.reduce((a, b) => a + b.tax, 0);
  const totalDiscount = Number(discount) + rewardDiscount;
  const finalTotal = Math.max(0, Math.round(subtotal + totalTax - totalDiscount));

  const handleSave = (isDraft) => {
    const cust = customers.find((c) => c.id === customerId);
    onSave({
      date: todayStr,
      branchId: activeBranch.id,
      customerId,
      customerName: cust?.name || 'Walk-in Customer',
      isIgst,
      items: enriched.map(({ productId, name, hsn, qty, unitPrice, gstRate }) => ({ productId, name, hsn, qty, unitPrice, gstRate })),
      discount: totalDiscount,
      rewardApplied: !!eligibleReward,
      taxableAmount: subtotal,
      cgst: isIgst ? 0 : totalTax / 2,
      sgst: isIgst ? 0 : totalTax / 2,
      igst: isIgst ? totalTax : 0,
      total: finalTotal,
      amountPaid: Number(amountPaid),
      payments: Number(amountPaid) > 0 ? [{ date: todayStr, amount: Number(amountPaid), method: paymentMethod }] : []
    }, isDraft);
  };

  return (
    <ModalShell title={`New GST Invoice (Next: ${business.invoicePrefix}${String(invoiceSeq).padStart(4, '0')})`} onClose={onClose} wide>
      <div className="space-y-4 text-xs">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="font-semibold text-slate-600 block mb-1">Customer</label>
            <select value={customerId} onChange={(e) => setCustomerId(e.target.value)} className="w-full px-3 py-2 border border-slate-200 rounded-lg">
              {customers.map((c) => <option key={c.id} value={c.id}>{c.name} ({c.phone})</option>)}
            </select>
          </div>
          <div className="flex items-end gap-2">
            <label className="flex items-center gap-2 cursor-pointer bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 w-full">
              <input type="checkbox" checked={isIgst} onChange={(e) => setIsIgst(e.target.checked)} />
              <span className="font-semibold text-slate-700">Inter-State Supply (IGST)</span>
            </label>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="font-bold text-slate-800">Products</label>
            <button onClick={() => setLines([...lines, { productId: products[0]?.id || '', qty: 1 }])} className="text-emerald-600 font-semibold hover:underline">+ Add Line Item</button>
          </div>
          {lines.map((line, idx) => (
            <div key={idx} className="flex items-center gap-2">
              <select
                value={line.productId}
                onChange={(e) => setLines(lines.map((l, i) => i === idx ? { ...l, productId: e.target.value } : l))}
                className="flex-1 px-2.5 py-2 border border-slate-200 rounded-lg"
              >
                {products.map((p) => <option key={p.id} value={p.id}>{p.name} — ₹{p.sellingPrice} (Stock: {p.stock[activeBranch.id] || 0})</option>)}
              </select>
              <input
                type="number"
                min="1"
                value={line.qty}
                onChange={(e) => setLines(lines.map((l, i) => i === idx ? { ...l, qty: Math.max(1, Number(e.target.value)) } : l))}
                className="w-20 px-2.5 py-2 border border-slate-200 rounded-lg text-center"
              />
              {lines.length > 1 && (
                <button onClick={() => setLines(lines.filter((_, i) => i !== idx))} className="p-2 text-rose-500 hover:bg-rose-50 rounded-lg"><Trash2 className="w-4 h-4" /></button>
              )}
            </div>
          ))}
        </div>

        {eligibleReward && (
          <div className="bg-purple-50 border border-purple-200 rounded-xl p-3 flex items-center gap-2 text-purple-800">
            <Gift className="w-4 h-4 shrink-0" />
            <span><strong>Smart Reward Auto-Applied:</strong> {eligibleReward.discountPct}% off on {eligibleReward.productName} (-{formatINR(rewardDiscount)})</span>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 border-t border-slate-100">
          <div><label className="font-semibold text-slate-600 block mb-1">Extra Discount (₹)</label><input type="number" min="0" value={discount} onChange={(e) => setDiscount(e.target.value)} className="w-full px-3 py-2 border border-slate-200 rounded-lg" /></div>
          <div><label className="font-semibold text-slate-600 block mb-1">Amount Paid Now (₹)</label><input type="number" min="0" max={finalTotal} value={amountPaid} onChange={(e) => setAmountPaid(e.target.value)} className="w-full px-3 py-2 border border-slate-200 rounded-lg" /></div>
          <div>
            <label className="font-semibold text-slate-600 block mb-1">Payment Method</label>
            <select value={paymentMethod} onChange={(e) => setPaymentMethod(e.target.value)} className="w-full px-3 py-2 border border-slate-200 rounded-lg">
              <option>UPI</option><option>Cash</option><option>Card</option><option>Bank Transfer</option>
            </select>
          </div>
        </div>

        <div className="bg-slate-50 rounded-xl p-4 space-y-1 text-right">
          <p>Taxable Subtotal: <strong>{formatINR(subtotal)}</strong></p>
          <p>{isIgst ? `IGST: ${formatINR(totalTax)}` : `CGST: ${formatINR(totalTax / 2)} | SGST: ${formatINR(totalTax / 2)}`}</p>
          {totalDiscount > 0 && <p className="text-purple-700">Discounts: -{formatINR(totalDiscount)}</p>}
          <p className="text-lg font-extrabold text-emerald-700 pt-1">Final Payable: {formatINR(finalTotal)}</p>
        </div>

        <div className="flex flex-wrap justify-end gap-2 pt-2">
          <button onClick={() => handleSave(true)} className="px-4 py-2 rounded-xl border border-slate-300 text-slate-700 font-semibold hover:bg-slate-50">Save as Draft (No Stock Deduction)</button>
          <button onClick={() => handleSave(false)} className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold">Issue Official Invoice</button>
        </div>
      </div>
    </ModalShell>
  );
}

function InvoicePreviewModal({ invoice, business, branch, onClose }) {
  return (
    <ModalShell title={`Tax Invoice Preview — ${invoice.invoiceNo}`} onClose={onClose} wide>
      <div className="space-y-4 text-xs border border-slate-200 rounded-xl p-6 bg-white">
        <div className="flex justify-between items-start border-b border-slate-200 pb-4">
          <div>
            <h2 className="text-lg font-extrabold text-emerald-700">{business.name}</h2>
            <p className="text-slate-600">{branch.address}</p>
            <p className="text-slate-600 font-semibold">GSTIN: {branch.gstin} • Ph: {branch.phone}</p>
          </div>
          <div className="text-right">
            <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-slate-100">{invoice.status === 'Draft' ? 'DRAFT ESTIMATE' : 'TAX INVOICE'}</span>
            <p className="font-bold text-slate-900 text-sm mt-1">{invoice.invoiceNo}</p>
            <p className="text-slate-500">Date: {invoice.date}</p>
          </div>
        </div>
        <div>
          <p className="text-slate-500 uppercase text-[10px] font-bold">Billed To:</p>
          <p className="font-bold text-slate-900 text-sm">{invoice.customerName}</p>
        </div>
        <table className="w-full text-left border-t border-b border-slate-200">
          <thead className="bg-slate-50 text-[10px] uppercase text-slate-500">
            <tr><th className="py-2 px-2">Item</th><th className="py-2 px-2">HSN</th><th className="py-2 px-2 text-center">Qty</th><th className="py-2 px-2 text-right">Rate</th><th className="py-2 px-2 text-center">GST</th><th className="py-2 px-2 text-right">Amount</th></tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {invoice.items.map((it, idx) => (
              <tr key={idx}><td className="py-2 px-2 font-medium">{it.name}</td><td className="py-2 px-2">{it.hsn}</td><td className="py-2 px-2 text-center">{it.qty}</td><td className="py-2 px-2 text-right">{formatINR(it.unitPrice)}</td><td className="py-2 px-2 text-center">{it.gstRate}%</td><td className="py-2 px-2 text-right font-semibold">{formatINR(it.qty * it.unitPrice)}</td></tr>
            ))}
          </tbody>
        </table>
        <div className="flex justify-between items-end pt-2">
          <div>
            <p className="font-semibold text-slate-600">Payment Status: <StatusBadge status={invoice.paymentStatus} /></p>
            <p className="text-[11px] text-slate-400 mt-1">Paid: {formatINR(invoice.amountPaid)} • Balance: {formatINR(Math.max(0, invoice.total - invoice.amountPaid))}</p>
          </div>
          <div className="text-right space-y-1">
            <p>Taxable: {formatINR(invoice.taxableAmount)}</p>
            <p>{invoice.isIgst ? `IGST: ${formatINR(invoice.igst)}` : `CGST: ${formatINR(invoice.cgst)} • SGST: ${formatINR(invoice.sgst)}`}</p>
            {invoice.discount > 0 && <p className="text-purple-700">Discount: -{formatINR(invoice.discount)}</p>}
            <p className="text-base font-extrabold text-slate-900">Grand Total: {formatINR(invoice.total)}</p>
          </div>
        </div>
      </div>
      <div className="flex justify-end gap-2 mt-4">
        <button onClick={() => window.print()} className="flex items-center gap-1.5 bg-slate-900 text-white text-xs font-semibold px-4 py-2 rounded-xl"><Printer className="w-4 h-4" /> Print / Save PDF</button>
      </div>
    </ModalShell>
  );
}

function PaymentModal({ invoice, onClose, onSave }) {
  const remaining = Math.max(0, invoice.total - invoice.amountPaid);
  const [amount, setAmount] = useState(remaining);
  const [method, setMethod] = useState('UPI');
  return (
    <ModalShell title={`Record Payment — ${invoice.invoiceNo}`} onClose={onClose}>
      <div className="space-y-4 text-xs">
        <p className="bg-amber-50 text-amber-900 p-3 rounded-xl">Invoice Total: <strong>{formatINR(invoice.total)}</strong> • Remaining Balance: <strong>{formatINR(remaining)}</strong></p>
        <div><label className="font-semibold block mb-1">Amount Received (₹)</label><input type="number" min="1" max={remaining} value={amount} onChange={(e) => setAmount(Number(e.target.value))} className="w-full px-3 py-2 border border-slate-200 rounded-lg" /></div>
        <div><label className="font-semibold block mb-1">Payment Method</label><select value={method} onChange={(e) => setMethod(e.target.value)} className="w-full px-3 py-2 border border-slate-200 rounded-lg"><option>UPI</option><option>Cash</option><option>Card</option><option>Bank Transfer</option></select></div>
        <p className="text-[11px] text-slate-400">Note: Recording a payment logs it in SmartBill's ledger locally and does not initiate a bank/gateway transfer.</p>
        <button onClick={() => onSave(amount, method)} className="w-full bg-emerald-600 text-white font-bold py-2.5 rounded-xl">Save Payment</button>
      </div>
    </ModalShell>
  );
}

function CustomerLedgerModal({ customer, invoices, onClose, onRecordPayment }) {
  return (
    <ModalShell title={`Customer Ledger — ${customer.name}`} onClose={onClose} wide>
      <div className="space-y-4 text-xs">
        <div className="grid grid-cols-3 gap-3 bg-slate-50 p-3 rounded-xl text-center">
          <div><p className="text-slate-400">Total Purchases</p><p className="font-bold text-sm">{formatINR(customer.totalPurchases)}</p></div>
          <div><p className="text-slate-400">Total Paid</p><p className="font-bold text-sm text-emerald-700">{formatINR(customer.totalPaid)}</p></div>
          <div><p className="text-slate-400">Outstanding</p><p className="font-bold text-sm text-rose-600">{formatINR(Math.max(0, customer.totalPurchases - customer.totalPaid))}</p></div>
        </div>
        <table className="w-full text-left">
          <thead className="bg-slate-50 text-[10px] uppercase text-slate-500"><tr><th className="py-2 px-3">Invoice</th><th className="py-2 px-3">Date</th><th className="py-2 px-3 text-right">Total</th><th className="py-2 px-3 text-right">Paid</th><th className="py-2 px-3 text-center">Status</th><th className="py-2 px-3"></th></tr></thead>
          <tbody className="divide-y divide-slate-100">
            {invoices.map((i) => (
              <tr key={i.id}><td className="py-2 px-3 font-semibold">{i.invoiceNo}</td><td className="py-2 px-3">{i.date}</td><td className="py-2 px-3 text-right">{formatINR(i.total)}</td><td className="py-2 px-3 text-right">{formatINR(i.amountPaid)}</td><td className="py-2 px-3 text-center"><StatusBadge status={i.paymentStatus} /></td><td className="py-2 px-3 text-right">{i.status === 'Issued' && i.paymentStatus !== 'Paid' && <button onClick={() => onRecordPayment(i)} className="text-emerald-600 font-semibold">Pay</button>}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </ModalShell>
  );
}

function ProductModal({ product, activeBranchId, onClose, onSave }) {
  const [form, setForm] = useState(product || { name: '', sku: 'NEW-001', barcode: '890123499999', category: 'Groceries', sellingPrice: 100, purchasePrice: 80, gstRate: 5, hsn: '1006', unit: 'pack', stock: { [activeBranchId]: 10 }, minStock: 5 });
  return (
    <ModalShell title={product ? 'Edit Product' : 'Add New Product'} onClose={onClose}>
      <div className="grid grid-cols-2 gap-3 text-xs">
        <div className="col-span-2"><label className="font-semibold block mb-1">Product Name</label><input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full px-3 py-2 border border-slate-200 rounded-lg" /></div>
        <div><label className="font-semibold block mb-1">SKU</label><input value={form.sku} onChange={(e) => setForm({ ...form, sku: e.target.value })} className="w-full px-3 py-2 border border-slate-200 rounded-lg" /></div>
        <div><label className="font-semibold block mb-1">Category</label><select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="w-full px-3 py-2 border border-slate-200 rounded-lg">{CATEGORIES.map((c) => <option key={c}>{c}</option>)}</select></div>
        <div><label className="font-semibold block mb-1">Selling Price (₹)</label><input type="number" value={form.sellingPrice} onChange={(e) => setForm({ ...form, sellingPrice: Number(e.target.value) })} className="w-full px-3 py-2 border border-slate-200 rounded-lg" /></div>
        <div><label className="font-semibold block mb-1">Purchase Price (₹)</label><input type="number" value={form.purchasePrice} onChange={(e) => setForm({ ...form, purchasePrice: Number(e.target.value) })} className="w-full px-3 py-2 border border-slate-200 rounded-lg" /></div>
        <div><label className="font-semibold block mb-1">GST Rate (%)</label><select value={form.gstRate} onChange={(e) => setForm({ ...form, gstRate: Number(e.target.value) })} className="w-full px-3 py-2 border border-slate-200 rounded-lg"><option value={0}>0%</option><option value={5}>5%</option><option value={12}>12%</option><option value={18}>18%</option></select></div>
        <div><label className="font-semibold block mb-1">Min Stock Level</label><input type="number" value={form.minStock} onChange={(e) => setForm({ ...form, minStock: Number(e.target.value) })} className="w-full px-3 py-2 border border-slate-200 rounded-lg" /></div>
        <button onClick={() => onSave(form)} className="col-span-2 bg-emerald-600 text-white font-bold py-2.5 rounded-xl mt-2">Save Product</button>
      </div>
    </ModalShell>
  );
}

function StockAdjustModal({ product, branch, onClose, onSave }) {
  const [qty, setQty] = useState(10);
  const [reason, setReason] = useState('Manual Restock');
  return (
    <ModalShell title={`Adjust Stock — ${product.name}`} onClose={onClose}>
      <div className="space-y-3 text-xs">
        <p className="text-slate-600">Branch: <strong>{branch.name}</strong> • Current Stock: <strong>{product.stock[branch.id] || 0} {product.unit}</strong></p>
        <div><label className="font-semibold block mb-1">Quantity Change (+ to add, - to deduct)</label><input type="number" value={qty} onChange={(e) => setQty(Number(e.target.value))} className="w-full px-3 py-2 border border-slate-200 rounded-lg" /></div>
        <div><label className="font-semibold block mb-1">Reason (Audit Trail)</label><input value={reason} onChange={(e) => setReason(e.target.value)} className="w-full px-3 py-2 border border-slate-200 rounded-lg" /></div>
        <button onClick={() => onSave(qty, reason)} className="w-full bg-emerald-600 text-white font-bold py-2.5 rounded-xl">Confirm Stock Adjustment</button>
      </div>
    </ModalShell>
  );
}

function StockTransferModal({ products, branches, onClose, onTransfer }) {
  const [prodId, setProdId] = useState(products[0]?.id || '');
  const [fromBr, setFromBr] = useState(branches[0]?.id || '');
  const [toBr, setToBr] = useState(branches[1]?.id || branches[0]?.id || '');
  const [qty, setQty] = useState(5);
  return (
    <ModalShell title="Branch-to-Branch Stock Transfer" onClose={onClose}>
      <div className="space-y-3 text-xs">
        <div><label className="font-semibold block mb-1">Product</label><select value={prodId} onChange={(e) => setProdId(e.target.value)} className="w-full px-3 py-2 border border-slate-200 rounded-lg">{products.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}</select></div>
        <div className="grid grid-cols-2 gap-3">
          <div><label className="font-semibold block mb-1">From Branch</label><select value={fromBr} onChange={(e) => setFromBr(e.target.value)} className="w-full px-3 py-2 border border-slate-200 rounded-lg">{branches.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}</select></div>
          <div><label className="font-semibold block mb-1">To Branch</label><select value={toBr} onChange={(e) => setToBr(e.target.value)} className="w-full px-3 py-2 border border-slate-200 rounded-lg">{branches.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}</select></div>
        </div>
        <div><label className="font-semibold block mb-1">Quantity to Transfer</label><input type="number" min="1" value={qty} onChange={(e) => setQty(Number(e.target.value))} className="w-full px-3 py-2 border border-slate-200 rounded-lg" /></div>
        <button onClick={() => onTransfer(prodId, fromBr, toBr, qty)} className="w-full bg-slate-900 text-white font-bold py-2.5 rounded-xl">Execute Transfer</button>
      </div>
    </ModalShell>
  );
}

function NewPurchaseModal({ suppliers, products, activeBranch, onClose, onSave }) {
  const [supId, setSupId] = useState(suppliers[0]?.id || '');
  const [prodId, setProdId] = useState(products[0]?.id || '');
  const [qty, setQty] = useState(10);
  const [cost, setCost] = useState(products[0]?.purchasePrice || 0);
  return (
    <ModalShell title={`Record Purchase — ${activeBranch.name}`} onClose={onClose}>
      <div className="space-y-3 text-xs">
        <div><label className="font-semibold block mb-1">Supplier</label><select value={supId} onChange={(e) => setSupId(e.target.value)} className="w-full px-3 py-2 border border-slate-200 rounded-lg">{suppliers.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}</select></div>
        <div><label className="font-semibold block mb-1">Product</label><select value={prodId} onChange={(e) => { setProdId(e.target.value); setCost(products.find((p) => p.id === e.target.value)?.purchasePrice || 0); }} className="w-full px-3 py-2 border border-slate-200 rounded-lg">{products.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}</select></div>
        <div className="grid grid-cols-2 gap-3">
          <div><label className="font-semibold block mb-1">Quantity</label><input type="number" min="1" value={qty} onChange={(e) => setQty(Number(e.target.value))} className="w-full px-3 py-2 border border-slate-200 rounded-lg" /></div>
          <div><label className="font-semibold block mb-1">Unit Cost (₹)</label><input type="number" value={cost} onChange={(e) => setCost(Number(e.target.value))} className="w-full px-3 py-2 border border-slate-200 rounded-lg" /></div>
        </div>
        <p className="text-right font-bold text-sm">Total Purchase: {formatINR(qty * cost)}</p>
        <button onClick={() => onSave(supId, prodId, qty, cost)} className="w-full bg-emerald-600 text-white font-bold py-2.5 rounded-xl">Save Purchase & Add Stock</button>
      </div>
    </ModalShell>
  );
}

function SimpleExpenseModal({ onClose, onSave }) {
  const [form, setForm] = useState({ date: todayStr, category: 'Electricity', amount: 1500, description: '', ref: 'EXP-01' });
  return (
    <ModalShell title="Record Business Expense" onClose={onClose}>
      <div className="space-y-3 text-xs">
        <div><label className="font-semibold block mb-1">Category</label><select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="w-full px-3 py-2 border border-slate-200 rounded-lg"><option>Rent</option><option>Electricity</option><option>Internet</option><option>Transport</option><option>Staff Salaries</option><option>Maintenance</option><option>Packaging</option><option>Other</option></select></div>
        <div><label className="font-semibold block mb-1">Amount (₹)</label><input type="number" value={form.amount} onChange={(e) => setForm({ ...form, amount: Number(e.target.value) })} className="w-full px-3 py-2 border border-slate-200 rounded-lg" /></div>
        <div><label className="font-semibold block mb-1">Description</label><input value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="w-full px-3 py-2 border border-slate-200 rounded-lg" /></div>
        <button onClick={() => onSave(form)} className="w-full bg-emerald-600 text-white font-bold py-2.5 rounded-xl">Save Expense</button>
      </div>
    </ModalShell>
  );
}

function SimpleCustomerModal({ onClose, onSave }) {
  const [form, setForm] = useState({ name: '', phone: '', email: '', address: '', gstin: '' });
  return (
    <ModalShell title="Add Customer" onClose={onClose}>
      <div className="space-y-3 text-xs">
        <div><label className="font-semibold block mb-1">Name</label><input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full px-3 py-2 border border-slate-200 rounded-lg" /></div>
        <div><label className="font-semibold block mb-1">Mobile Number</label><input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full px-3 py-2 border border-slate-200 rounded-lg" /></div>
        <div><label className="font-semibold block mb-1">Address</label><input value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} className="w-full px-3 py-2 border border-slate-200 rounded-lg" /></div>
        <button onClick={() => onSave(form)} className="w-full bg-emerald-600 text-white font-bold py-2.5 rounded-xl">Save Customer</button>
      </div>
    </ModalShell>
  );
}

function SimpleStaffModal({ branches, onClose, onSave }) {
  const [form, setForm] = useState({ name: '', email: '', role: 'Billing Staff', branch: branches[0]?.name || 'Main Branch' });
  return (
    <ModalShell title="Invite Staff Member" onClose={onClose}>
      <div className="space-y-3 text-xs">
        <div><label className="font-semibold block mb-1">Full Name</label><input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full px-3 py-2 border border-slate-200 rounded-lg" /></div>
        <div><label className="font-semibold block mb-1">Email</label><input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full px-3 py-2 border border-slate-200 rounded-lg" /></div>
        <div><label className="font-semibold block mb-1">Role (RBAC)</label><select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} className="w-full px-3 py-2 border border-slate-200 rounded-lg"><option>Manager</option><option>Billing Staff</option><option>Accountant/CA</option></select></div>
        <div><label className="font-semibold block mb-1">Branch Access</label><select value={form.branch} onChange={(e) => setForm({ ...form, branch: e.target.value })} className="w-full px-3 py-2 border border-slate-200 rounded-lg"><option>All Branches</option>{branches.map((b) => <option key={b.id}>{b.name}</option>)}</select></div>
        <button onClick={() => onSave(form)} className="w-full bg-emerald-600 text-white font-bold py-2.5 rounded-xl">Send Invitation</button>
      </div>
    </ModalShell>
  );
}

function SimpleBranchModal({ onClose, onSave }) {
  const [form, setForm] = useState({ name: '', address: '', gstin: '33AABCA1234F1Z5', manager: 'Rajesh Kumar' });
  return (
    <ModalShell title="Add New Branch" onClose={onClose}>
      <div className="space-y-3 text-xs">
        <div><label className="font-semibold block mb-1">Branch Name</label><input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="e.g., Velachery Branch" className="w-full px-3 py-2 border border-slate-200 rounded-lg" /></div>
        <div><label className="font-semibold block mb-1">Address</label><input value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} className="w-full px-3 py-2 border border-slate-200 rounded-lg" /></div>
        <div><label className="font-semibold block mb-1">Branch GSTIN</label><input value={form.gstin} onChange={(e) => setForm({ ...form, gstin: e.target.value })} className="w-full px-3 py-2 border border-slate-200 rounded-lg" /></div>
        <button onClick={() => onSave(form)} className="w-full bg-emerald-600 text-white font-bold py-2.5 rounded-xl">Create Branch</button>
      </div>
    </ModalShell>
  );
}

function SimpleRewardModal({ products, onClose, onSave }) {
  const [form, setForm] = useState({ productId: products[0]?.id || '', minQty: 3, discountPct: 10 });
  return (
    <ModalShell title="Create Smart Reward Rule" onClose={onClose}>
      <div className="space-y-3 text-xs">
        <div><label className="font-semibold block mb-1">Eligible Product</label><select value={form.productId} onChange={(e) => setForm({ ...form, productId: e.target.value })} className="w-full px-3 py-2 border border-slate-200 rounded-lg">{products.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}</select></div>
        <div className="grid grid-cols-2 gap-3">
          <div><label className="font-semibold block mb-1">Min Qty</label><input type="number" min="1" value={form.minQty} onChange={(e) => setForm({ ...form, minQty: Number(e.target.value) })} className="w-full px-3 py-2 border border-slate-200 rounded-lg" /></div>
          <div><label className="font-semibold block mb-1">Discount (%)</label><input type="number" min="1" max="50" value={form.discountPct} onChange={(e) => setForm({ ...form, discountPct: Number(e.target.value) })} className="w-full px-3 py-2 border border-slate-200 rounded-lg" /></div>
        </div>
        <button onClick={() => onSave(form)} className="w-full bg-emerald-600 text-white font-bold py-2.5 rounded-xl">Create Rule</button>
      </div>
    </ModalShell>
  );
}

// =====================================================================
// SUBSCRIPTION CHECKOUT MODAL (Razorpay-style Test Mode: UPI/Card/NetBanking)
// =====================================================================
function SubscriptionCheckoutModal({ plan, cycle, business, onClose, onSuccess }) {
  const [method, setMethod] = useState('UPI');
  const [upiId, setUpiId] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [bank, setBank] = useState('HDFC Bank');
  const [processing, setProcessing] = useState(false);
  const [payError, setPayError] = useState('');

  // Replace with your real business UPI ID for live QR payments
  const merchantUpiId = 'smartbill@okaxis';
  const monthlyRate = cycle === 'annual' ? plan.annual : plan.monthly;
  const baseAmount = cycle === 'annual' ? monthlyRate * 12 : monthlyRate;
  const gstAmount = Math.round(baseAmount * 0.18);
  const totalPayable = baseAmount + gstAmount;

  const upiDeepLink = `upi://pay?pa=${encodeURIComponent(merchantUpiId)}&pn=${encodeURIComponent('SmartBill')}&am=${totalPayable}&cu=INR&tn=${encodeURIComponent(`${plan.name} ${cycle} plan`)}`;

  const handleRazorpayLive = () => {
    setPayError('');
    if (!window.Razorpay) {
      setPayError('Razorpay SDK not loaded. Add <script src="https://checkout.razorpay.com/v1/checkout.js"></script> to index.html and replace RAZORPAY_KEY_ID.');
      return false;
    }
    const rzp = new window.Razorpay({
      key: RAZORPAY_KEY_ID,
      amount: totalPayable * 100, // paise
      currency: 'INR',
      name: 'SmartBill',
      description: `${plan.name} Plan (${cycle})`,
      prefill: {
        name: business.owner || business.name || '',
        email: business.email || '',
        contact: business.phone || ''
      },
      theme: { color: '#059669' },
      handler: (response) => {
        onSuccess({
          plan,
          cycle,
          method: 'Razorpay',
          totalPaid: totalPayable,
          paymentId: response.razorpay_payment_id
        });
      }
    });
    rzp.open();
    return true;
  };

  const handlePay = (e) => {
    e.preventDefault();
    setPayError('');

    // If a real Razorpay key is configured and SDK is loaded, launch official Razorpay Checkout
    if (RAZORPAY_KEY_ID && !RAZORPAY_KEY_ID.includes('DemoKey') && window.Razorpay) {
      handleRazorpayLive();
      return;
    }

    if (method === 'UPI' && upiId.trim() && !upiId.trim().includes('@')) {
      setPayError('Please enter a valid UPI ID (e.g., name@okaxis or name@ybl), or scan the QR code above.');
      return;
    }
    if (method === 'Card' && cardNumber.replace(/\s/g, '').length < 12) {
      setPayError('Please enter a valid card number.');
      return;
    }

    setProcessing(true);
    setTimeout(() => {
      const paymentId = `pay_${Math.random().toString(36).slice(2, 12).toUpperCase()}`;
      setProcessing(false);
      onSuccess({
        plan,
        cycle,
        method,
        totalPaid: totalPayable,
        paymentId
      });
    }, 1200);
  };

  return (
    <ModalShell title={`Complete Subscription — ${plan.name} Plan`} onClose={onClose}>
      <form onSubmit={handlePay} className="space-y-4 text-xs">
        <div className="bg-slate-900 text-white rounded-2xl p-4 flex items-center justify-between">
          <div>
            <p className="text-[10px] uppercase tracking-wider text-emerald-400 font-bold">
              {cycle === 'annual' ? 'Annual Plan (Save 20%)' : 'Monthly Plan'}
            </p>
            <p className="text-sm font-bold mt-0.5">{business.name || 'SmartBill Account'}</p>
            <p className="text-[11px] text-slate-400">Gateway Key: {RAZORPAY_KEY_ID}</p>
          </div>
          <div className="text-right">
            <p className="text-[10px] text-slate-400">Total Payable (incl. 18% GST)</p>
            <p className="text-xl font-extrabold text-emerald-400">{formatINR(totalPayable)}</p>
          </div>
        </div>

        <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 space-y-1">
          <div className="flex justify-between text-slate-600">
            <span>{plan.name} ({cycle === 'annual' ? '12 months' : '1 month'})</span>
            <span className="font-semibold text-slate-900">{formatINR(baseAmount)}</span>
          </div>
          <div className="flex justify-between text-slate-600">
            <span>GST (18%)</span>
            <span className="font-semibold text-slate-900">{formatINR(gstAmount)}</span>
          </div>
        </div>

        <div className="flex gap-2">
          {['UPI', 'Card', 'NetBanking'].map((m) => (
            <button
              type="button"
              key={m}
              onClick={() => { setMethod(m); setPayError(''); }}
              className={`flex-1 py-2 rounded-xl font-bold border transition ${
                method === m
                  ? 'bg-emerald-600 text-white border-emerald-600'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
              }`}
            >
              {m}
            </button>
          ))}
        </div>

        {method === 'UPI' && (
          <div className="space-y-3">
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 flex flex-col items-center text-center">
              <p className="text-[11px] font-bold text-slate-700 mb-2">Scan with GPay, PhonePe, Paytm or BHIM</p>
              <img
                src={`https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=${encodeURIComponent(upiDeepLink)}`}
                alt="UPI Payment QR Code"
                className="w-40 h-40 rounded-xl border border-slate-200 bg-white p-1.5"
              />
              <p className="text-[11px] text-slate-500 mt-2">
                UPI ID: <strong className="text-slate-900">{merchantUpiId}</strong> • Amount: <strong className="text-emerald-700">{formatINR(totalPayable)}</strong>
              </p>
            </div>
            <div>
              <label className="font-semibold text-slate-700 block mb-1">Or enter your UPI ID (Optional)</label>
              <input
                type="text"
                value={upiId}
                onChange={(e) => setUpiId(e.target.value)}
                placeholder="yourname@okaxis"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
          </div>
        )}

        {method === 'Card' && (
          <div className="space-y-3">
            <div>
              <label className="font-semibold text-slate-700 block mb-1">Card Number</label>
              <input
                type="text"
                maxLength={19}
                value={cardNumber}
                onChange={(e) => setCardNumber(e.target.value.replace(/[^\d\s]/g, ''))}
                placeholder="4111 1111 1111 1111"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="font-semibold text-slate-700 block mb-1">Expiry (MM/YY)</label>
                <input
                  type="text"
                  maxLength={5}
                  value={cardExpiry}
                  onChange={(e) => setCardExpiry(e.target.value)}
                  placeholder="12/28"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
              <div>
                <label className="font-semibold text-slate-700 block mb-1">CVV</label>
                <input
                  type="password"
                  maxLength={4}
                  value={cardCvv}
                  onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, ''))}
                  placeholder="123"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
            </div>
          </div>
        )}

        {method === 'NetBanking' && (
          <div>
            <label className="font-semibold text-slate-700 block mb-1">Select Bank (Direct NetBanking via Razorpay)</label>
            <select
              value={bank}
              onChange={(e) => setBank(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              <option>HDFC Bank</option>
              <option>ICICI Bank</option>
              <option>State Bank of India (SBI)</option>
              <option>Axis Bank</option>
              <option>Kotak Mahindra Bank</option>
            </select>
          </div>
        )}

        {payError && (
          <div className="p-2.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 font-medium flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <span>{payError}</span>
          </div>
        )}

        <button
          type="submit"
          disabled={processing}
          className="w-full bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white font-bold py-3 rounded-xl text-sm shadow-sm transition flex items-center justify-center gap-2"
        >
          <CreditCard className="w-4 h-4" />
          {processing ? 'Processing Payment...' : `Pay ${formatINR(totalPayable)} Now`}
        </button>

        <p className="text-[10px] text-center text-slate-400">
          For real money charges: create a free account at <strong>razorpay.com</strong>, add their checkout script to <code>index.html</code>, and replace <code>RAZORPAY_KEY_ID</code> with your real Key ID.
        </p>
      </form>
    </ModalShell>
  );
}