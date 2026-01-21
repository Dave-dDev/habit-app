import React, { useState } from 'react';
import { HabitProvider } from './contexts/HabitContext';
import { ThemeProvider, useTheme } from './contexts/ThemeContext';
import Dashboard from './components/Dashboard/Dashboard';
import Analytics from './components/Analytics/Analytics';
import { LayoutDashboard, BarChart3, Sun, Moon, Target } from 'lucide-react';
import './App.css';

function AppContent() {
  const [currentView, setCurrentView] = useState('dashboard');
  const { theme, toggleTheme } = useTheme();

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard />;
      case 'analytics':
        return <Analytics />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <div className="container">
          <div className="header-content">
            <div className="app-logo">
              <Target />
              <span>HabitFlow</span>
            </div>
            
            <nav>
              <ul className="nav-menu">
                <li className="nav-item">
                  <button
                    className={`nav-link ${currentView === 'dashboard' ? 'active' : ''}`}
                    onClick={() => setCurrentView('dashboard')}
                  >
                    <LayoutDashboard />
                    <span>Dashboard</span>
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
      <HabitProvider>
        <AppContent />
      </HabitProvider>
    </ThemeProvider>
  );
}

export default App;
