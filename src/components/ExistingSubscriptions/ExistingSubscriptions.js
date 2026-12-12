import React, { useState } from 'react';
import { useSubscriptions } from '../../contexts/SubscriptionContext';
import { serviceCatalog, getServicesByCategory, searchServices, getPopularServices } from '../../data/serviceCatalog';
import Button from '../shared/Button';
import { Search, TrendingUp, Filter, Plus, Star } from 'lucide-react';
import './ExistingSubscriptions.css';

const ExistingSubscriptions = ({ onClose }) => {
  const { addSubscription } = useSubscriptions();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('popularity');
  const [showFeatured, setShowFeatured] = useState(true);

  const categories = ['All', ...new Set(serviceCatalog.map(s => s.category))];

  let filteredServices = showFeatured 
    ? getPopularServices(20)
    : getServicesByCategory(selectedCategory);

  if (searchQuery) {
    filteredServices = searchServices(searchQuery);
  }

  if (sortBy === 'popularity') {
    filteredServices.sort((a, b) => b.popularity - a.popularity);
  } else if (sortBy === 'cost') {
    filteredServices.sort((a, b) => a.typicalCost - b.typicalCost);
  } else if (sortBy === 'name') {
    filteredServices.sort((a, b) => a.name.localeCompare(b.name));
  }

  const handleAddService = (service) => {
    addSubscription({
      name: service.name,
      service: service.name,
      amount: service.typicalCost,
      currency: 'USD',
      billingCycle: service.billingCycle,
      nextBillingDate: new Date().toISOString(),
      status: 'active',
      category: service.category,
      notes: `Popular ${service.category} service - ${service.description}`
    });
  };

  return (
    <div className="existing-subscriptions">
      <div className="catalog-header">
        <div>
          <h2>Browse Popular Services</h2>
          <p>Quickly add popular subscriptions to your tracker</p>
        </div>
        <Button variant="secondary" onClick={onClose}>
          Close
        </Button>
      </div>

      <div className="catalog-controls">
        <div className="search-bar">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search services..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="filter-tabs">
          <button
            className={`filter-tab ${showFeatured ? 'active' : ''}`}
            onClick={() => setShowFeatured(true)}
          >
            <TrendingUp size={16} />
            Featured
          </button>
          <button
            className={`filter-tab ${!showFeatured ? 'active' : ''}`}
            onClick={() => setShowFeatured(false)}
          >
            <Filter size={16} />
            All Services
          </button>
        </div>

        {!showFeatured && (
          <div className="category-tabs">
            {categories.map(cat => (
              <button
                key={cat}
                className={`category-tab ${selectedCategory === cat ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        )}

        <div className="sort-select">
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value="popularity">Sort by Popularity</option>
            <option value="cost">Sort by Cost</option>
            <option value="name">Sort by Name</option>
          </select>
        </div>
      </div>

      <div className="services-grid">
        {filteredServices.map((service, index) => (
          <div key={index} className="service-card">
            <div className="service-header" style={{ borderColor: service.color }}>
              <div className="service-icon" style={{ background: service.color }}>
                <span className="service-initial">{service.name[0]}</span>
              </div>
              <div className="service-info">
                <h3 className="service-name">{service.name}</h3>
                <p className="service-category">{service.category}</p>
              </div>
              <div className="service-popularity">
                <Star size={14} className="star-filled" />
                <span>{service.popularity}</span>
              </div>
            </div>

            <p className="service-description">{service.description}</p>

            <div className="service-features">
              {service.features.slice(0, 3).map((feature, i) => (
                <span key={i} className="feature-tag">{feature}</span>
              ))}
              {service.features.length > 3 && (
                <span className="feature-tag">+{service.features.length - 3} more</span>
              )}
            </div>

            <div className="service-footer">
              <div className="service-pricing">
                <span className="price">${service.typicalCost}</span>
                <span className="cycle">/{service.billingCycle}</span>
              </div>
              <Button
                variant="primary"
                size="small"
                icon={<Plus size={14} />}
                onClick={() => handleAddService(service)}
              >
                Add
              </Button>
            </div>
          </div>
        ))}
      </div>

      {filteredServices.length === 0 && (
        <div className="no-results">
          <p>No services found matching your search.</p>
        </div>
      )}
    </div>
  );
};

export default ExistingSubscriptions;
