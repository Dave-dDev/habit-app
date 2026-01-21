import React from 'react';
import { 
  TrendingUp, 
  Award, 
  Lightbulb, 
  Target,
  Calendar
} from 'lucide-react';
import { 
  getBestPerformingHabits, 
  detectPatterns,
  calculateConsistencyScore 
} from '../../utils/analyticsUtils';
import Card from '../shared/Card';
import './InsightsPanel.css';

const InsightsPanel = ({ habits, days }) => {
  const bestHabits = getBestPerformingHabits(habits, days);
  const topHabit = bestHabits[0];
  const patterns = topHabit ? detectPatterns(topHabit) : null;

  const insights = [];

  // Best performing habit
  if (topHabit) {
    insights.push({
      icon: <Award size={20} />,
      color: '#F59E0B',
      title: 'Top Performer',
      description: `${topHabit.name} has a ${topHabit.stats.completionRate}% completion rate!`
    });
  }

  // Pattern insights
  if (patterns && patterns.insights.length > 0) {
    patterns.insights.forEach(insight => {
      insights.push({
        icon: <Lightbulb size={20} />,
        color: '#8B5CF6',
        title: 'Pattern Detected',
        description: insight
      });
    });
  }

  // Consistency insights
  const highConsistencyHabits = habits.filter(h => 
    calculateConsistencyScore(h, days) >= 80
  );

  if (highConsistencyHabits.length > 0) {
    insights.push({
      icon: <TrendingUp size={20} />,
      color: '#10B981',
      title: 'Great Consistency',
      description: `You have ${highConsistencyHabits.length} habit${highConsistencyHabits.length > 1 ? 's' : ''} with 80%+ consistency!`
    });
  }

  // Streak insights
  const longestStreak = Math.max(...habits.map(h => h.currentStreak || 0), 0);
  if (longestStreak >= 7) {
    insights.push({
      icon: <Target size={20} />,
      color: '#3B82F6',
      title: 'Impressive Streak',
      description: `Your longest current streak is ${longestStreak} days!`
    });
  }

  // Improvement suggestions
  const lowPerformingHabits = habits.filter(h => {
    const completions = h.completions?.length || 0;
    return completions > 0 && calculateConsistencyScore(h, days) < 50;
  });

  if (lowPerformingHabits.length > 0) {
    insights.push({
      icon: <Calendar size={20} />,
      color: '#EF4444',
      title: 'Room for Improvement',
      description: `${lowPerformingHabits.length} habit${lowPerformingHabits.length > 1 ? 's need' : ' needs'} more attention`
    });
  }

  if (insights.length === 0) {
    insights.push({
      icon: <Lightbulb size={20} />,
      color: '#8B5CF6',
      title: 'Keep Going!',
      description: 'Track more habits to unlock personalized insights'
    });
  }

  return (
    <div className="insights-panel">
      <h2 className="insights-title">Insights & Recommendations</h2>
      <div className="insights-grid">
        {insights.map((insight, index) => (
          <Card key={index} className="insight-card">
            <div className="insight-icon" style={{ background: insight.color }}>
              {insight.icon}
            </div>
            <div className="insight-content">
              <h3 className="insight-title">{insight.title}</h3>
              <p className="insight-description">{insight.description}</p>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default InsightsPanel;
