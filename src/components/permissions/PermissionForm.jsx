import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { taskService } from '../../services/taskService';
import { useAuth } from '../../contexts/AuthContext';

const PermissionForm = ({ taskId, onClose, onAdd }) => {
  const { user: currentUser } = useAuth();
  const [formData, setFormData] = useState({
    userId: '',
    permission: 'READ_ONLY'
  });
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [loadingUsers, setLoadingUsers] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await taskService.getUsers();
        let usersData = response.data?.data || response.data || [];

        // Ensure usersData is an array
        if (!Array.isArray(usersData)) {
          usersData = [];
        }

        // Filter out the current user
        const filteredUsers = usersData.filter(user => user.id !== currentUser?.id);

        setUsers(filteredUsers);
      } catch (error) {
        console.error('Erreur lors du chargement des utilisateurs:', error);
        // Set some mock users for development (excluding current user)
        const mockUsers = [
          { id: 1, prenom: 'Alice', nom: 'Dupont', login: 'alice.dupont' },
          { id: 2, prenom: 'Bob', nom: 'Martin', login: 'bob.martin' },
          { id: 3, prenom: 'Claire', nom: 'Dubois', login: 'claire.dubois' }
        ];

        // Filter out current user from mock data too
        const filteredMockUsers = mockUsers.filter(user => user.id !== currentUser?.id);
        setUsers(filteredMockUsers);
      } finally {
        setLoadingUsers(false);
      }
    };

    fetchUsers();
  }, [currentUser]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const permissionData = {
        userId: parseInt(formData.userId),
        permission: formData.permission
      };
      const response = await taskService.addPermission(taskId, permissionData);
      // Handle different response structures
      const newPermission = response.data?.data || response.data;
      if (newPermission) {
        onAdd(newPermission);
      }
      onClose();
    } catch (error) {
      setError(error.message || 'Erreur lors de l\'ajout de la permission');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-gray-500 bg-opacity-75 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full">
        <div className="flex justify-between items-center p-4 border-b">
          <h2 className="text-lg font-medium">Ajouter une permission</h2>
          <button onClick={onClose}>
            <X className="w-5 h-5 text-gray-400" />
          </button>
        </div>

        {error && (
          <div className="p-4 bg-red-50 border-l-4 border-red-400">
            <p className="text-sm text-red-700">{error}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="p-4 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Sélectionner un utilisateur
            </label>
            {loadingUsers ? (
              <div className="mt-1 flex items-center">
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary-500"></div>
                <span className="ml-2 text-sm text-gray-500">Chargement des utilisateurs...</span>
              </div>
            ) : (
              <select
                value={formData.userId}
                onChange={(e) => setFormData({ ...formData, userId: e.target.value })}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500"
                required
              >
                <option value="">Choisir un utilisateur...</option>
                {users.map((user) => (
                  <option key={user.id} value={user.id}>
                    {user.prenom} {user.nom} (@{user.login})
                  </option>
                ))}
              </select>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Type de permission
            </label>
            <select
              value={formData.permission}
              onChange={(e) => setFormData({ ...formData, permission: e.target.value })}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500"
            >
              <option value="READ_ONLY">Lecture seule</option>
              <option value="MODIFY_ONLY">Modification</option>
              <option value="FULL_ACCESS">Accès complet</option>
            </select>
          </div>

          <div className="flex justify-end space-x-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
            >
              Annuler
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-4 py-2 border rounded-md shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 disabled:opacity-50"
            >
              {loading ? 'Ajout...' : 'Ajouter'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PermissionForm;