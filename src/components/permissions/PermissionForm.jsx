import React, { useState } from 'react';
import { X } from 'lucide-react';
import { taskService } from '../../services/taskService';

const PermissionForm = ({ taskId, onClose, onAdd }) => {
  const [formData, setFormData] = useState({
    userId: '',
    permission: 'READ_ONLY'
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await taskService.addPermission(taskId, {
        userId: parseInt(formData.userId),
        permission: formData.permission
      });
      onAdd(response.data.data);
    } catch {
      alert('Erreur lors de l\'ajout');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-medium">Ajouter une permission</h3>
          <button onClick={onClose}>
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="form-label">ID Utilisateur *</label>
            <input
              type="number"
              value={formData.userId}
              onChange={(e) => setFormData({...formData, userId: e.target.value})}
              className="form-input"
              required
            />
          </div>

          <div>
            <label className="form-label">Permission</label>
            <select
              value={formData.permission}
              onChange={(e) => setFormData({...formData, permission: e.target.value})}
              className="form-input"
            >
              <option value="READ_ONLY">Lecture seule</option>
              <option value="MODIFY_ONLY">Modification seule</option>
              <option value="FULL_ACCESS">Accès complet</option>
            </select>
          </div>

          <div className="flex justify-end space-x-3">
            <button type="button" onClick={onClose} className="btn btn-secondary">
              Annuler
            </button>
            <button type="submit" disabled={loading} className="btn btn-primary">
              {loading ? 'Ajout...' : 'Ajouter'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PermissionForm;