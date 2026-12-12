import React, { useState, useEffect } from 'react';
import { useSubscriptions } from '../../contexts/SubscriptionContext';
import { formatCurrency } from '../../data/subscriptionData';
import { Calendar, Bell, AlertTriangle, Check } from 'lucide-react';
import './ReminderSystem.css';

const ReminderSystem = () => {
  const { getUpcomingBilling } = useSubscriptions();
  const [notificationPermission, setNotificationPermission] = useState('default');
  const [daysRange, setDaysRange] = useState(7);

  useEffect(() => {
    if ('Notification' in window) {
      setNotificationPermission(Notification.permission);
    }
  }, []);

  const requestNotificationPermission = async () => {
    if ('Notification' in window) {
      const permission = await Notification.requestPermission();
      setNotificationPermission(permission);
    }
  };

  const upcomingBilling = getUpcomingBilling(daysRange);
  const today = new Date();

  const getDaysRemaining = (billingDate) => {
    const date = new Date(billingDate);
    const diff = Math.ceil((date - today) / (1000 * 60 * 60 * 24));
    return diff;
  };

  const getUrgencyLevel = (days) => {
    if (days <= 1) return 'urgent';
    if (days <= 3) return 'warning';
    if (days <= 7) return 'upcoming';
    return 'normal';
  };

  const groupedByDate = upcomingBilling.reduce((groups, sub) => {
    const date = new Date(sub.nextBillingDate).toDateString();
    if (!groups[date]) {
      groups[date] = [];
    }
    groups[date].push(sub);
    return groups;
  }, {});

  const sortedDates = Object.keys(groupedByDate).sort((a, b) => new Date(a) - new Date(b));

  return (
    <div className="reminder-system">
      <div className="reminder-header">
        <div>
          <h1 className="page-title">Renewal Reminders</h1>
          <p className="page-subtitle">Track upcoming subscription billing dates</p>
        </div>
        {notificationPermission === 'default' && (
          <button 
            className="enable-notifications-btn"
            onClick={requestNotificationPermission}
          >
            <Bell size={18} />
            Enable Notifications
          </button>
        )}
        {notificationPermission === 'granted' && (
          <div className="notifications-enabled">
            <Check size={18} />
            <span>Notifications Enabled</span>
          </div>
        )}
      </div>

      <div className="reminder-controls">
        <label className="range-label">
          Show billing for next:
          <select 
            value={daysRange}
            onChange={(e) => setDaysRange(parseInt(e.target.value))}
            className="range-select"
          >
            <option value={7}>7 days</option>
            <option value={14}>14 days</option>
            <option value={30}>30 days</option>
          </select>
        </label>
      </div>

      {upcomingBilling.length === 0 ? (
        <div className="no-reminders">
          <Calendar size={48} className="no-reminders-icon" />
          <h2>No Upcoming Bills</h2>
          <p>You have no subscription billing in the next {daysRange} days.</p>
        </div>
      ) : (
        <div className="reminders-list">
          {sortedDates.map(dateStr => (
            <div key={dateStr} className="reminder-group">
              <div className="reminder-date-header">
                <Calendar size={18} />
                <span>{new Date(dateStr).toLocaleDateString('en-US', { 
                  weekday: 'long', 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}</span>
                <span className="billing-count">
                  {groupedByDate[dateStr].length} billing{groupedByDate[dateStr].length !== 1 ? 's' : ''}
                </span>
              </div>
              <div className="reminder-items">
                {groupedByDate[dateStr].map(sub => {
                  const daysRemaining = getDaysRemaining(sub.nextBillingDate);
                  const urgency = getUrgencyLevel(daysRemaining);
                  
                  return (
                    <div key={sub.id} className={`reminder-item urgency-${urgency}`}>
                      <div className="item-main">
                        <div className="item-name">{sub.name}</div>
                        <div className="item-amount">{formatCurrency(sub.amount)}</div>
                      </div>
                      <div className="item-meta">
                        <span className="billing-cycle">{sub.billingCycle}</span>
                        {urgency === 'urgent' && (
                          <span className="urgency-badge urgent">
                            <AlertTriangle size={14} />
                            Today
                          </span>
                        )}
                        {urgency === 'warning' && (
                          <span className="urgency-badge warning">
                            {daysRemaining} day{daysRemaining !== 1 ? 's' : ''}
                          </span>
                        )}
                        {urgency === 'upcoming' && (
                          <span className="urgency-badge upcoming">
                            {daysRemaining} days
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="reminder-tips">
        <h3>Tips</h3>
        <ul>
          <li>Enable browser notifications to get alerted before bills are due</li>
          <li>Review your subscriptions regularly to identify unused services</li>
          <li>Consider annual billing to save money on frequently used services</li>
        </ul>
      </div>
    </div>
  );
};

export default ReminderSystem;
