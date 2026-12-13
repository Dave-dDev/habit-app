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

/* Theme Chart.js to match the arcade palette */
ChartJS.defaults.color = '#a9a3c9';
ChartJS.defaults.font.family =
  '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
ChartJS.defaults.font.size = 11;
ChartJS.defaults.borderColor = 'rgba(42, 36, 82, 0.9)';

/* Arcade chart palette */
const CHART_COLORS = [
  '#ffc53d',
  '#a855f7',
  '#22d3ee',
  '#34d399',
  '#ff4d6d',
  '#6366f1',
  '#f472b6',
  '#fb923c',
];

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
      backgroundColor: categoryBreakdown.map(
        (_, i) => CHART_COLORS[i % CHART_COLORS.length]
      ),
      borderWidth: 0,
      hoverOffset: 6
    }]
  };

  const categoryChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: '62%',
    plugins: {
      legend: {
        display: false
      },
      tooltip: {
        backgroundColor: 'rgba(13, 11, 31, 0.95)',
        borderColor: 'rgba(168, 85, 247, 0.4)',
        borderWidth: 1,
        padding: 10,
        titleColor: '#f4f2ff',
        bodyColor: '#ffc53d',
        callbacks: {
          label: (context) => {
            const value = context.raw;
            return ` ${formatCurrency(value)}/month`;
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
      borderColor: '#ffc53d',
      backgroundColor: (ctx) => {
        const { chart } = ctx;
        if (!chart.chartArea) return 'rgba(255, 197, 61, 0.12)';
        const g = chart.ctx.createLinearGradient(
          0,
          chart.chartArea.top,
          0,
          chart.chartArea.bottom
        );
        g.addColorStop(0, 'rgba(255, 197, 61, 0.32)');
        g.addColorStop(1, 'rgba(255, 197, 61, 0)');
        return g;
      },
      fill: true,
      tension: 0.4,
      borderWidth: 2.5,
      pointBackgroundColor: '#ffc53d',
      pointBorderColor: '#0d0b1f',
      pointBorderWidth: 2,
      pointRadius: 4,
      pointHoverRadius: 6
    }]
  };

  const trendChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false
      },
      tooltip: {
        backgroundColor: 'rgba(13, 11, 31, 0.95)',
        borderColor: 'rgba(255, 197, 61, 0.4)',
        borderWidth: 1,
        padding: 10,
        titleColor: '#f4f2ff',
        bodyColor: '#ffc53d',
        callbacks: {
          label: (context) => ` ${formatCurrency(context.raw)}/month`
        }
      }
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: { color: '#6f6894' }
      },
      y: {
        beginAtZero: true,
        grid: { color: 'rgba(42, 36, 82, 0.7)' },
        ticks: {
          color: '#6f6894',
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
      backgroundColor: '#a855f7',
      hoverBackgroundColor: '#ffc53d',
      borderRadius: 4,
      barThickness: 22
    }]
  };

  const costChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    indexAxis: 'y',
    plugins: {
      legend: {
        display: false
      },
      tooltip: {
        backgroundColor: 'rgba(13, 11, 31, 0.95)',
        borderColor: 'rgba(168, 85, 247, 0.4)',
        borderWidth: 1,
        padding: 10,
        titleColor: '#f4f2ff',
        bodyColor: '#ffc53d',
        callbacks: {
          label: (context) => ` ${formatCurrency(context.raw)}/month`
        }
      }
    },
    scales: {
      x: {
        beginAtZero: true,
        grid: { color: 'rgba(42, 36, 82, 0.7)' },
        ticks: {
          color: '#6f6894',
          callback: (value) => formatCurrency(value)
        }
      },
      y: {
        grid: { display: false },
        ticks: { color: '#a9a3c9', font: { weight: '600' } }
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
        <div className="chart-card chart-full">
          <div className="chart-header">
            <PieChart size={20} />
            <h3>Spending by Category</h3>
          </div>
          <div className="category-split">
            <div className="chart-body chart-body-donut">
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
