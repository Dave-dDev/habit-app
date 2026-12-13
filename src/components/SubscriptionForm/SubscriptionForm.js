import React, { useState } from 'react';
import { useSubscriptions } from '../../contexts/SubscriptionContext';
import { useGamification } from '../../contexts/GamificationContext';
import Button from '../shared/Button';
import { subscriptionCategories, billingCycles, currencies, statusOptions } from '../../data/subscriptionData';
import './SubscriptionForm.css';

const SubscriptionForm = ({ subscription, onClose }) => {
  const { addSubscription, updateSubscription } = useSubscriptions();
  const { awardAction } = useGamification();
  
  const [formData, setFormData] = useState({
    name: subscription?.name || '',
    service: subscription?.service || '',
    amount: subscription?.amount || '',
    currency: subscription?.currency || 'USD',
    billingCycle: subscription?.billingCycle || 'monthly',
    nextBillingDate: subscription?.nextBillingDate 
      ? new Date(subscription.nextBillingDate).toISOString().split('T')[0]
      : '',
    status: subscription?.status || 'active',
    category: subscription?.category || 'Other',
    notes: subscription?.notes || ''
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) {
      newErrors.name = 'Subscription name is required';
    }
    if (!formData.amount || parseFloat(formData.amount) <= 0) {
      newErrors.amount = 'Please enter a valid amount';
    }
    if (!formData.nextBillingDate) {
      newErrors.nextBillingDate = 'Next billing date is required';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!validate()) return;

    const subscriptionData = {
      ...formData,
      amount: parseFloat(formData.amount),
      service: formData.service || formData.name,
      autoDetected: false,
      source: 'manual'
    };

    if (subscription) {
      updateSubscription(subscription.id, subscriptionData);
    } else {
      addSubscription(subscriptionData);
      awardAction('subscription_added');
    }
    
    onClose();
  };

  return (
    <form className="subscription-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="name" className="form-label">
          Subscription Name *
        </label>
        <input
          type="text"
          id="name"
          name="name"
          className={`form-input ${errors.name ? 'error' : ''}`}
          value={formData.name}
          onChange={handleChange}
          placeholder="e.g., Netflix"
        />
        {errors.name && <span className="error-message">{errors.name}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="service" className="form-label">
          Service Name (optional)
        </label>
        <input
          type="text"
          id="service"
          name="service"
          className="form-input"
          value={formData.service}
          onChange={handleChange}
          placeholder="e.g., Netflix Inc."
        />
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="amount" className="form-label">
            Amount *
          </label>
          <input
            type="number"
            id="amount"
            name="amount"
            step="0.01"
            min="0"
            className={`form-input ${errors.amount ? 'error' : ''}`}
            value={formData.amount}
            onChange={handleChange}
            placeholder="0.00"
          />
          {errors.amount && <span className="error-message">{errors.amount}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="currency" className="form-label">
            Currency
          </label>
          <select
            id="currency"
            name="currency"
            className="form-input"
            value={formData.currency}
            onChange={handleChange}
          >
            {currencies.map(curr => (
              <option key={curr.value} value={curr.value}>
                {curr.symbol} {curr.value}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="billingCycle" className="form-label">
            Billing Cycle
          </label>
          <select
            id="billingCycle"
            name="billingCycle"
            className="form-input"
            value={formData.billingCycle}
            onChange={handleChange}
          >
            {billingCycles.map(cycle => (
              <option key={cycle.value} value={cycle.value}>
                {cycle.label}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="nextBillingDate" className="form-label">
            Next Billing Date *
          </label>
          <input
            type="date"
            id="nextBillingDate"
            name="nextBillingDate"
            className={`form-input ${errors.nextBillingDate ? 'error' : ''}`}
            value={formData.nextBillingDate}
            onChange={handleChange}
          />
          {errors.nextBillingDate && <span className="error-message">{errors.nextBillingDate}</span>}
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="status" className="form-label">
            Status
          </label>
          <select
            id="status"
            name="status"
            className="form-input"
            value={formData.status}
            onChange={handleChange}
          >
            {statusOptions.map(option => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="category" className="form-label">
            Category
          </label>
          <select
            id="category"
            name="category"
            className="form-input"
            value={formData.category}
            onChange={handleChange}
          >
            {subscriptionCategories.map(cat => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="notes" className="form-label">
          Notes
        </label>
        <textarea
          id="notes"
          name="notes"
          className="form-input form-textarea"
          value={formData.notes}
          onChange={handleChange}
          placeholder="Add any notes about this subscription (optional)"
          rows="3"
        />
      </div>

      <div className="form-actions">
        <Button
          type="button"
          variant="secondary"
          onClick={onClose}
        >
          Cancel
        </Button>
        <Button
          type="submit"
          variant="primary"
        >
          {subscription ? 'Update Subscription' : 'Add Subscription'}
        </Button>
      </div>
    </form>
  );
};

export default SubscriptionForm;
