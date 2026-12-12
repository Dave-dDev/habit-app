import React, { createContext, useContext, useState, useEffect } from 'react';
import { saveToStorage, getFromStorage } from '../utils/storageUtils';
import { calculateNextBillingDate } from '../data/subscriptionData';

const SubscriptionContext = createContext();

export const useSubscriptions = () => {
  const context = useContext(SubscriptionContext);
  if (!context) {
    throw new Error('useSubscriptions must be used within SubscriptionProvider');
  }
  return context;
};

export const SubscriptionProvider = ({ children }) => {
  const [subscriptions, setSubscriptions] = useState([]);
  const [loading, setLoading] = useState(true);

  // Load subscriptions from localStorage on mount
  useEffect(() => {
    const savedSubscriptions = getFromStorage('subscriptions');
    if (savedSubscriptions && Array.isArray(savedSubscriptions)) {
      setSubscriptions(savedSubscriptions);
    }
    setLoading(false);
  }, []);

  // Save subscriptions to localStorage whenever they change
  useEffect(() => {
    if (!loading) {
      saveToStorage('subscriptions', subscriptions);
    }
  }, [subscriptions, loading]);

  // Add a new subscription
  const addSubscription = (subscriptionData) => {
    const newSubscription = {
      id: Date.now().toString(),
      name: subscriptionData.name,
      service: subscriptionData.service || subscriptionData.name,
      amount: parseFloat(subscriptionData.amount),
      currency: subscriptionData.currency || 'USD',
      billingCycle: subscriptionData.billingCycle || 'monthly',
      nextBillingDate: subscriptionData.nextBillingDate 
        ? new Date(subscriptionData.nextBillingDate).toISOString()
        : calculateNextBillingDate(new Date(), subscriptionData.billingCycle || 'monthly').toISOString(),
      status: subscriptionData.status || 'active',
      category: subscriptionData.category || 'Other',
      autoDetected: subscriptionData.autoDetected || false,
      source: subscriptionData.source || 'manual',
      notes: subscriptionData.notes || '',
      cancellationInstructions: subscriptionData.cancellationInstructions || null,
      createdAt: new Date().toISOString()
    };
    
    setSubscriptions(prev => [...prev, newSubscription]);
    return newSubscription;
  };

  // Add multiple subscriptions (from bank import)
  const addSubscriptions = (subscriptionList) => {
    const newSubscriptions = subscriptionList.map(sub => ({
      ...sub,
      id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
      createdAt: new Date().toISOString()
    }));
    
    setSubscriptions(prev => [...prev, ...newSubscriptions]);
    return newSubscriptions;
  };

  // Update an existing subscription
  const updateSubscription = (id, updates) => {
    setSubscriptions(prev => prev.map(subscription => 
      subscription.id === id ? { ...subscription, ...updates } : subscription
    ));
  };

  // Delete a subscription
  const deleteSubscription = (id) => {
    setSubscriptions(prev => prev.filter(subscription => subscription.id !== id));
  };

  // Update subscription status
  const updateStatus = (id, status) => {
    setSubscriptions(prev => prev.map(subscription =>
      subscription.id === id ? { ...subscription, status } : subscription
    ));
  };

  // Cancel a subscription
  const cancelSubscription = (id) => {
    updateStatus(id, 'cancelled');
  };

  // Pause a subscription
  const pauseSubscription = (id) => {
    updateStatus(id, 'paused');
  };

  // Reactivate a subscription
  const reactivateSubscription = (id) => {
    updateStatus(id, 'active');
  };

  // Get active subscriptions
  const getActiveSubscriptions = () => {
    return subscriptions.filter(s => s.status === 'active');
  };

  // Get subscriptions by status
  const getSubscriptionsByStatus = (status) => {
    return subscriptions.filter(s => s.status === status);
  };

  // Get subscriptions by category
  const getSubscriptionsByCategory = (category) => {
    return subscriptions.filter(s => s.category === category);
  };

  // Get all categories
  const getCategories = () => {
    const categories = new Set(subscriptions.map(s => s.category));
    return Array.from(categories);
  };

  // Get upcoming billing subscriptions (within next N days)
  const getUpcomingBilling = (days = 7) => {
    const today = new Date();
    const futureDate = new Date();
    futureDate.setDate(today.getDate() + days);

    return subscriptions
      .filter(s => {
        if (s.status !== 'active') return false;
        const billingDate = new Date(s.nextBillingDate);
        return billingDate >= today && billingDate <= futureDate;
      })
      .sort((a, b) => new Date(a.nextBillingDate) - new Date(b.nextBillingDate));
  };

  // Calculate total monthly cost
  const getTotalMonthlyCost = () => {
    return subscriptions
      .filter(s => s.status === 'active')
      .reduce((total, sub) => {
        const { amount, billingCycle } = sub;
        let monthlyAmount = amount;
        
        switch (billingCycle) {
          case 'weekly':
            monthlyAmount = amount * 52 / 12;
            break;
          case 'yearly':
            monthlyAmount = amount / 12;
            break;
          case 'quarterly':
            monthlyAmount = amount * 4 / 12;
            break;
          default:
            monthlyAmount = amount;
            break;
        }
        
        return total + monthlyAmount;
      }, 0);
  };

  // Calculate total yearly cost
  const getTotalYearlyCost = () => {
    return subscriptions
      .filter(s => s.status === 'active')
      .reduce((total, sub) => {
        const { amount, billingCycle } = sub;
        let yearlyAmount = amount;
        
        switch (billingCycle) {
          case 'weekly':
            yearlyAmount = amount * 52;
            break;
          case 'monthly':
            yearlyAmount = amount * 12;
            break;
          case 'quarterly':
            yearlyAmount = amount * 4;
            break;
          default:
            yearlyAmount = amount;
            break;
        }
        
        return total + yearlyAmount;
      }, 0);
  };

  // Get cost by category
  const getCostByCategory = () => {
    const categoryCosts = {};
    
    subscriptions
      .filter(s => s.status === 'active')
      .forEach(sub => {
        const { amount, billingCycle, category } = sub;
        let monthlyAmount = amount;
        
        switch (billingCycle) {
          case 'weekly':
            monthlyAmount = amount * 52 / 12;
            break;
          case 'yearly':
            monthlyAmount = amount / 12;
            break;
          case 'quarterly':
            monthlyAmount = amount * 4 / 12;
            break;
          default:
            monthlyAmount = amount;
        }
        
        if (!categoryCosts[category]) {
          categoryCosts[category] = 0;
        }
        categoryCosts[category] += monthlyAmount;
      });
    
    return categoryCosts;
  };

  // Get potential savings (cancelled subscriptions)
  const getPotentialSavings = () => {
    return subscriptions
      .filter(s => s.status === 'cancelled')
      .reduce((total, sub) => {
        const { amount, billingCycle } = sub;
        let monthlyAmount = amount;
        
        switch (billingCycle) {
          case 'weekly':
            monthlyAmount = amount * 52 / 12;
            break;
          case 'yearly':
            monthlyAmount = amount / 12;
            break;
          case 'quarterly':
            monthlyAmount = amount * 4 / 12;
            break;
          default:
            monthlyAmount = amount;
        }
        
        return total + monthlyAmount;
      }, 0);
  };

  // Get highest cost subscriptions
  const getHighestCostSubscriptions = (limit = 5) => {
    return subscriptions
      .filter(s => s.status === 'active')
      .map(sub => ({
        ...sub,
        monthlyCost: (() => {
          const { amount, billingCycle } = sub;
          switch (billingCycle) {
            case 'weekly': return amount * 52 / 12;
            case 'yearly': return amount / 12;
            case 'quarterly': return amount * 4 / 12;
            default: return amount;
          }
        })()
      }))
      .sort((a, b) => b.monthlyCost - a.monthlyCost)
      .slice(0, limit);
  };

  const value = {
    subscriptions,
    loading,
    addSubscription,
    addSubscriptions,
    updateSubscription,
    deleteSubscription,
    updateStatus,
    cancelSubscription,
    pauseSubscription,
    reactivateSubscription,
    getActiveSubscriptions,
    getSubscriptionsByStatus,
    getSubscriptionsByCategory,
    getCategories,
    getUpcomingBilling,
    getTotalMonthlyCost,
    getTotalYearlyCost,
    getCostByCategory,
    getPotentialSavings,
    getHighestCostSubscriptions
  };

  return (
    <SubscriptionContext.Provider value={value}>
      {children}
    </SubscriptionContext.Provider>
  );
};
