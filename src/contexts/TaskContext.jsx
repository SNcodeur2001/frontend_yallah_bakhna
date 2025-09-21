/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useContext, useState, useEffect, useMemo, useCallback } from 'react';

const TaskContext = createContext();

// Mock data
const mockTasks = [
  {
    id: 1,
    libelle: 'Tâche exemple 1',
    description: 'Description de la tâche exemple',
    status: 'EN_COURS',
    createdAt: new Date().toISOString()
  },
  {
    id: 2,
    libelle: 'Tâche exemple 2',
    description: 'Une autre tâche',
    status: 'TERMINE',
    createdAt: new Date().toISOString()
  }
];

export const TaskProvider = ({ children }) => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [filter, setFilter] = useState('ALL');

  const fetchTasks = useCallback(async () => {
    setLoading(true);
    try {
      // Mock fetch - replace with actual API call
      setTimeout(() => {
        setTasks(mockTasks);
        setLoading(false);
      }, 500);
    } catch (error) {
      console.error('Error fetching tasks:', error);
      setLoading(false);
    }
  }, []);

  const createTask = async (taskData) => {
    try {
      const newTask = {
        id: Date.now(),
        ...taskData,
        status: 'EN_ATTENTE',
        createdAt: new Date().toISOString()
      };
      setTasks(prev => [...prev, newTask]);
      return newTask;
    } catch (error) {
      console.error('Error creating task:', error);
      throw error;
    }
  };

  const updateTask = async (id, taskData) => {
    try {
      setTasks(prev => prev.map(task =>
        task.id === id ? { ...task, ...taskData } : task
      ));
    } catch (error) {
      console.error('Error updating task:', error);
      throw error;
    }
  };

  const deleteTask = async (id) => {
    try {
      setTasks(prev => prev.filter(task => task.id !== id));
    } catch (error) {
      console.error('Error deleting task:', error);
      throw error;
    }
  };

  const markAsComplete = async (id) => {
    try {
      await updateTask(id, { status: 'TERMINE' });
    } catch (error) {
      console.error('Error marking task complete:', error);
      throw error;
    }
  };

  const filteredTasks = useMemo(() => {
    if (filter === 'ALL') return tasks;
    return tasks.filter(task => task.status === filter);
  }, [tasks, filter]);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const value = {
    tasks,
    filteredTasks,
    loading,
    filter,
    setFilter,
    fetchTasks,
    createTask,
    updateTask,
    deleteTask,
    markAsComplete
  };

  return (
    <TaskContext.Provider value={value}>
      {children}
    </TaskContext.Provider>
  );
};

export const useTask = () => {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error('useTask must be used within a TaskProvider');
  }
  return context;
};