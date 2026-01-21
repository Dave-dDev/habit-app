import React, { useState } from 'react';
import { useHabits } from '../../contexts/HabitContext';
import Button from '../shared/Button';
import { habitColors, habitIcons, categories } from '../../data/defaultHabits';
import * as Icons from 'lucide-react';
import './HabitForm.css';

const HabitForm = ({ habit, onClose }) => {
  const { addHabit, updateHabit } = useHabits();
  
  const [formData, setFormData] = useState({
    name: habit?.name || '',
    description: habit?.description || '',
    category: habit?.category || 'General',
    color: habit?.color || habitColors[0],
    icon: habit?.icon || 'Target',
    frequency: habit?.frequency || 'daily'
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) {
      newErrors.name = 'Habit name is required';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!validate()) return;

    if (habit) {
      updateHabit(habit.id, formData);
    } else {
      addHabit(formData);
    }
    
    onClose();
  };

  return (
    <form className="habit-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="name" className="form-label">
          Habit Name *
        </label>
        <input
          type="text"
          id="name"
          name="name"
          className={`form-input ${errors.name ? 'error' : ''}`}
          value={formData.name}
          onChange={handleChange}
          placeholder="e.g., Morning Exercise"
        />
        {errors.name && <span className="error-message">{errors.name}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="description" className="form-label">
          Description
        </label>
        <textarea
          id="description"
          name="description"
          className="form-input form-textarea"
          value={formData.description}
          onChange={handleChange}
          placeholder="Add a description (optional)"
          rows="3"
        />
      </div>

      <div className="form-group">
        <label htmlFor="category" className="form-label">
          Category
        </label>
        <select
          id="category"
          name="category"
          className="form-input"
          value={formData.category}
          onChange={handleChange}
        >
          {categories.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label className="form-label">Icon</label>
        <div className="icon-picker">
          {habitIcons.map(iconName => {
            const IconComponent = Icons[iconName];
            return (
              <div
                key={iconName}
                className={`icon-container ${formData.icon === iconName ? 'selected' : ''}`}
                onClick={() => setFormData(prev => ({ ...prev, icon: iconName }))}
                style={{ background: formData.icon === iconName ? formData.color : '' }}
              >
                <IconComponent size={20} />
                <span className="icon-name">{iconName}</span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="form-group">
        <label className="form-label">Color</label>
        <div className="color-picker">
          {habitColors.map(color => (
            <button
              key={color}
              type="button"
              className={`color-option ${formData.color === color ? 'selected' : ''}`}
              style={{ background: color }}
              onClick={() => setFormData(prev => ({ ...prev, color }))}
            >
              {formData.color === color && <Icons.Check size={16} color="white" />}
            </button>
          ))}
        </div>
      </div>

      <div className="form-actions">
        <Button
          type="button"
          variant="secondary"
          onClick={onClose}
        >
          Cancel
        </Button>
        <Button
          type="submit"
          variant="primary"
        >
          {habit ? 'Update Habit' : 'Create Habit'}
        </Button>
      </div>
    </form>
  );
};

export default HabitForm;
