import { supabase } from './supabaseClient';

/**
 * SmartBill — Supabase Cloud Sync Helper
 * Reads & writes your shop data to Supabase while falling back cleanly
 * when offline or not yet signed in with Supabase Auth.
 */

// 1. Check if a user session is active in Supabase Auth
export async function getActiveShop(userId) {
  if (!userId) return null;
  const { data, error } = await supabase
    .from('shops')
    .select('*')
    .eq('owner_id', userId)
    .maybeSingle();
  if (error) console.warn('getActiveShop error:', error.message);
  return data;
}

// 2. Load all shop tables from Supabase in parallel
export async function fetchShopData(shopId) {
  if (!shopId) return null;
  const [products, customers, invoices, payments, purchases, expenses, staff] =
    await Promise.all([
      supabase.from('products').select('*').eq('shop_id', shopId).order('created_at', { ascending: false }),
      supabase.from('customers').select('*').eq('shop_id', shopId).order('created_at', { ascending: false }),
      supabase.from('invoices').select('*').eq('shop_id', shopId).order('created_at', { ascending: false }),
      supabase.from('payments').select('*').eq('shop_id', shopId).order('created_at', { ascending: false }),
      supabase.from('purchases').select('*').eq('shop_id', shopId).order('created_at', { ascending: false }),
      supabase.from('expenses').select('*').eq('shop_id', shopId).order('created_at', { ascending: false }),
      supabase.from('staff').select('*').eq('shop_id', shopId).order('created_at', { ascending: false }),
    ]);

  return {
    products: products.data || [],
    customers: customers.data || [],
    invoices: invoices.data || [],
    payments: payments.data || [],
    purchases: purchases.data || [],
    expenses: expenses.data || [],
    staff: staff.data || [],
  };
}

// 3. Upsert a Product
export async function syncProduct(shopId, product) {
  if (!shopId) return;
  const { error } = await supabase.from('products').upsert({
    id: product.id?.includes('-') && product.id.length > 20 ? product.id : undefined,
    shop_id: shopId,
    name: product.name,
    barcode: product.barcode,
    category: product.category || 'Essentials',
    unit_type: product.unitType || 'unit',
    price: Number(product.price) || 0,
    gst: Number(product.gst) || 0,
    stock: Number(product.stock) || 0,
  });
  if (error) console.warn('syncProduct error:', error.message);
}

// 4. Upsert a Customer (with repeat-purchase history JSONB for 20% discount)
export async function syncCustomer(shopId, customer) {
  if (!shopId) return;
  const { error } = await supabase.from('customers').upsert({
    id: customer.id?.includes('-') && customer.id.length > 20 ? customer.id : undefined,
    shop_id: shopId,
    name: customer.name,
    phone: customer.phone || '',
    total_spend: Number(customer.totalSpend) || 0,
    pending_due: Number(customer.pendingDue) || 0,
    purchase_history: customer.purchaseHistory || {},
  });
  if (error) console.warn('syncCustomer error:', error.message);
}

// 5. Save an Invoice & its Payment log
export async function syncInvoice(shopId, invoice) {
  if (!shopId) return;
  const { error } = await supabase.from('invoices').upsert({
    id: invoice.id,
    shop_id: shopId,
    customer_name: invoice.customerName || 'Walk-in Customer',
    invoice_date: invoice.date,
    invoice_time: invoice.time,
    subtotal: Number(invoice.subtotal) || 0,
    discount_total: Number(invoice.discountTotal) || 0,
    gst_total: Number(invoice.gstTotal) || 0,
    grand_total: Number(invoice.grandTotal) || 0,
    amount_paid: Number(invoice.amountPaid) || 0,
    change_returned: Number(invoice.changeReturned) || 0,
    pending_due: Number(invoice.pendingDue) || 0,
    payment_mode: invoice.paymentMode || 'Cash',
    upi_id: invoice.upiId || null,
    upi_ref: invoice.upiRef || null,
    card_holder: invoice.cardHolder || null,
    card_last4: invoice.cardLast4 || null,
    card_brand: invoice.cardBrand || null,
    status: invoice.status || 'Paid',
  });
  if (error) console.warn('syncInvoice error:', error.message);
}

// 6. Save a Payment Entry
export async function syncPayment(shopId, payment) {
  if (!shopId) return;
  const { error } = await supabase.from('payments').insert({
    shop_id: shopId,
    invoice_id: payment.invoiceId,
    customer_name: payment.customerName,
    payment_date: payment.date,
    amount: Number(payment.amount) || 0,
    mode: payment.mode || 'Cash',
    note: payment.note || '',
  });
  if (error) console.warn('syncPayment error:', error.message);
}

// 7. Save an Expense
export async function syncExpense(shopId, expense) {
  if (!shopId) return;
  const { error } = await supabase.from('expenses').insert({
    shop_id: shopId,
    category: expense.category,
    amount: Number(expense.amount) || 0,
    note: expense.note || '',
    expense_date: expense.date,
  });
  if (error) console.warn('syncExpense error:', error.message);
}

// 8. Save a Purchase
export async function syncPurchase(shopId, purchase) {
  if (!shopId) return;
  const { error } = await supabase.from('purchases').insert({
    shop_id: shopId,
    supplier: purchase.supplier,
    product_name: purchase.productName,
    qty: String(purchase.qty),
    cost: Number(purchase.cost) || 0,
    purchase_date: purchase.date,
  });
  if (error) console.warn('syncPurchase error:', error.message);
}