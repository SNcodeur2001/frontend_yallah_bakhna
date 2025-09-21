import React from 'react';
import { useTask } from '../../contexts/TaskContext';

const TaskFilters = () => {
  const { filter, setFilter, tasks } = useTask();

  const filterOptions = [
    { value: 'ALL', label: 'Toutes', count: tasks.length },
    { value: 'EN_ATTENTE', label: 'En attente', count: tasks.filter(t => t.status === 'EN_ATTENTE').length },
    { value: 'EN_COURS', label: 'En cours', count: tasks.filter(t => t.status === 'EN_COURS').length },
    { value: 'TERMINE', label: 'Terminées', count: tasks.filter(t => t.status === 'TERMINE').length }
  ];

  return (
    <div className="flex space-x-2 mb-6">
      {filterOptions.map((option) => (
        <button
          key={option.value}
          onClick={() => setFilter(option.value)}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            filter === option.value
              ? 'bg-primary-500 text-white'
              : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
          }`}
        >
          {option.label} ({option.count})
        </button>
      ))}
    </div>
  );
};

export default TaskFilters;