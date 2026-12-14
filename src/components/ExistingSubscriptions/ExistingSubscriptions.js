import React, { useState, useRef, useEffect } from 'react';
import { useSubscriptions } from '../../contexts/SubscriptionContext';
import { serviceCatalog, getServicesByCategory, searchServices, getPopularServices } from '../../data/serviceCatalog';
import { getServiceIcon } from '../../data/serviceIcons';
import { calculateNextBillingDate } from '../../data/subscriptionData';
import { Search, TrendingUp, Filter, ArrowUpRight, X, HelpCircle } from 'lucide-react';
import './ExistingSubscriptions.css';

const ExistingSubscriptions = ({ onClose }) => {
  const { addSubscription } = useSubscriptions();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('popularity');
  const [showFeatured, setShowFeatured] = useState(true);
  const cardRefs = useRef([]);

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

  // Scroll reveal animation
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('reveal');
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    cardRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, [filteredServices]);

  const handleAddService = (service) => {
    addSubscription({
      name: service.name,
      service: service.name,
      amount: service.typicalCost,
      currency: 'USD',
      billingCycle: service.billingCycle,
      nextBillingDate: calculateNextBillingDate(new Date(), service.billingCycle).toISOString(),
      status: 'active',
      category: service.category,
      notes: `Popular ${service.category} service - ${service.description}`
    });
  };

  const getCategoryEmoji = (category) => {
    const emojis = {
      'Entertainment': '🎬',
      'Music': '🎵',
      'Productivity': '⚡',
      'Design': '🎨',
      'Development': '💻',
      'Communication': '💬',
      'Storage': '☁️',
      'Fitness': '💪',
      'Learning': '📚',
      'Security': '🔒',
      'Gaming': '🎮',
      'Social': '👥',
      'Email': '📧',
      'VPN': '🛡️',
      'Food': '🍽️',
      'Shopping': '🛒',
    };
    return emojis[category] || '✨';
  };

  return (
    <div className="existing-subscriptions">
      {/* Header with eyebrow */}
      <div className="catalog-header">
        <div className="header-eyebrow">
          <span className="eyebrow-badge">CATALOG</span>
        </div>
        <div className="header-content">
          <h1>Browse Services</h1>
          <p>Discover and add popular subscriptions to your tracker</p>
        </div>
        {onClose && (
          <button className="close-btn" onClick={onClose}>
            <X size={20} />
          </button>
        )}
      </div>

      {/* Controls with double-bezel */}
      <div className="catalog-controls">
        <div className="search-shell">
          <div className="search-core">
            <Search size={18} className="search-icon" />
            <input
              type="text"
              placeholder="Search services..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
            />
          </div>
        </div>

        <div className="controls-row">
          <div className="filter-group">
            <button
              className={`filter-pill ${showFeatured ? 'active' : ''}`}
              onClick={() => setShowFeatured(true)}
            >
              <TrendingUp size={16} />
              Featured
            </button>
            <button
              className={`filter-pill ${!showFeatured ? 'active' : ''}`}
              onClick={() => setShowFeatured(false)}
            >
              <Filter size={16} />
              All Services
            </button>
          </div>

          <div className="sort-shell">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="sort-select"
            >
              <option value="popularity">Popularity</option>
              <option value="cost">Cost</option>
              <option value="name">Name</option>
            </select>
          </div>
        </div>

        {!showFeatured && (
          <div className="category-scroll">
            {categories.map((cat, idx) => (
              <button
                key={cat}
                className={`category-chip ${selectedCategory === cat ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat)}
                style={{ animationDelay: `${idx * 30}ms` }}
              >
                <span className="category-emoji">{getCategoryEmoji(cat)}</span>
                {cat}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Bento Grid with double-bezel cards */}
      <div className="services-bento">
        {filteredServices.map((service, index) => {
          const iconData = getServiceIcon(service.name);
          const IconComponent = iconData.icon;
          const isLarge = index === 0 && showFeatured;

          return (
            <div
              key={index}
              ref={(el) => (cardRefs.current[index] = el)}
              className={`service-card-shell ${isLarge ? 'featured' : ''}`}
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className="service-card-core">
                <div className="card-top" style={{ '--brand-color': iconData.color }}>
                  <div className="icon-wrapper" style={{ background: iconData.color }}>
                    {iconData.url ? (
                      <img
                        src={iconData.url}
                        alt={service.name}
                        className="service-icon-img"
                        onError={(e) => {
                          // Fallback to Lucide icon if CDN fails
                          if (e.target) {
                            e.target.style.display = 'none';
                            const nextSibling = e.target.nextElementSibling;
                            if (nextSibling) {
                              nextSibling.style.display = 'flex';
                            }
                          }
                        }}
                      />
                    ) : null}
                    {iconData.icon && (
                      <IconComponent size={20} className="service-icon" style={{ display: iconData.url ? 'none' : 'flex' }} />
                    )}
                    {!iconData.url && !iconData.icon && (
                      <HelpCircle size={20} className="service-icon" />
                    )}
                  </div>
                  <div className="card-info">
                    <h3 className="service-name">{service.name}</h3>
                    <span className="service-category">{service.category}</span>
                  </div>
                  <div className="popularity-badge">
                    <span className="popularity-value">{service.popularity}</span>
                  </div>
                </div>

                <p className="service-desc">{service.description}</p>

                <div className="feature-list">
                  {service.features.slice(0, 3).map((feature, i) => (
                    <span key={i} className="feature-pill">{feature}</span>
                  ))}
                </div>

                <div className="card-footer">
                  <div className="price-block">
                    <span className="price-amount">${service.typicalCost}</span>
                    <span className="price-cycle">/{service.billingCycle}</span>
                  </div>
                  <button
                    className="add-btn"
                    onClick={() => handleAddService(service)}
                  >
                    <span>Add</span>
                    <span className="btn-arrow">
                      <ArrowUpRight size={16} />
                    </span>
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {filteredServices.length === 0 && (
        <div className="empty-state">
          <div className="empty-icon">
            <Search size={48} />
          </div>
          <h3>No services found</h3>
          <p>Try adjusting your search or filters</p>
        </div>
      )}
    </div>
  );
};

export default ExistingSubscriptions;
