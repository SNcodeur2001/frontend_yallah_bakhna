import React, { useEffect } from 'react';
import { useTask } from '../../contexts/TaskContext';
import TaskCard from './TaskCard';
import LoadingSpinner from '../common/LoadingSpinner';
import { FileText, Sparkles } from 'lucide-react';

const TaskList = () => {
  const { filteredTasks, loading, fetchTasks } = useTask();

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  if (loading) return <LoadingSpinner />;

  return (
    <div className="space-y-8">
      {filteredTasks.length === 0 ? (
        <div className="text-center py-16 fade-in">
          <div className="relative mx-auto w-24 h-24 mb-6">
            <div className="absolute inset-0 bg-gradient-to-br from-primary-400 to-accent-400 rounded-2xl opacity-20 animate-pulse-slow"></div>
            <div className="relative w-full h-full bg-gradient-to-br from-primary-50 to-accent-50 rounded-2xl flex items-center justify-center border-2 border-primary-100">
              <FileText className="w-10 h-10 text-primary-400" />
            </div>
            <div className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-br from-accent-400 to-primary-400 rounded-full flex items-center justify-center animate-bounce-subtle">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
          </div>
          <h3 className="text-xl font-semibold text-secondary-900 mb-2">
            Aucune tâche trouvée
          </h3>
          <p className="text-secondary-600 max-w-sm mx-auto leading-relaxed">
            Commencez par créer votre première tâche pour organiser votre travail efficacement.
          </p>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredTasks.map((task, index) => (
            <div
              key={task.id}
              className="slide-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <TaskCard task={task} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default TaskList;