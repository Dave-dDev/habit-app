import React from 'react';
import { useSubscriptions } from '../../contexts/SubscriptionContext';
import { 
  getCategoryBreakdown, 
  getSpendingTrend, 
  getHighestCostSubscriptions,
  getPotentialSavings
} from '../../utils/costCalculator';
import { formatCurrency } from '../../data/subscriptionData';
import { Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, LineElement, PointElement } from 'chart.js';
import { Doughnut, Bar, Line } from 'react-chartjs-2';
import { DollarSign, TrendingUp, PieChart, AlertCircle } from 'lucide-react';
import './CostAnalytics.css';

ChartJS.register(
  ArcElement, 
  Tooltip, 
  Legend, 
  CategoryScale, 
  LinearScale, 
  BarElement, 
  LineElement, 
  PointElement
);

const CostAnalytics = () => {
  const { subscriptions, getTotalMonthlyCost, getTotalYearlyCost } = useSubscriptions();
  
  const totalMonthly = getTotalMonthlyCost();
  const totalYearly = getTotalYearlyCost();
  const categoryBreakdown = getCategoryBreakdown(subscriptions);
  const spendingTrend = getSpendingTrend(subscriptions, 6);
  const highestCost = getHighestCostSubscriptions(subscriptions, 5);
  const potentialSavings = getPotentialSavings(subscriptions);

  // Category breakdown chart data
  const categoryChartData = {
    labels: categoryBreakdown.map(c => c.category),
    datasets: [{
      data: categoryBreakdown.map(c => c.monthlyCost),
      backgroundColor: [
        '#3b82f6',
        '#10b981',
        '#f59e0b',
        '#ef4444',
        '#8b5cf6',
        '#06b6d4',
        '#ec4899',
        '#6366f1'
      ],
      borderWidth: 0
    }]
  };

  const categoryChartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'right',
        labels: {
          padding: 20,
          usePointStyle: true
        }
      },
      tooltip: {
        callbacks: {
          label: (context) => {
            const value = context.raw;
            return `${formatCurrency(value)}/month`;
          }
        }
      }
    }
  };

  // Spending trend chart data
  const trendChartData = {
    labels: spendingTrend.map(t => t.month),
    datasets: [{
      label: 'Monthly Spending',
      data: spendingTrend.map(t => t.cost),
      borderColor: '#3b82f6',
      backgroundColor: 'rgba(59, 130, 246, 0.1)',
      fill: true,
      tension: 0.4
    }]
  };

  const trendChartOptions = {
    responsive: true,
    plugins: {
      legend: {
        display: false
      },
      tooltip: {
        callbacks: {
          label: (context) => `${formatCurrency(context.raw)}/month`
        }
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          callback: (value) => formatCurrency(value)
        }
      }
    }
  };

  // Highest cost bar chart
  const costChartData = {
    labels: highestCost.map(s => s.name),
    datasets: [{
      label: 'Monthly Cost',
      data: highestCost.map(s => s.monthlyCost),
      backgroundColor: '#3b82f6',
      borderRadius: 6
    }]
  };

  const costChartOptions = {
    responsive: true,
    indexAxis: 'y',
    plugins: {
      legend: {
        display: false
      },
      tooltip: {
        callbacks: {
          label: (context) => `${formatCurrency(context.raw)}/month`
        }
      }
    },
    scales: {
      x: {
        beginAtZero: true,
        ticks: {
          callback: (value) => formatCurrency(value)
        }
      }
    }
  };

  return (
    <div className="cost-analytics">
      <div className="analytics-header">
        <h1 className="page-title">Cost Analytics</h1>
        <p className="page-subtitle">Analyze your subscription spending patterns</p>
      </div>

      {/* Summary Cards */}
      <div className="summary-cards">
        <div className="summary-card">
          <div className="card-icon card-icon-blue">
            <DollarSign size={24} />
          </div>
          <div className="card-content">
            <p className="card-label">Monthly Cost</p>
            <p className="card-value">{formatCurrency(totalMonthly)}</p>
          </div>
        </div>
        <div className="summary-card">
          <div className="card-icon card-icon-green">
            <TrendingUp size={24} />
          </div>
          <div className="card-content">
            <p className="card-label">Yearly Cost</p>
            <p className="card-value">{formatCurrency(totalYearly)}</p>
          </div>
        </div>
        {potentialSavings > 0 && (
          <div className="summary-card">
            <div className="card-icon card-icon-orange">
              <AlertCircle size={24} />
            </div>
            <div className="card-content">
              <p className="card-label">Potential Savings</p>
              <p className="card-value">{formatCurrency(potentialSavings)}/mo</p>
            </div>
          </div>
        )}
      </div>

      {/* Charts Grid */}
      <div className="charts-grid">
        {/* Category Breakdown */}
        <div className="chart-card">
          <div className="chart-header">
            <PieChart size={20} />
            <h3>Spending by Category</h3>
          </div>
          <div className="chart-body">
            {categoryBreakdown.length > 0 ? (
              <Doughnut data={categoryChartData} options={categoryChartOptions} />
            ) : (
              <div className="no-data">No data available</div>
            )}
          </div>
          <div className="chart-footer">
            {categoryBreakdown.map(cat => (
              <div key={cat.category} className="category-item">
                <span className="category-name">{cat.category}</span>
                <span className="category-cost">{formatCurrency(cat.monthlyCost)}/mo</span>
              </div>
            ))}
          </div>
        </div>

        {/* Spending Trend */}
        <div className="chart-card chart-full">
          <div className="chart-header">
            <TrendingUp size={20} />
            <h3>Spending Trend (6 Months)</h3>
          </div>
          <div className="chart-body">
            {spendingTrend.length > 0 ? (
              <Line data={trendChartData} options={trendChartOptions} />
            ) : (
              <div className="no-data">No data available</div>
            )}
          </div>
        </div>

        {/* Highest Cost Subscriptions */}
        <div className="chart-card chart-full">
          <div className="chart-header">
            <DollarSign size={20} />
            <h3>Highest Cost Subscriptions</h3>
          </div>
          <div className="chart-body">
            {highestCost.length > 0 ? (
              <Bar data={costChartData} options={costChartOptions} />
            ) : (
              <div className="no-data">No data available</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CostAnalytics;
