import React, { useState } from 'react';
import { useSubscriptions } from '../../contexts/SubscriptionContext';
import SubscriptionCard from '../SubscriptionCard/SubscriptionCard';
import BankImport from '../BankImport/BankImport';
import SubscriptionForm from '../SubscriptionForm/SubscriptionForm';
import Modal from '../shared/Modal';
import Button from '../shared/Button';
import LoadingSpinner from '../shared/LoadingSpinner';
import { Plus, Upload, Filter, DollarSign, Calendar, TrendingUp } from 'lucide-react';
import { formatCurrency } from '../../data/subscriptionData';
import './SubscriptionDashboard.css';

const SubscriptionDashboard = () => {
  const { 
    subscriptions, 
    loading, 
    cancelSubscription,
    getActiveSubscriptions,
    getUpcomingBilling,
    getTotalMonthlyCost,
    getCategories 
  } = useSubscriptions();

  // eslint-disable-next-line no-unused-vars
  const { deleteSubscription } = useSubscriptions();
  
  const [isImportModalOpen, setIsImportModalOpen] = useState(false);
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [isCancellationModalOpen, setIsCancellationModalOpen] = useState(false);
  const [editingSubscription, setEditingSubscription] = useState(null);
  const [selectedSubscription, setSelectedSubscription] = useState(null);
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterCategory, setFilterCategory] = useState('all');
  const [sortBy, setSortBy] = useState('amount');

  const activeSubscriptions = getActiveSubscriptions();
  const upcomingBilling = getUpcomingBilling(7);
  const totalMonthlyCost = getTotalMonthlyCost();
  const categories = ['all', ...getCategories()];

  const filteredSubscriptions = subscriptions.filter(sub => {
    const statusMatch = filterStatus === 'all' || sub.status === filterStatus;
    const categoryMatch = filterCategory === 'all' || sub.category === filterCategory;
    return statusMatch && categoryMatch;
  });

  const sortedSubscriptions = [...filteredSubscriptions].sort((a, b) => {
    switch (sortBy) {
      case 'amount':
        return b.amount - a.amount;
      case 'name':
        return a.name.localeCompare(b.name);
      case 'date':
        return new Date(a.nextBillingDate) - new Date(b.nextBillingDate);
      default:
        return 0;
    }
  });

  const handleAddSubscription = () => {
    setEditingSubscription(null);
    setIsFormModalOpen(true);
  };

  const handleEditSubscription = (subscription) => {
    setEditingSubscription(subscription);
    setIsFormModalOpen(true);
  };

  const handleCancelSubscription = (subscription) => {
    if (window.confirm(`Are you sure you want to cancel ${subscription.name}?`)) {
      cancelSubscription(subscription.id);
    }
  };

  const handleViewCancellation = (subscription) => {
    setSelectedSubscription(subscription);
    setIsCancellationModalOpen(true);
  };

  const handleCloseImportModal = () => {
    setIsImportModalOpen(false);
  };

  const handleCloseFormModal = () => {
    setIsFormModalOpen(false);
    setEditingSubscription(null);
  };

  const handleCloseCancellationModal = () => {
    setIsCancellationModalOpen(false);
    setSelectedSubscription(null);
  };

  if (loading) {
    return <LoadingSpinner text="Loading your subscriptions..." />;
  }

  return (
    <div className="subscription-dashboard">
      <div className="dashboard-header">
        <div>
          <h1 className="page-title">Subscriptions</h1>
          <p className="page-subtitle">Manage and cancel your recurring charges</p>
        </div>
        <div className="header-actions">
          <Button
            variant="secondary"
            icon={<Upload size={20} />}
            onClick={() => setIsImportModalOpen(true)}
          >
            Import
          </Button>
          <Button
            variant="primary"
            icon={<Plus size={20} />}
            onClick={handleAddSubscription}
          >
            Add Subscription
          </Button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="quick-stats">
        <div className="stat-card">
          <div className="stat-icon stat-icon-money">
            <DollarSign size={24} />
          </div>
          <div className="stat-content">
            <p className="stat-label">Monthly Cost</p>
            <p className="stat-value">{formatCurrency(totalMonthlyCost)}</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon stat-icon-calendar">
            <Calendar size={24} />
          </div>
          <div className="stat-content">
            <p className="stat-label">Upcoming Bills</p>
            <p className="stat-value">{upcomingBilling.length}</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon stat-icon-trend">
            <TrendingUp size={24} />
          </div>
          <div className="stat-content">
            <p className="stat-label">Active Subs</p>
            <p className="stat-value">{activeSubscriptions.length}</p>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="dashboard-filters">
        <div className="filter-group">
          <Filter size={18} />
          <span>Filter:</span>
          <select
            className="filter-select"
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
          >
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="paused">Paused</option>
            <option value="cancelled">Cancelled</option>
          </select>
          <select
            className="filter-select"
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
          >
            {categories.map(cat => (
              <option key={cat} value={cat}>
                {cat === 'all' ? 'All Categories' : cat}
              </option>
            ))}
          </select>
          <select
            className="filter-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="amount">Sort by Cost</option>
            <option value="name">Sort by Name</option>
            <option value="date">Sort by Billing Date</option>
          </select>
        </div>
      </div>

      {/* Subscription List */}
      {sortedSubscriptions.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-content">
            <h2>No subscriptions yet</h2>
            <p>Import your bank statement or add subscriptions manually to get started</p>
            <div className="empty-state-actions">
              <Button
                variant="secondary"
                icon={<Upload size={20} />}
                onClick={() => setIsImportModalOpen(true)}
              >
                Import Bank Statement
              </Button>
              <Button
                variant="primary"
                icon={<Plus size={20} />}
                onClick={handleAddSubscription}
              >
                Add Manually
              </Button>
            </div>
          </div>
        </div>
      ) : (
        <div className="subscriptions-grid">
          {sortedSubscriptions.map(subscription => (
            <SubscriptionCard
              key={subscription.id}
              subscription={subscription}
              onEdit={handleEditSubscription}
              onCancel={handleCancelSubscription}
              onViewCancellation={handleViewCancellation}
            />
          ))}
        </div>
      )}

      {/* Import Modal */}
      <Modal
        isOpen={isImportModalOpen}
        onClose={handleCloseImportModal}
        title="Import Bank Statement"
        size="large"
      >
        <BankImport
          onClose={handleCloseImportModal}
          onImportComplete={(count) => {
            // Could show a success notification
          }}
        />
      </Modal>

      {/* Form Modal */}
      <Modal
        isOpen={isFormModalOpen}
        onClose={handleCloseFormModal}
        title={editingSubscription ? 'Edit Subscription' : 'Add Subscription'}
        size="medium"
      >
        <SubscriptionForm
          subscription={editingSubscription}
          onClose={handleCloseFormModal}
        />
      </Modal>

      {/* Cancellation Assistant Modal */}
      <Modal
        isOpen={isCancellationModalOpen}
        onClose={handleCloseCancellationModal}
        title="Cancellation Assistant"
        size="large"
      >
        {selectedSubscription && (
          <div className="cancellation-assistant">
            <p>Select this subscription in the Cancellation view for detailed instructions.</p>
            <Button variant="primary" onClick={handleCloseCancellationModal}>
              Close
            </Button>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default SubscriptionDashboard;
