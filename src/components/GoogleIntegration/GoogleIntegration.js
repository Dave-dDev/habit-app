import React, { useState, useEffect } from 'react';
import { Chrome, LogOut, RefreshCw, AlertTriangle, CheckCircle } from 'lucide-react';
import './GoogleIntegration.css';

const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:5000';

const GoogleIntegration = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [utilization, setUtilization] = useState(null);
  const [underutilized, setUnderutilized] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      const response = await fetch(`${API_BASE}/auth/user`, {
        credentials: 'include',
      });
      const data = await response.json();
      if (data.user) {
        setUser(data.user);
      }
    } catch (err) {
      console.error('Auth check failed:', err);
    }
  };

  const handleGoogleLogin = async () => {
    try {
      const response = await fetch(`${API_BASE}/auth/google`);
      const data = await response.json();
      if (data.authUrl) {
        window.location.href = data.authUrl;
      }
    } catch (err) {
      setError('Failed to initiate Google login');
      console.error(err);
    }
  };

  const handleLogout = async () => {
    try {
      await fetch(`${API_BASE}/auth/logout`, {
        method: 'POST',
        credentials: 'include',
      });
      setUser(null);
      setUtilization(null);
      setUnderutilized([]);
    } catch (err) {
      setError('Failed to logout');
      console.error(err);
    }
  };

  const fetchUtilization = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`${API_BASE}/api/utilization`, {
        credentials: 'include',
      });
      const data = await response.json();
      setUtilization(data.utilization);
      setUnderutilized(data.underutilized);
    } catch (err) {
      setError('Failed to fetch utilization data');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="google-integration">
      <div className="integration-header">
        <h2>Google Account Integration</h2>
        <p>Connect your Google account to analyze subscription utilization from your email activity</p>
      </div>

      {!user ? (
        <div className="auth-section">
          <button
            className="google-login-btn"
            onClick={handleGoogleLogin}
          >
            <Chrome size={20} />
            Connect Google Account
          </button>
          <p className="auth-note">
            This will allow us to analyze your Gmail for subscription-related emails
          </p>
        </div>
      ) : (
        <div className="authenticated-section">
          <div className="user-info">
            <div className="user-avatar">
              {user.picture ? (
                <img src={user.picture} alt={user.name} />
              ) : (
                <div className="avatar-placeholder">
                  {user.name?.charAt(0) || 'U'}
                </div>
              )}
            </div>
            <div className="user-details">
              <h3>{user.name}</h3>
              <p>{user.email}</p>
            </div>
            <button
              className="logout-btn"
              onClick={handleLogout}
              title="Disconnect"
            >
              <LogOut size={18} />
            </button>
          </div>

          <div className="utilization-section">
            <div className="section-header">
              <h3>Subscription Utilization</h3>
              <button
                className="refresh-btn"
                onClick={fetchUtilization}
                disabled={loading}
              >
                <RefreshCw size={16} className={loading ? 'spinning' : ''} />
                Analyze
              </button>
            </div>

            {error && (
              <div className="error-message">
                <AlertTriangle size={16} />
                {error}
              </div>
            )}

            {utilization && (
              <div className="utilization-results">
                <div className="summary-cards">
                  <div className="summary-card">
                    <span className="summary-label">Services Detected</span>
                    <span className="summary-value">{Object.keys(utilization).length}</span>
                  </div>
                  <div className="summary-card warning">
                    <span className="summary-label">Underutilized</span>
                    <span className="summary-value">{underutilized.length}</span>
                  </div>
                </div>

                {underutilized.length > 0 && (
                  <div className="underutilized-list">
                    <h4>Consider Canceling</h4>
                    {underutilized.map((item, index) => (
                      <div key={index} className="underutilized-item">
                        <AlertTriangle size={16} className="warning-icon" />
                        <div className="item-details">
                          <span className="item-name">{item.service}</span>
                          <span className="item-activity">
                            {item.activityCount} activities detected
                          </span>
                        </div>
                        <span className="item-status">{item.status}</span>
                      </div>
                    ))}
                  </div>
                )}

                {Object.keys(utilization).length > 0 && (
                  <div className="utilization-breakdown">
                    <h4>Service Activity</h4>
                    {Object.entries(utilization).map(([service, count]) => (
                      <div key={service} className="utilization-item">
                        <span className="service-name">{service}</span>
                        <div className="activity-bar">
                          <div
                            className="activity-fill"
                            style={{ width: `${Math.min(count * 10, 100)}%` }}
                          />
                        </div>
                        <span className="activity-count">{count}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {!utilization && !loading && (
              <div className="empty-state">
                <p>Click "Analyze" to scan your Gmail for subscription activity</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default GoogleIntegration;
