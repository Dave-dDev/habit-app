import React, { useState } from "react";
import { SubscriptionProvider, useSubscriptions } from "./contexts/SubscriptionContext";
import { ThemeProvider, useTheme } from "./contexts/ThemeContext";
import SubscriptionDashboard from "./components/SubscriptionDashboard/SubscriptionDashboard";
import CostAnalytics from "./components/CostAnalytics/CostAnalytics";
import CancellationAssistant from "./components/CancellationAssistant/CancellationAssistant";
import ReminderSystem from "./components/ReminderSystem/ReminderSystem";
import ExistingSubscriptions from "./components/ExistingSubscriptions/ExistingSubscriptions";
import {
  LayoutDashboard,
  BarChart3,
  XCircle,
  Bell,
  Sun,
  Moon,
  Scissors,
  Grid3X3,
} from "lucide-react";
import "./App.css";

const NAV = [
  { id: "dashboard", label: "Subscriptions", icon: LayoutDashboard },
  { id: "catalog", label: "Browse", icon: Grid3X3 },
  { id: "analytics", label: "Analytics", icon: BarChart3 },
  { id: "cancel", label: "Cancel", icon: XCircle },
  { id: "reminders", label: "Reminders", icon: Bell },
];

function AppContent() {
  const [currentView, setCurrentView] = useState("dashboard");
  const { theme, toggleTheme } = useTheme();

  const renderView = useCallback(() => {
    switch (currentView) {
      case "dashboard":
        return <SubscriptionDashboard />;
      case "analytics":
        return <CostAnalytics />;
      case "cancel":
        return <CancellationAssistant />;
      case "reminders":
        return <ReminderSystem />;
      case "catalog":
        return <ExistingSubscriptions />;
      default:
        return <SubscriptionDashboard />;
    }
  }, [currentView]);

  return (
    <div className="app">
      <header className="app-header">
        <div className="container">
          <div className="header-content">
            <div className="app-logo">
              <Scissors />
              <span>SubCut</span>
            </div>

            <nav>
              <ul className="nav-menu">
                {NAV.map(({ id, label, icon: Icon }) => (
                  <li className="nav-item" key={id}>
                    <button
                      className={`nav-link ${
                        currentView === id ? "active" : ""
                      }`}
                      onClick={() => setCurrentView(id)}
                      aria-current={currentView === id ? "page" : undefined}
                    >
                      <Icon />
                      <span>{label}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="header-actions">
              <button
                className="theme-toggle"
                onClick={toggleTheme}
                aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
              >
                {theme === "light" ? <Moon /> : <Sun />}
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="app-main">
        <div className="container">{renderView()}</div>
      </main>
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <SubscriptionProvider>
        <AppContent />
      </SubscriptionProvider>
    </ThemeProvider>
  );
}

export default App;
