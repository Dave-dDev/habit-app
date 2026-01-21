import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { Line, Bar, Doughnut } from 'react-chartjs-2';
import { getChartData, getCategoryDistribution } from '../../utils/analyticsUtils';
import Card from '../shared/Card';
import './ProgressCharts.css';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const ProgressCharts = ({ habits, days }) => {
  const chartData = getChartData(habits, days);
  const categoryData = getCategoryDistribution(habits);

  // Line Chart - Completion Trend
  const lineChartData = {
    labels: chartData.map(d => {
      const date = new Date(d.date);
      return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    }),
    datasets: [
      {
        label: 'Completed Habits',
        data: chartData.map(d => d.completed),
        borderColor: 'rgb(139, 92, 246)',
        backgroundColor: 'rgba(139, 92, 246, 0.1)',
        fill: true,
        tension: 0.4
      }
    ]
  };

  const lineOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false
      },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        padding: 12,
        borderRadius: 8
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          stepSize: 1
        }
      }
    }
  };

  // Bar Chart - Habit Comparison
  const barChartData = {
    labels: habits.slice(0, 10).map(h => h.name),
    datasets: [
      {
        label: 'Completions',
        data: habits.slice(0, 10).map(h => {
          const completionsInPeriod = h.completions?.filter(date => {
            const completionDate = new Date(date);
            const cutoffDate = new Date();
            cutoffDate.setDate(cutoffDate.getDate() - days);
            return completionDate >= cutoffDate;
          }).length || 0;
          return completionsInPeriod;
        }),
        backgroundColor: habits.slice(0, 10).map(h => h.color),
        borderRadius: 8
      }
    ]
  };

  const barOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          stepSize: 1
        }
      }
    }
  };

  // Doughnut Chart - Category Distribution
  const doughnutData = {
    labels: categoryData.map(c => c.name),
    datasets: [
      {
        data: categoryData.map(c => c.count),
        backgroundColor: [
          '#8B5CF6',
          '#3B82F6',
          '#10B981',
          '#F59E0B',
          '#EF4444',
          '#EC4899',
          '#06B6D4',
          '#6366F1'
        ],
        borderWidth: 0
      }
    ]
  };

  const doughnutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          padding: 15,
          usePointStyle: true
        }
      }
    }
  };

  return (
    <div className="progress-charts">
      <Card className="chart-card">
        <h3 className="chart-title">Completion Trend</h3>
        <div className="chart-container">
          <Line data={lineChartData} options={lineOptions} />
        </div>
      </Card>

      <Card className="chart-card">
        <h3 className="chart-title">Habit Comparison</h3>
        <div className="chart-container">
          <Bar data={barChartData} options={barOptions} />
        </div>
      </Card>

      <Card className="chart-card">
        <h3 className="chart-title">Category Distribution</h3>
        <div className="chart-container chart-container-small">
          <Doughnut data={doughnutData} options={doughnutOptions} />
        </div>
      </Card>
    </div>
  );
};

export default ProgressCharts;
