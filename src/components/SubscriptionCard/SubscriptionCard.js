import React from 'react';
import { MoreVertical, Calendar, DollarSign, AlertTriangle, ExternalLink } from 'lucide-react';
import { getCurrencySymbol } from '../../data/subscriptionData';
import './SubscriptionCard.css';

const SubscriptionCard = ({ subscription, onEdit, onCancel, onViewCancellation }) => {
  const { name, amount, currency, billingCycle, nextBillingDate, status, category, autoDetected, cancellationInstructions } = subscription;
  
  const currencySymbol = getCurrencySymbol(currency);
  const billingDate = new Date(nextBillingDate);
  const isUpcoming = isUpcomingBilling(billingDate);

  const daysUntilBilling = Math.ceil((billingDate - new Date()) / (1000 * 60 * 60 * 24));

  return (
    <div className={`subscription-card subscription-card-${status}`}>
      <div className="card-header">
        <div className="card-title-row">
          <h3 className="card-name">{name}</h3>
          {autoDetected && (
            <span className="auto-detected-badge" title="Auto-detected from bank statement">
              Auto
            </span>
          )}
        </div>
        <div className="card-menu">
          <button className="menu-button" onClick={() => onEdit?.(subscription)}>
            <MoreVertical size={18} />
          </button>
        </div>
      </div>

      <div className="card-body">
        <div className="card-amount">
          <DollarSign size={16} className="amount-icon" />
          <span className="amount-value">{currencySymbol}{amount.toFixed(2)}</span>
          <span className="billing-cycle">/{billingCycle}</span>
        </div>

        <div className="card-meta">
          <span className={`status-badge status-${status}`}>
            {status.charAt(0).toUpperCase() + status.slice(1)}
          </span>
          <span className="category-badge">{category}</span>
        </div>

        {status === 'active' && (
          <div className={`card-billing ${isUpcoming ? 'upcoming' : ''}`}>
            <Calendar size={14} className="billing-icon" />
            <span className="billing-text">
              {isUpcoming && <AlertTriangle size={14} className="alert-icon" />}
              Next billing: {billingDate.toLocaleDateString()}
              {daysUntilBilling <= 7 && (
                <span className="days-remaining"> ({daysUntilBilling} day{daysUntilBilling !== 1 ? 's' : ''})</span>
              )}
            </span>
          </div>
        )}
      </div>

      <div className="card-footer">
        {cancellationInstructions?.url && (
          <button
            className="card-action-btn direct-cancel-btn"
            onClick={() => window.open(cancellationInstructions.url, '_blank')}
          >
            <ExternalLink size={14} />
            Cancel Now
          </button>
        )}
        <button
          className="card-action-btn cancel-btn"
          onClick={() => onCancel?.(subscription)}
          disabled={status === 'cancelled'}
        >
          {status === 'cancelled' ? 'Cancelled' : 'Mark Cancelled'}
        </button>
        <button
          className="card-action-btn cancellation-btn"
          onClick={() => onViewCancellation?.(subscription)}
        >
          How to Cancel
        </button>
      </div>
    </div>
  );
};

const isUpcomingBilling = (billingDate) => {
  const today = new Date();
  const daysUntil = Math.ceil((billingDate - today) / (1000 * 60 * 60 * 24));
  return daysUntil <= 7 && daysUntil >= 0;
};

export default SubscriptionCard;
