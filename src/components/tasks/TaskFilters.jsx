import React, { useState, useEffect } from 'react';
import { useTask } from '../../contexts/TaskContext';
import { Search, X } from 'lucide-react';

const TaskFilters = () => {
  const { filter, setFilter, searchTerm, setSearchTerm, tasks } = useTask();
  const [localSearchTerm, setLocalSearchTerm] = useState(searchTerm);

  // Update local search term when context changes
  useEffect(() => {
    setLocalSearchTerm(searchTerm);
  }, [searchTerm]);

  // Debounced search update
  useEffect(() => {
    const timer = setTimeout(() => {
      setSearchTerm(localSearchTerm);
    }, 300);

    return () => clearTimeout(timer);
  }, [localSearchTerm, setSearchTerm]);

  const handleClearSearch = () => {
    setLocalSearchTerm('');
    setSearchTerm('');
  };

  const filterOptions = [
    { value: 'ALL', label: 'Toutes', count: tasks.length },
    { value: 'EN_ATTENTE', label: 'En attente', count: tasks.filter(t => t.status === 'EN_ATTENTE').length },
    { value: 'EN_COURS', label: 'En cours', count: tasks.filter(t => t.status === 'EN_COURS').length },
    { value: 'TERMINE', label: 'Terminées', count: tasks.filter(t => t.status === 'TERMINE').length }
  ];

  return (
    <div className="space-y-4 mb-6">
      {/* Search Input */}
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Search className="h-5 w-5 text-gray-400" />
        </div>
        <input
          type="text"
          placeholder="Rechercher des tâches..."
          value={localSearchTerm}
          onChange={(e) => setLocalSearchTerm(e.target.value)}
          className="block w-full pl-10 pr-10 py-2 border border-gray-300 rounded-lg leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-primary-500 focus:border-primary-500"
        />
        {localSearchTerm && (
          <button
            onClick={handleClearSearch}
            className="absolute inset-y-0 right-0 pr-3 flex items-center"
          >
            <X className="h-5 w-5 text-gray-400 hover:text-gray-600" />
          </button>
        )}
      </div>

      {/* Filter Buttons */}
      <div className="flex flex-wrap gap-2">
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
    </div>
  );
};

export default TaskFilters;