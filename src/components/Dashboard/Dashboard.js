import React, { useState } from 'react';
import { useHabits } from '../../contexts/HabitContext';
import HabitCard from './HabitCard';
import QuickStats from './QuickStats';
import HabitForm from '../HabitForm/HabitForm';
import Modal from '../shared/Modal';
import Button from '../shared/Button';
import LoadingSpinner from '../shared/LoadingSpinner';
import { Plus, Filter } from 'lucide-react';
import './Dashboard.css';

const Dashboard = () => {
  const { habits, loading, deleteHabit, getActiveHabits, getCategories } = useHabits();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingHabit, setEditingHabit] = useState(null);
  const [filterCategory, setFilterCategory] = useState('All');

  const activeHabits = getActiveHabits();
  const categories = ['All', ...getCategories()];

  const filteredHabits = filterCategory === 'All'
    ? activeHabits
    : activeHabits.filter(h => h.category === filterCategory);

  const handleAddHabit = () => {
    setEditingHabit(null);
    setIsModalOpen(true);
  };

  const handleEditHabit = (habit) => {
    setEditingHabit(habit);
    setIsModalOpen(true);
  };

  const handleDeleteHabit = (id) => {
    if (window.confirm('Are you sure you want to delete this habit?')) {
      deleteHabit(id);
    }
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingHabit(null);
  };

  if (loading) {
    return <LoadingSpinner text="Loading your habits..." />;
  }

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <div>
          <h1 className="page-title">Dashboard</h1>
          <p className="page-subtitle">Track your daily habits and build consistency</p>
        </div>
        <Button
          variant="primary"
          icon={<Plus size={20} />}
          onClick={handleAddHabit}
        >
          Add Habit
        </Button>
      </div>

      <QuickStats habits={activeHabits} />

      <div className="dashboard-filters">
        <div className="filter-group">
          <Filter size={18} />
          <span>Filter:</span>
          {categories.map(category => (
            <button
              key={category}
              className={`filter-btn ${filterCategory === category ? 'active' : ''}`}
              onClick={() => setFilterCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {filteredHabits.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-content">
            <h2>No habits yet</h2>
            <p>Start building better habits by creating your first one!</p>
            <Button
              variant="primary"
              icon={<Plus size={20} />}
              onClick={handleAddHabit}
            >
              Create Your First Habit
            </Button>
          </div>
        </div>
      ) : (
        <div className="habits-grid">
          {filteredHabits.map(habit => (
            <HabitCard
              key={habit.id}
              habit={habit}
              onEdit={handleEditHabit}
              onDelete={handleDeleteHabit}
            />
          ))}
        </div>
      )}

      <Modal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title={editingHabit ? 'Edit Habit' : 'Create New Habit'}
        size="medium"
      >
        <HabitForm
          habit={editingHabit}
          onClose={handleCloseModal}
        />
      </Modal>
    </div>
  );
};

export default Dashboard;
