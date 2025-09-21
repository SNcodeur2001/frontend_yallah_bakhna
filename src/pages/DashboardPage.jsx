import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import TaskStats from '../components/tasks/TaskStats';
import TaskList from '../components/tasks/TaskList';
import TaskForm from '../components/tasks/TaskForm';
import TaskFilters from '../components/tasks/TaskFilters';
import { Plus, Sparkles, Target, TrendingUp } from 'lucide-react';

const DashboardPage = () => {
  const { user } = useAuth();
  const [showTaskForm, setShowTaskForm] = useState(false);

  return (
    <div className="space-y-8 fade-in">
      {/* Hero Header */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary-500 via-primary-600 to-accent-500 p-8 text-white shadow-2xl">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="absolute top-4 right-4 w-20 h-20 bg-white/15 rounded-full blur-xl animate-pulse-slow"></div>
        <div className="absolute bottom-4 left-4 w-16 h-16 bg-white/15 rounded-full blur-lg animate-bounce-subtle"></div>

        <div className="relative flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              <Sparkles className="w-6 h-6 animate-pulse" />
              <h1 className="text-3xl font-bold text-white">
                Bienvenue, {user?.prenom} {user?.nom}
              </h1>
            </div>
            <p className="text-white text-lg flex items-center space-x-2">
              <Target className="w-5 h-5" />
              <span>Gérez vos tâches efficacement et atteignez vos objectifs</span>
            </p>
          </div>

          <button
            onClick={() => setShowTaskForm(true)}
            className="btn bg-white text-primary-700 hover:bg-primary-50 shadow-lg hover:shadow-xl hover:scale-105 flex items-center space-x-2 px-6 py-3 text-base font-semibold"
          >
            <Plus className="w-5 h-5" />
            <span>Nouvelle tâche</span>
          </button>
        </div>
      </div>

      {/* Quick Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card-primary hover-lift">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-gradient-to-br from-success-500 to-success-600 rounded-xl flex items-center justify-center shadow-lg">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-sm font-medium text-success-700">Productivité</p>
              <p className="text-2xl font-bold text-success-900">+23%</p>
            </div>
          </div>
        </div>

        <div className="card hover-lift">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl flex items-center justify-center shadow-lg">
              <Target className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-sm font-medium text-primary-700">Tâches actives</p>
              <p className="text-2xl font-bold text-primary-900">12</p>
            </div>
          </div>
        </div>

        <div className="card-accent hover-lift">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-gradient-to-br from-accent-500 to-accent-600 rounded-xl flex items-center justify-center shadow-lg">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-sm font-medium text-accent-700">Tâches terminées</p>
              <p className="text-2xl font-bold text-accent-900">47</p>
            </div>
          </div>
        </div>
      </div>

      {/* Detailed Stats */}
      <TaskStats />

      {/* Filters Section */}
      <div className="card">
        <div className="flex items-center space-x-2 mb-4">
          <div className="w-8 h-8 bg-gradient-to-br from-secondary-400 to-secondary-500 rounded-lg flex items-center justify-center">
            <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
            </svg>
          </div>
          <h2 className="text-xl font-semibold text-secondary-900">Filtrer les tâches</h2>
        </div>
        <TaskFilters />
      </div>

      {/* Task List Section */}
      <div className="space-y-4">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-gradient-to-br from-primary-400 to-primary-500 rounded-lg flex items-center justify-center">
            <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
          </div>
          <h2 className="text-xl font-semibold text-secondary-900">Vos tâches</h2>
        </div>
        <TaskList />
      </div>

      {/* Task Form Modal */}
      {showTaskForm && (
        <TaskForm onClose={() => setShowTaskForm(false)} />
      )}
    </div>
  );
};

export default DashboardPage;