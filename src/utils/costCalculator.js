// Cost calculation utilities for subscriptions

import { 
  calculateMonthlyCost, 
  calculateYearlyCost, 
  formatCurrency,
  billingCycles 
} from '../data/subscriptionData';

/**
 * Calculate monthly cost for a subscription
 */
export const getMonthlyCost = (subscription) => {
  return calculateMonthlyCost(subscription.amount, subscription.billingCycle);
};

/**
 * Calculate yearly cost for a subscription
 */
export const getYearlyCost = (subscription) => {
  return calculateYearlyCost(subscription.amount, subscription.billingCycle);
};

/**
 * Calculate total monthly cost for multiple subscriptions
 */
export const getTotalMonthlyCost = (subscriptions) => {
  return subscriptions
    .filter(s => s.status === 'active')
    .reduce((total, sub) => total + getMonthlyCost(sub), 0);
};

/**
 * Calculate total yearly cost for multiple subscriptions
 */
export const getTotalYearlyCost = (subscriptions) => {
  return subscriptions
    .filter(s => s.status === 'active')
    .reduce((total, sub) => total + getYearlyCost(sub), 0);
};

/**
 * Get cost breakdown by category
 */
export const getCategoryBreakdown = (subscriptions) => {
  const breakdown = {};
  
  subscriptions
    .filter(s => s.status === 'active')
    .forEach(sub => {
      const category = sub.category || 'Other';
      const monthlyCost = getMonthlyCost(sub);
      
      if (!breakdown[category]) {
        breakdown[category] = {
          category,
          monthlyCost: 0,
          yearlyCost: 0,
          count: 0,
          subscriptions: []
        };
      }
      
      breakdown[category].monthlyCost += monthlyCost;
      breakdown[category].yearlyCost += getYearlyCost(sub);
      breakdown[category].count += 1;
      breakdown[category].subscriptions.push(sub);
    });
  
  // Convert to array and sort by cost
  return Object.values(breakdown).sort((a, b) => b.monthlyCost - a.monthlyCost);
};

/**
 * Get spending trend data for charts
 */
export const getSpendingTrend = (subscriptions, months = 6) => {
  const trend = [];
  const today = new Date();
  
  for (let i = months - 1; i >= 0; i--) {
    const monthDate = new Date(today.getFullYear(), today.getMonth() - i, 1);
    const monthName = monthDate.toLocaleDateString('en-US', { month: 'short', year: '2-digit' });
    
    // Calculate what was active in that month
    const monthCost = subscriptions
      .filter(s => {
        if (s.status !== 'active') return false;
        // Check if subscription existed at that time
        const createdAt = new Date(s.createdAt);
        return createdAt <= monthDate;
      })
      .reduce((total, sub) => total + getMonthlyCost(sub), 0);
    
    trend.push({
      month: monthName,
      cost: monthCost
    });
  }
  
  return trend;
};

/**
 * Get potential savings from cancelled subscriptions
 */
export const getPotentialSavings = (subscriptions) => {
  return subscriptions
    .filter(s => s.status === 'cancelled')
    .reduce((total, sub) => total + getMonthlyCost(sub), 0);
};

/**
 * Identify highest cost subscriptions
 */
export const getHighestCostSubscriptions = (subscriptions, limit = 5) => {
  return subscriptions
    .filter(s => s.status === 'active')
    .map(sub => ({
      ...sub,
      monthlyCost: getMonthlyCost(sub),
      yearlyCost: getYearlyCost(sub)
    }))
    .sort((a, b) => b.monthlyCost - a.monthlyCost)
    .slice(0, limit);
};

/**
 * Get subscriptions that could be cancelled (low usage indicators)
 * This is a heuristic - in a real app, you'd track actual usage
 */
export const getSuggestedCancellations = (subscriptions) => {
  return subscriptions
    .filter(s => s.status === 'active')
    .filter(s => {
      // Heuristics for suggesting cancellation:
      // 1. Auto-detected but never manually confirmed (could be false positive)
      // 2. High cost
      // 3. No notes added (user not engaged)
      const monthlyCost = getMonthlyCost(s);
      return s.autoDetected && monthlyCost > 10 && !s.notes;
    })
    .sort((a, b) => getMonthlyCost(b) - getMonthlyCost(a));
};

/**
 * Format cost with currency
 */
export const formatCost = (amount, currency = 'USD') => {
  return formatCurrency(amount, currency);
};

/**
 * Get billing cycle multiplier
 */
export const getBillingMultiplier = (billingCycle) => {
  const cycle = billingCycles.find(c => c.value === billingCycle);
  return cycle ? cycle.multiplier : 12;
};

/**
 * Calculate cost comparison (before vs after cancellations)
 */
export const calculateSavingsScenario = (subscriptions, toCancelIds) => {
  const currentMonthly = getTotalMonthlyCost(subscriptions);
  
  const cancelledSubscriptions = subscriptions.filter(s => toCancelIds.includes(s.id));
  const savingsMonthly = cancelledSubscriptions.reduce((total, sub) => total + getMonthlyCost(sub), 0);
  
  return {
    currentMonthly,
    afterCancellation: currentMonthly - savingsMonthly,
    savingsMonthly,
    savingsYearly: savingsMonthly * 12,
    cancelledCount: cancelledSubscriptions.length
  };
};
