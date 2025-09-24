import React, { useState } from 'react';
import { Image as ImageIcon } from 'lucide-react';

const AttachmentGallery = ({ attachments = [] }) => {
  const [selectedImage, setSelectedImage] = useState(null);

  const imageAttachments = attachments.filter(att => 
    att.mimeType?.startsWith('image/') || att.type?.startsWith('image/')
  );

  if (imageAttachments.length === 0) {
    return null;
  }

  return (
    <div className="mt-3 border-t border-gray-100 pt-3">
      <div className="flex gap-2 overflow-x-auto pb-2">
        {imageAttachments.map((attachment) => (
          <div
            key={attachment.id}
            className="relative flex-shrink-0 w-16 h-16 group"
          >
            <img
              src={`${import.meta.env.VITE_API_URL}/uploads/images/${attachment.filename}`}
              alt={attachment.originalName}
              className="attachment-image"
              onClick={() => setSelectedImage(attachment)}
            />
          </div>
        ))}
      </div>

      {/* Modal pour l'aperçu en grand */}
      {selectedImage && (
        <div
          className="attachment-modal"
          onClick={() => setSelectedImage(null)}
        >
          <div className="max-w-4xl w-full max-h-[90vh] relative">
            <img
              src={`${import.meta.env.VITE_API_URL}/uploads/images/${selectedImage.filename}`}
              alt={selectedImage.originalName}
              className="w-full h-full object-contain rounded-lg"
            />
            <button
              onClick={() => setSelectedImage(null)}
              className="attachment-modal-close"
            >
              <ImageIcon className="w-6 h-6" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AttachmentGallery;