import React, { useState, useEffect, useCallback } from 'react';
import { Plus, UserCheck, UserX } from 'lucide-react';
import { taskService } from '../../services/taskService';
import PermissionForm from './PermissionForm';

const PermissionsList = ({ taskId }) => {
  const [permissions, setPermissions] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);

  const fetchPermissions = useCallback(async () => {
    try {
      const response = await taskService.getTaskPermissions(taskId);
      setPermissions(response.data.data);
    } catch (error) {
      console.error('Erreur:', error);
    } finally {
      setLoading(false);
    }
  }, [taskId]);

  useEffect(() => {
    fetchPermissions();
  }, [fetchPermissions]);

  const handleRemovePermission = async (userId) => {
    if (confirm('Retirer cette permission ?')) {
      try {
        await taskService.removePermission(taskId, userId);
        setPermissions(permissions.filter(p => p.userId !== userId));
      } catch {
        alert('Erreur lors de la suppression');
      }
    }
  };

  const permissionLabels = {
    READ_ONLY: { label: 'Lecture seule', color: 'bg-gray-100 text-gray-800' },
    MODIFY_ONLY: { label: 'Modification', color: 'bg-blue-100 text-blue-800' },
    FULL_ACCESS: { label: 'Accès complet', color: 'bg-green-100 text-green-800' }
  };

  if (loading) return <div>Chargement...</div>;

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-medium">Permissions</h3>
        <button
          onClick={() => setShowForm(true)}
          className="btn btn-primary flex items-center space-x-2"
        >
          <Plus className="w-4 h-4" />
          <span>Ajouter permission</span>
        </button>
      </div>

      {permissions.length === 0 ? (
        <p className="text-gray-500 text-center py-4">Aucune permission accordée</p>
      ) : (
        <div className="space-y-3">
          {permissions.map((permission) => (
            <div key={permission.id} className="flex items-center justify-between p-3 border rounded-lg">
              <div className="flex items-center space-x-3">
                <UserCheck className="w-5 h-5 text-gray-400" />
                <div>
                  <p className="font-medium">
                    {permission.user.prenom} {permission.user.nom}
                  </p>
                  <p className="text-sm text-gray-500">@{permission.user.login}</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  permissionLabels[permission.permission].color
                }`}>
                  {permissionLabels[permission.permission].label}
                </span>
                <button
                  onClick={() => handleRemovePermission(permission.userId)}
                  className="text-red-500 hover:text-red-700 p-1"
                >
                  <UserX className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {showForm && (
        <PermissionForm
          taskId={taskId}
          onClose={() => setShowForm(false)}
          onAdd={(newPermission) => {
            setPermissions([...permissions, newPermission]);
            setShowForm(false);
          }}
        />
      )}
    </div>
  );
};

export default PermissionsList;