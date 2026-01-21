import React, { useState } from 'react';
import { useHabits } from '../../contexts/HabitContext';
import ProgressCharts from './ProgressCharts';
import InsightsPanel from './InsightsPanel';
import { BarChart3 } from 'lucide-react';
import './Analytics.css';

const Analytics = () => {
  const { habits, getActiveHabits } = useHabits();
  const [timePeriod, setTimePeriod] = useState('30');
  
  const activeHabits = getActiveHabits();

  const periods = [
    { value: '7', label: 'Week' },
    { value: '30', label: 'Month' },
    { value: '90', label: '3 Months' },
    { value: '365', label: 'Year' }
  ];

  return (
    <div className="analytics">
      <div className="analytics-header">
        <div>
          <h1 className="page-title">Analytics</h1>
          <p className="page-subtitle">Track your progress and discover insights</p>
        </div>
        <div className="period-selector">
          {periods.map(period => (
            <button
              key={period.value}
              className={`period-btn ${timePeriod === period.value ? 'active' : ''}`}
              onClick={() => setTimePeriod(period.value)}
            >
              {period.label}
            </button>
          ))}
        </div>
      </div>

      {activeHabits.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-content">
            <BarChart3 size={64} strokeWidth={1.5} />
            <h2>No data yet</h2>
            <p>Start tracking habits to see your analytics and insights</p>
          </div>
        </div>
      ) : (
        <>
          <InsightsPanel habits={activeHabits} days={parseInt(timePeriod)} />
          <ProgressCharts habits={activeHabits} days={parseInt(timePeriod)} />
        </>
      )}
    </div>
  );
};

export default Analytics;
