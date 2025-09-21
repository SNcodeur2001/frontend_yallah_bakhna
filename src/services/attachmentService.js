import api from './api';

export const attachmentService = {
  getAttachments: (taskId) => api.get(`/taches/${taskId}/attachments`),
  upload: (taskId, formData) => api.post(`/taches/${taskId}/attachments`, formData, {
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  }),
  delete: (attachmentId) => api.delete(`/taches/attachments/${attachmentId}`)
};