import React, { useState } from 'react';
import { SubscriptionProvider } from './contexts/SubscriptionContext';
import { GamificationProvider } from './contexts/GamificationContext';
import { ThemeProvider, useTheme } from './contexts/ThemeContext';
import SubscriptionDashboard from './components/SubscriptionDashboard/SubscriptionDashboard';
import CostAnalytics from './components/CostAnalytics/CostAnalytics';
import CancellationAssistant from './components/CancellationAssistant/CancellationAssistant';
import ReminderSystem from './components/ReminderSystem/ReminderSystem';
import ExistingSubscriptions from './components/ExistingSubscriptions/ExistingSubscriptions';
import GameHeader from './components/shared/GameHeader';
import GameNotifications from './components/shared/GameNotifications';
import { LayoutDashboard, BarChart3, XCircle, Bell, Sun, Moon, Scissors, Grid3X3 } from 'lucide-react';
import './App.css';

function AppContent() {
  const [currentView, setCurrentView] = useState('dashboard');
  const { theme, toggleTheme } = useTheme();

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <SubscriptionDashboard />;
      case 'analytics':
        return <CostAnalytics />;
      case 'cancel':
        return <CancellationAssistant />;
      case 'reminders':
        return <ReminderSystem />;
      case 'catalog':
        return <ExistingSubscriptions />;
      default:
        return <SubscriptionDashboard />;
    }
  };

  return (
    <div className="app">
      <GameHeader />
      <GameNotifications />
      <header className="app-header">
        <div className="container">
          <div className="header-content">
            <div className="app-logo">
              <Scissors />
              <span>SubCut</span>
            </div>
            
            <nav>
              <ul className="nav-menu">
                <li className="nav-item">
                  <button
                    className={`nav-link ${currentView === 'dashboard' ? 'active' : ''}`}
                    onClick={() => setCurrentView('dashboard')}
                  >
                    <LayoutDashboard />
                    <span>Subscriptions</span>
                  </button>
                </li>
                <li className="nav-item">
                  <button
                    className={`nav-link ${currentView === 'catalog' ? 'active' : ''}`}
                    onClick={() => setCurrentView('catalog')}
                  >
                    <Grid3X3 />
                    <span>Browse</span>
                  </button>
                </li>
                <li className="nav-item">
                  <button
                    className={`nav-link ${currentView === 'analytics' ? 'active' : ''}`}
                    onClick={() => setCurrentView('analytics')}
                  >
                    <BarChart3 />
                    <span>Analytics</span>
                  </button>
                </li>
                <li className="nav-item">
                  <button
                    className={`nav-link ${currentView === 'cancel' ? 'active' : ''}`}
                    onClick={() => setCurrentView('cancel')}
                  >
                    <XCircle />
                    <span>Cancel</span>
                  </button>
                </li>
                <li className="nav-item">
                  <button
                    className={`nav-link ${currentView === 'reminders' ? 'active' : ''}`}
                    onClick={() => setCurrentView('reminders')}
                  >
                    <Bell />
                    <span>Reminders</span>
                  </button>
                </li>
              </ul>
            </nav>

            <div className="header-actions">
              <button
                className="theme-toggle"
                onClick={toggleTheme}
                aria-label="Toggle theme"
              >
                {theme === 'light' ? <Moon /> : <Sun />}
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="app-main">
        <div className="container">
          {renderView()}
        </div>
      </main>
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <GamificationProvider>
        <SubscriptionProvider>
          <AppContent />
        </SubscriptionProvider>
      </GamificationProvider>
    </ThemeProvider>
  );
}

export default App;
