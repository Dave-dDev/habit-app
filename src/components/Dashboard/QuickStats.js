import React from 'react';
import { Target, TrendingUp, CheckCircle2, Award } from 'lucide-react';
import { calculateOverallStats } from '../../utils/analyticsUtils';
import Card from '../shared/Card';
import './QuickStats.css';

const QuickStats = ({ habits }) => {
  const stats = calculateOverallStats(habits);

  const statCards = [
    {
      icon: <Target size={24} />,
      label: 'Active Habits',
      value: stats.activeHabits,
      color: '#8B5CF6'
    },
    {
      icon: <CheckCircle2 size={24} />,
      label: 'Today\'s Progress',
      value: `${stats.todayCompletionRate}%`,
      color: '#10B981'
    },
    {
      icon: <TrendingUp size={24} />,
      label: 'Average Streak',
      value: stats.averageStreak,
      color: '#3B82F6'
    },
    {
      icon: <Award size={24} />,
      label: 'Longest Streak',
      value: stats.longestStreak,
      color: '#F59E0B'
    }
  ];

  return (
    <div className="quick-stats">
      {statCards.map((stat, index) => (
        <Card key={index} className="stat-card">
          <div className="stat-icon" style={{ background: stat.color }}>
            {stat.icon}
          </div>
          <div className="stat-content">
            <div className="stat-value">{stat.value}</div>
            <div className="stat-label">{stat.label}</div>
          </div>
        </Card>
      ))}
    </div>
  );
};

export default QuickStats;
