import React, { useState, useRef } from 'react';
import { Upload, X, Image, AlertCircle } from 'lucide-react';
import { attachmentService } from '../../services/attachmentService';
import { validateFile } from '../../utils/validation';
import ErrorMessage, { SuccessMessage } from '../common/ErrorMessage';

const AttachmentUpload = ({ taskId, onUpload }) => {
  const [dragActive, setDragActive] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const fileInputRef = useRef(null);

  const handleDrop = async (e) => {
    e.preventDefault();
    setDragActive(false);
    
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      await uploadFile(files[0]);
    }
  };

  const handleFileSelect = async (e) => {
    const files = e.target.files;
    if (files.length > 0) {
      await uploadFile(files[0]);
    }
    // Reset input value to allow selecting the same file again
    e.target.value = '';
  };

  const clearMessages = () => {
    setError(null);
    setSuccess(null);
  };

  const uploadFile = async (file) => {
    clearMessages();
    
    // Validate file
    const validationErrors = validateFile(file);
    if (validationErrors.length > 0) {
      setError(validationErrors[0].message);
      return;
    }

    setUploading(true);
    try {
      const formData = new FormData();
      formData.append('file', file);

      const response = await attachmentService.upload(taskId, formData);
      setSuccess(`Fichier "${file.name}" uploadé avec succès !`);
      onUpload?.(response.data.data);
      
      // Clear success message after 3 seconds
      setTimeout(() => setSuccess(null), 3000);
    } catch (uploadError) {
      let errorMessage = 'Erreur lors de l\'upload du fichier';
      
      if (uploadError.response?.data?.message) {
        errorMessage = uploadError.response.data.message;
      } else if (uploadError.response?.status === 413) {
        errorMessage = 'Le fichier est trop volumineux pour être uploadé';
      } else if (uploadError.response?.status === 415) {
        errorMessage = 'Type de fichier non supporté';
      } else if (uploadError.message) {
        errorMessage = uploadError.message;
      }
      
      setError(errorMessage);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-4">
      {error && (
        <ErrorMessage
          message={error}
          type="error"
          dismissible
          onDismiss={() => setError(null)}
        />
      )}
      
      {success && (
        <SuccessMessage
          message={success}
        />
      )}
      
      <div
        className={`border-2 border-dashed rounded-lg p-6 text-center transition-colors ${
          dragActive
            ? 'border-primary-500 bg-primary-50'
            : error
            ? 'border-red-300 bg-red-50'
            : 'border-gray-300 hover:border-gray-400'
        } ${uploading ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
        onDrop={handleDrop}
        onDragOver={(e) => e.preventDefault()}
        onDragEnter={() => setDragActive(true)}
        onDragLeave={() => setDragActive(false)}
        onClick={() => !uploading && fileInputRef.current?.click()}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileSelect}
          className="hidden"
        />
        
        <div className="space-y-2">
          {error ? (
            <AlertCircle className="w-8 h-8 text-red-400 mx-auto" />
          ) : (
            <Upload className="w-8 h-8 text-gray-400 mx-auto" />
          )}
          <p className="text-sm text-gray-600">
            {uploading ? (
              'Upload en cours...'
            ) : (
              <>
                Glissez une image ici ou{' '}
                <span className="text-primary-500 hover:text-primary-600 font-medium">
                  cliquez pour parcourir
                </span>
              </>
            )}
          </p>
          <p className="text-xs text-gray-500">
            Formats supportés: PNG, JPG, GIF, WebP (max 5MB)
          </p>
        </div>
      </div>

      {uploading && (
        <div className="flex items-center justify-center py-3 bg-blue-50 rounded-lg border border-blue-200">
          <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-primary-500"></div>
          <span className="ml-3 text-sm font-medium text-blue-700">
            Upload en cours, veuillez patienter...
          </span>
        </div>
      )}
    </div>
  );
};

export default AttachmentUpload;