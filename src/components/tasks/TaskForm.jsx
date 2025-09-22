import React, { useState } from 'react';
import { useTask } from '../../contexts/TaskContext';
import { X, Check } from 'lucide-react';
import { useFormValidation } from '../../hooks/useFormValidation';
import { ValidationSchemas } from '../../utils/validation';
import ErrorMessage, { FieldError, SuccessMessage } from '../common/ErrorMessage';

const TaskForm = ({ task, onClose }) => {
  const { createTask, updateTask } = useTask();
  const [successMessage, setSuccessMessage] = useState('');
  const [error, setError] = useState(null);

  const {
    values,
    errors,
    touched,
    isValid,
    isSubmitting,
    handleChange,
    handleBlur,
    handleSubmit,
    getFieldProps,
    getFieldErrorMessage,
    hasFieldError,
    setFieldError
  } = useFormValidation(
    {
      libelle: task?.libelle || '',
      description: task?.description || '',
      status: task?.status || 'EN_ATTENTE'
    },
    ValidationSchemas.task,
    {
      validateOnChange: true,
      validateOnBlur: true,
      validateOnSubmit: true
    }
  );

  const onSubmit = async (formData) => {
    setError(null);
    try {
      if (task) {
        await updateTask(task.id, formData);
        setSuccessMessage('Tâche modifiée avec succès !');
        setTimeout(() => {
          onClose();
        }, 1500);
      } else {
        await createTask(formData);
        setSuccessMessage('Tâche créée avec succès !');
        setTimeout(() => {
          onClose();
        }, 1500);
      }
    } catch (error) {
      // Gérer les erreurs de validation
      if (error.response?.data?.errors) {
        error.response.data.errors.forEach(err => {
          if (err.field) {
            setFieldError(err.field, err.message);
          }
        });
      }
      
      // Gérer les erreurs de permission
      if (error.response?.status === 403) {
        setError(error.response.data.message || 'Vous n\'avez pas la permission de modifier cette tâche');
      }
    }
  };

  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-white rounded-xl shadow-xl max-w-md w-full mx-4 overflow-hidden">
        {/* Header */}
        <div className="bg-gray-50 px-6 py-4 border-b border-gray-200 flex justify-between items-center">
          <h3 className="text-lg font-semibold text-gray-900">
            {task ? 'Modifier la tâche' : 'Nouvelle tâche'}
          </h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-500"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Error Message */}
        {error && (
          <div className="p-4 bg-red-50 border-l-4 border-red-400">
            <div className="flex">
              <div className="flex-shrink-0">
                <AlertCircle className="h-5 w-5 text-red-400" />
              </div>
              <div className="ml-3">
                <p className="text-sm text-red-700">{error}</p>
              </div>
            </div>
          </div>
        )}

        {/* Form */}
        <form className="p-6 space-y-6">
          {successMessage && (
            <SuccessMessage message={successMessage} />
          )}

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Titre
              </label>
              <input
                type="text"
                {...getFieldProps('libelle')}
                className={`form-input block w-full ${hasFieldError('libelle') ? 'border-red-300 focus:border-red-500 focus:ring-red-500' : ''}`}
                required
              />
              <FieldError error={getFieldErrorMessage('libelle')} />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Description
              </label>
              <textarea
                {...getFieldProps('description')}
                className={`form-input block w-full h-32 ${hasFieldError('description') ? 'border-red-300 focus:border-red-500 focus:ring-red-500' : ''}`}
                placeholder="Description de la tâche..."
              />
              <FieldError error={getFieldErrorMessage('description')} />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Statut
              </label>
              <select
                {...getFieldProps('status')}
                className={`form-input block w-full ${hasFieldError('status') ? 'border-red-300 focus:border-red-500 focus:ring-red-500' : ''}`}
              >
                <option value="EN_ATTENTE">En attente</option>
                <option value="EN_COURS">En cours</option>
                <option value="TERMINE">Terminé</option>
              </select>
            </div>
          </div>

          {/* Actions */}
          <div className="flex justify-end space-x-3 pt-6 border-t border-gray-200">
            <button
              type="button"
              onClick={onClose}
              className="btn btn-secondary"
              disabled={isSubmitting}
            >
              Annuler
            </button>
            <button
              type="submit"
              onClick={handleSubmit(onSubmit)}
              className="btn btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={isSubmitting || !isValid}
            >
              {isSubmitting ? (
                <span className="flex items-center">
                  <svg className="animate-spin -ml-1 mr-2 h-4 w-4" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  {task ? 'Modification...' : 'Création...'}
                </span>
              ) : (
                <span className="flex items-center">
                  <Check className="w-4 h-4 mr-2" />
                  {task ? 'Modifier' : 'Créer'}
                </span>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TaskForm;