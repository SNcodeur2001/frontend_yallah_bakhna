import React, { useEffect, useState } from 'react';
import { useTask } from '../../contexts/TaskContext';
import TaskCard from './TaskCard';
import LoadingSpinner from '../common/LoadingSpinner';
import { FileText, Sparkles, ChevronLeft, ChevronRight } from 'lucide-react';

const TaskList = () => {
  const { filteredTasks, loading, fetchTasks } = useTask();
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 3;

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  // Réinitialiser la page courante quand les tâches filtrées changent
  useEffect(() => {
    setCurrentPage(1);
  }, [filteredTasks]);

  // Calcul des éléments de pagination
  const totalPages = Math.ceil(filteredTasks.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentTasks = filteredTasks.slice(startIndex, startIndex + itemsPerPage);

  // Fonctions de navigation
  const goToPage = (page) => {
    setCurrentPage(Math.max(1, Math.min(page, totalPages)));
  };

  const nextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const prevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="space-y-4">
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
        <>
          {/* Grille des tâches avec pagination */}
          <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {currentTasks.map((task, index) => (
              <div
                key={task.id}
                className="slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <TaskCard task={task} />
              </div>
            ))}
          </div>

          {/* Contrôles de pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between px-4 py-3 bg-white border-t border-gray-200 rounded-b-lg">
              <div className="text-sm text-gray-700">
                Page {currentPage} sur {totalPages} ({filteredTasks.length} tâche{filteredTasks.length !== 1 ? 's' : ''})
              </div>
              <div className="flex space-x-2">
                <button
                  onClick={prevPage}
                  disabled={currentPage === 1}
                  className="inline-flex items-center px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <ChevronLeft className="w-4 h-4 mr-1" />
                  Précédent
                </button>
                <button
                  onClick={nextPage}
                  disabled={currentPage === totalPages}
                  className="inline-flex items-center px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Suivant
                  <ChevronRight className="w-4 h-4 ml-1" />
                </button>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default TaskList;