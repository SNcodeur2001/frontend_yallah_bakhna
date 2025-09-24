import React, { useState } from 'react';
import { useTask } from '../../contexts/TaskContext';
import { X, Check, AlertCircle } from 'lucide-react';
import { useFormValidation } from '../../hooks/useFormValidation';
import { ValidationSchemas } from '../../utils/validation';
import ErrorMessage, { FieldError, SuccessMessage } from '../common/ErrorMessage';
import UnifiedInput from '../common/UnifiedInput';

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
    setFieldError,
    resetForm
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
        // Reset form for creating another task instead of closing
        setTimeout(() => {
          setSuccessMessage('');
          // Reset form values completely
          resetForm({
            libelle: '',
            description: '',
            status: 'EN_ATTENTE'
          });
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
    <div className="task-form-modal">
      <div className="task-form-container">
        {/* Header */}
        <div className="task-form-header">
          <h3 className="task-form-title">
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
        <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-6">
          {successMessage && (
            <SuccessMessage message={successMessage} />
          )}

          <div className="space-y-4">
            <UnifiedInput
              type="text"
              label="Titre"
              placeholder=""
              required
              fieldProps={getFieldProps('libelle')}
              fieldError={getFieldErrorMessage('libelle')}
            />

            <UnifiedInput
              type="textarea"
              label="Description"
              placeholder="Description de la tâche..."
              rows={5}
              fieldProps={getFieldProps('description')}
              fieldError={getFieldErrorMessage('description')}
            />

            <UnifiedInput
              type="select"
              label="Statut"
              fieldProps={getFieldProps('status')}
              fieldError={getFieldErrorMessage('status')}
              options={[
                { value: 'EN_ATTENTE', label: 'En attente' },
                { value: 'EN_COURS', label: 'En cours' },
                { value: 'TERMINE', label: 'Terminé' }
              ]}
            />
          </div>

          {/* Actions */}
          <div className="task-form-actions">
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
              className="task-form-submit"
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

          {/* Success message with create another option */}
          {successMessage && !task && (
            <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-md">
              <div className="flex items-center justify-between">
                <span className="text-sm text-green-700">{successMessage}</span>
                <button
                  type="button"
                  onClick={() => {
                    setSuccessMessage('');
                    // Reset form values completely for creating another task
                    resetForm({
                      libelle: '',
                      description: '',
                      status: 'EN_ATTENTE'
                    });
                  }}
                  className="text-sm text-green-600 hover:text-green-800 font-medium"
                >
                  Créer une autre tâche
                </button>
              </div>
            </div>
          )}
        </form>
      </div>
    </div>
  );
};

export default TaskForm;