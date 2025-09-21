import React, { useState, useEffect, useCallback } from 'react';
import { Plus, Image, Download, Trash2 } from 'lucide-react';
import { attachmentService } from '../../services/attachmentService';
import AttachmentUpload from './AttachmentUpload';

const AttachmentList = ({ taskId }) => {
  const [attachments, setAttachments] = useState([]);
  const [showUpload, setShowUpload] = useState(false);
  const [loading, setLoading] = useState(true);

  const fetchAttachments = useCallback(async () => {
    try {
      const response = await attachmentService.getAttachments(taskId);
      setAttachments(response.data.data);
    } catch (error) {
      console.error('Erreur:', error);
    } finally {
      setLoading(false);
    }
  }, [taskId]);

  useEffect(() => {
    fetchAttachments();
  }, [fetchAttachments]);

  const handleDelete = async (attachmentId) => {
    if (confirm('Supprimer cette pièce jointe ?')) {
      try {
        await attachmentService.delete(attachmentId);
        setAttachments(attachments.filter(a => a.id !== attachmentId));
      } catch {
        alert('Erreur lors de la suppression');
      }
    }
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  if (loading) return <div>Chargement...</div>;

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-medium">Pièces jointes</h3>
        <button
          onClick={() => setShowUpload(!showUpload)}
          className="btn btn-primary flex items-center space-x-2"
        >
          <Plus className="w-4 h-4" />
          <span>Ajouter fichier</span>
        </button>
      </div>

      {showUpload && (
        <AttachmentUpload
          taskId={taskId}
          onUpload={(newAttachment) => {
            setAttachments([...attachments, newAttachment]);
            setShowUpload(false);
          }}
        />
      )}

      {attachments.length === 0 ? (
        <p className="text-gray-500 text-center py-4">Aucune pièce jointe</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {attachments.map((attachment) => (
            <div key={attachment.id} className="border rounded-lg p-4 space-y-3">
              <div className="aspect-square bg-gray-100 rounded-lg flex items-center justify-center overflow-hidden">
                <img
                  src={`http://localhost:3000${attachment.url}`}
                  alt={attachment.originalName}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.nextSibling.style.display = 'flex';
                  }}
                />
                <div className="hidden w-full h-full items-center justify-center">
                  <Image className="w-8 h-8 text-gray-400" />
                </div>
              </div>
              
              <div className="space-y-1">
                <p className="text-sm font-medium truncate">{attachment.originalName}</p>
                <p className="text-xs text-gray-500">{formatFileSize(attachment.size)}</p>
              </div>

              <div className="flex justify-between">
                <a
                  href={`http://localhost:3000${attachment.url}`}
                  download
                  className="text-primary-500 hover:text-primary-600 text-sm"
                >
                  <Download className="w-4 h-4 inline mr-1" />
                  Télécharger
                </a>
                <button
                  onClick={() => handleDelete(attachment.id)}
                  className="text-red-500 hover:text-red-600"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AttachmentList;