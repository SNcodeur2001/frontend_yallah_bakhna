import React, { useState } from 'react';
import { Check, Edit2, Trash2, Clock, AlertCircle, Eye } from 'lucide-react';
import { useTask } from '../../contexts/TaskContext';
import TaskForm from './TaskForm';
import { useNavigate } from 'react-router-dom';

const TaskCard = ({ task }) => {
  const { markAsComplete, deleteTask } = useTask();
  const [isLoading, setIsLoading] = useState(false);
  const [showEditForm, setShowEditForm] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleMarkComplete = async (e) => {
    e.stopPropagation();
    setIsLoading(true);
    setError(null);
    try {
      await markAsComplete(task.id);
    } catch (error) {
      setError(error.response?.data?.message || 'Erreur lors du marquage comme terminé');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (e) => {
    e.stopPropagation();
    if (window.confirm('Êtes-vous sûr de vouloir supprimer cette tâche ?')) {
      setIsLoading(true);
      setError(null);
      try {
        await deleteTask(task.id);
      } catch (error) {
        setError(error.response?.data?.message || 'Erreur lors de la suppression');
      } finally {
        setIsLoading(false);
      }
    }
  };

  return (
    <>
      <div className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200 border border-gray-200 overflow-hidden">
        <div className="p-4">
          {/* Affichage des erreurs */}
          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-md flex items-start space-x-2">
              <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-red-600">{error}</p>
            </div>
          )}

          {/* En-tête avec titre et status */}
          <div className="flex justify-between items-start mb-3">
            <h3 className="text-lg font-semibold text-gray-900 break-words flex-1 mr-3">
              {task.libelle}
            </h3>
            <span className={`px-2 py-1 rounded-full text-xs font-medium whitespace-nowrap ${
              task.status === 'TERMINE' 
                ? 'bg-green-100 text-green-800' 
                : 'bg-blue-100 text-blue-800'
            }`}>
              {task.status === 'TERMINE' ? 'Terminé' : 'En cours'}
            </span>
          </div>

          {/* Description */}
          <p className="text-gray-600 mb-4 break-words">{task.description}</p>

          {/* Barre d'actions */}
          <div className="flex flex-wrap justify-between items-center gap-3 pt-3 border-t border-gray-100">
            {/* Date et statut */}
            <div className="flex items-center text-sm text-gray-500 whitespace-nowrap">
              <Clock className="w-4 h-4 mr-1 flex-shrink-0" />
              <span>{new Date(task.createdAt).toLocaleDateString()}</span>
            </div>

            {/* Boutons d'action */}
            <div className="flex items-center gap-2 flex-wrap">
              {task.status !== 'TERMINE' && (
                <button
                  onClick={handleMarkComplete}
                  disabled={isLoading}
                  className="inline-flex items-center px-2 py-1 bg-green-50 text-green-700 text-sm font-medium rounded-md hover:bg-green-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:opacity-50"
                >
                  <Check className="w-4 h-4" />
                  <span className="sr-only">Terminer</span>
                </button>
              )}
              
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setShowEditForm(true);
                }}
                disabled={isLoading}
                className="inline-flex items-center px-2 py-1 bg-blue-50 text-blue-700 text-sm font-medium rounded-md hover:bg-blue-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50"
                title="Modifier"
              >
                <Edit2 className="w-4 h-4" />
                <span className="sr-only">Modifier</span>
              </button>

              <button
                onClick={handleDelete}
                disabled={isLoading}
                className="inline-flex items-center px-2 py-1 bg-red-50 text-red-700 text-sm font-medium rounded-md hover:bg-red-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 disabled:opacity-50"
                title="Supprimer"
              >
                <Trash2 className="w-4 h-4" />
                <span className="sr-only">Supprimer</span>
              </button>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  navigate(`/tasks/${task.id}`);
                }}
                className="inline-flex items-center px-2 py-1 bg-gray-50 text-gray-700 text-sm font-medium rounded-md hover:bg-gray-100"
                title="Voir les détails"
              >
                <Eye className="w-4 h-4" />
                <span className="sr-only">Détails</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Modal de modification */}
      {showEditForm && (
        <TaskForm
          task={task}
          onClose={() => setShowEditForm(false)}
          isEditing={true}
          onError={(errorMessage) => setError(errorMessage)}
        />
      )}
    </>
  );
};

export default TaskCard;