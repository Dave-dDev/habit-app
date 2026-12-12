// Subscription categories and related data

export const subscriptionCategories = [
  'Entertainment',
  'Productivity',
  'Fitness',
  'Wellness',
  'Food',
  'News',
  'Education',
  'Security',
  'Technology',
  'Professional',
  'Other'
];

export const billingCycles = [
  { value: 'weekly', label: 'Weekly', multiplier: 52 },
  { value: 'monthly', label: 'Monthly', multiplier: 12 },
  { value: 'quarterly', label: 'Quarterly', multiplier: 4 },
  { value: 'yearly', label: 'Yearly', multiplier: 1 }
];

export const statusOptions = [
  { value: 'active', label: 'Active', color: '#10B981' },
  { value: 'paused', label: 'Paused', color: '#F59E0B' },
  { value: 'cancelled', label: 'Cancelled', color: '#EF4444' }
];

export const currencies = [
  { value: 'USD', symbol: '$' },
  { value: 'EUR', symbol: '€' },
  { value: 'GBP', symbol: '£' },
  { value: 'CAD', symbol: 'C$' },
  { value: 'AUD', symbol: 'A$' },
  { value: 'JPY', symbol: '¥' }
];

// Get currency symbol
export const getCurrencySymbol = (currency) => {
  const found = currencies.find(c => c.value === currency);
  return found ? found.symbol : '$';
};

// Calculate monthly cost from amount and billing cycle
export const calculateMonthlyCost = (amount, billingCycle) => {
  const cycle = billingCycles.find(c => c.value === billingCycle);
  if (!cycle) return amount;
  return (amount * cycle.multiplier) / 12;
};

// Calculate yearly cost from amount and billing cycle
export const calculateYearlyCost = (amount, billingCycle) => {
  const cycle = billingCycles.find(c => c.value === billingCycle);
  if (!cycle) return amount * 12;
  return amount * cycle.multiplier;
};

// Format currency
export const formatCurrency = (amount, currency = 'USD') => {
  const symbol = getCurrencySymbol(currency);
  return `${symbol}${amount.toFixed(2)}`;
};

// Generate next billing date based on cycle
export const calculateNextBillingDate = (startDate, billingCycle) => {
  const date = new Date(startDate);
  
  switch (billingCycle) {
    case 'weekly':
      date.setDate(date.getDate() + 7);
      break;
    case 'monthly':
      date.setMonth(date.getMonth() + 1);
      break;
    case 'quarterly':
      date.setMonth(date.getMonth() + 3);
      break;
    case 'yearly':
      date.setFullYear(date.getFullYear() + 1);
      break;
    default:
      date.setMonth(date.getMonth() + 1);
  }
  
  return date;
};
