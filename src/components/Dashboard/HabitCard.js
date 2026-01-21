import React from 'react';
import { useHabits } from '../../contexts/HabitContext';
import { CheckCircle, Circle, Edit2, Trash2, TrendingUp } from 'lucide-react';
import { getWeekDates, getDayName } from '../../utils/dateUtils';
import * as Icons from 'lucide-react';
import './HabitCard.css';

const HabitCard = ({ habit, onEdit, onDelete }) => {
  const { toggleCompletion } = useHabits();
  const weekDates = getWeekDates();
  
  const IconComponent = Icons[habit.icon] || Icons.Target;

  const handleToggle = (date) => {
    toggleCompletion(habit.id, date);
  };

  const isCompleted = (date) => {
    return habit.completions && habit.completions.includes(date);
  };

  return (
    <div className="habit-card" style={{ '--habit-color': habit.color }}>
      <div className="habit-card-header">
        <div className="habit-icon" style={{ background: habit.color }}>
          <IconComponent size={24} color="white" />
        </div>
        <div className="habit-info">
          <h3 className="habit-name">{habit.name}</h3>
          {habit.description && (
            <p className="habit-description">{habit.description}</p>
          )}
          <span className="habit-category">{habit.category}</span>
        </div>
        <div className="habit-actions">
          <button 
            className="habit-action-btn"
            onClick={() => onEdit(habit)}
            aria-label="Edit habit"
          >
            <Edit2 size={18} />
          </button>
          <button 
            className="habit-action-btn habit-action-delete"
            onClick={() => onDelete(habit.id)}
            aria-label="Delete habit"
          >
            <Trash2 size={18} />
          </button>
        </div>
      </div>

      <div className="habit-streak">
        <TrendingUp size={16} />
        <span className="streak-count">{habit.currentStreak || 0}</span>
        <span className="streak-label">day streak</span>
      </div>

      <div className="habit-week-grid">
        {weekDates.map((date) => {
          const completed = isCompleted(date);
          return (
            <button
              key={date}
              className={`week-day ${completed ? 'completed' : ''}`}
              onClick={() => handleToggle(date)}
              title={date}
            >
              <span className="day-name">{getDayName(date)}</span>
              <div className="day-indicator">
                {completed ? (
                  <CheckCircle size={20} />
                ) : (
                  <Circle size={20} />
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default HabitCard;
