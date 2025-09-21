import React from 'react';
import { Calendar, User, MoreVertical, CheckCircle, Clock, Play } from 'lucide-react';
import { useTask } from '../../contexts/TaskContext';

const TaskCard = ({ task }) => {
  const { markAsComplete } = useTask();

  const statusConfig = {
    EN_ATTENTE: {
      icon: Clock,
      label: 'En attente',
      badge: 'badge-warning',
      gradient: 'from-warning-400 to-warning-500',
      bgColor: 'bg-warning-50'
    },
    EN_COURS: {
      icon: Play,
      label: 'En cours',
      badge: 'badge-primary',
      gradient: 'from-primary-400 to-primary-500',
      bgColor: 'bg-primary-50'
    },
    TERMINE: {
      icon: CheckCircle,
      label: 'Terminé',
      badge: 'badge-success',
      gradient: 'from-success-400 to-success-500',
      bgColor: 'bg-success-50'
    }
  };

  const status = statusConfig[task.status];
  const StatusIcon = status.icon;

  return (
    <div className={`card hover-lift group cursor-pointer ${status.bgColor} border-2 border-transparent hover:border-primary-200`}>
      {/* Status indicator bar */}
      <div className={`h-1 bg-gradient-to-r ${status.gradient} rounded-t-2xl mb-4`}></div>

      <div className="space-y-4">
        {/* Header */}
        <div className="flex justify-between items-start">
          <div className="flex-1 min-w-0">
            <h3 className="text-lg font-bold text-secondary-900 truncate group-hover:text-primary-700 transition-colors">
              {task.libelle}
            </h3>
            <div className="flex items-center mt-2">
              <div className={`status-indicator ${task.status === 'EN_ATTENTE' ? 'status-offline' : task.status === 'EN_COURS' ? 'status-online' : 'status-busy'}`}></div>
              <span className={`badge ${status.badge} text-xs`}>
                <StatusIcon className="w-3 h-3 mr-1" />
                {status.label}
              </span>
            </div>
          </div>
          <button className="text-secondary-400 hover:text-secondary-600 p-1 rounded-lg hover:bg-secondary-100 transition-all duration-200 opacity-0 group-hover:opacity-100">
            <MoreVertical className="w-4 h-4" />
          </button>
        </div>

        {/* Description */}
        {task.description && (
          <div className="bg-white/50 rounded-xl p-3 border border-secondary-100">
            <p className="text-secondary-700 text-sm line-clamp-2 leading-relaxed">
              {task.description}
            </p>
          </div>
        )}

        {/* Footer */}
        <div className="flex justify-between items-center pt-2 border-t border-secondary-100">
          <div className="flex items-center space-x-2 text-sm text-secondary-600">
            <div className="w-6 h-6 bg-gradient-to-br from-primary-400 to-accent-400 rounded-full flex items-center justify-center">
              <User className="w-3 h-3 text-white" />
            </div>
            <span className="font-medium">Vous</span>
          </div>

          <div className="flex space-x-2">
            {task.status !== 'TERMINE' && (
              <button
                onClick={() => markAsComplete(task.id)}
                className="btn btn-success text-xs px-3 py-1.5"
              >
                <CheckCircle className="w-3 h-3 mr-1" />
                Terminer
              </button>
            )}
            <button
              onClick={() => {/* ouvrir modal edit */}}
              className="btn btn-secondary text-xs px-3 py-1.5"
            >
              Modifier
            </button>
          </div>
        </div>

        {/* Progress indicator for tasks in progress */}
        {task.status === 'EN_COURS' && (
          <div className="w-full bg-secondary-200 rounded-full h-1.5 overflow-hidden">
            <div className="bg-gradient-to-r from-primary-400 to-primary-500 h-full rounded-full animate-pulse" style={{width: '65%'}}></div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TaskCard;