import React, { useEffect, useRef, useState } from 'react';
import { LuUser, LuUpload, LuTrash } from 'react-icons/lu';

const ProfilePhotoSelector = ({ image, setImage, preview, setPreview }) => {
  const inputRef = useRef(null);
  const [previewUrl, setPreviewUrl] = useState(preview || null);

  useEffect(() => {
    setPreviewUrl(preview || null);
  }, [preview]);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      const newPreviewUrl = URL.createObjectURL(file);
      setPreviewUrl(newPreviewUrl);
      if (setPreview) {
        setPreview(newPreviewUrl);
      }
    }
  };

  const handleRemoveImage = () => {
    setImage(null);
    setPreviewUrl(null);
    if (setPreview) {
      setPreview(null);
    }
    if (inputRef.current) {
      inputRef.current.value = ''; // Clear the file input
    }
  };

  const onChooseFile = () => {
    inputRef.current.click();
  };

  return (
    <div className="flex justify-center mb-6">
      <input
        type="file"
        accept="image/*"
        ref={inputRef}
        onChange={handleImageChange}
        className="hidden"
      />
      <div className="relative w-20 h-20">
        {!image && !previewUrl ? (
          <div className="w-20 h-20 flex items-center justify-center bg-gray-100 rounded-full cursor-pointer hover:bg-gray-200 transition-colors">
            <LuUser className="text-4xl text-gray-500" />
            <button
              type="button"
              className="absolute bottom-0 right-0 w-8 h-8 flex items-center justify-center bg-gradient-to-r from-purple-300 to-purple-400 text-white rounded-full translate-x-1/2 translate-y-1/2 hover:bg-purple-500 transition-colors"
              onClick={onChooseFile}
            >
              <LuUpload size={16} />
            </button>
          </div>
        ) : (
          <div className="relative w-20 h-20">
            <img
              src={previewUrl || preview}
              alt="Profile photo"
              className="w-20 h-20 rounded-full object-cover border border-gray-200"
            />
            <button
              type="button"
              className="absolute bottom-0 right-0 w-8 h-8 flex items-center justify-center bg-red-500 text-white rounded-full translate-x-1/2 translate-y-1/2 hover:bg-red-600 transition-colors"
              onClick={handleRemoveImage}
            >
              <LuTrash size={16} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProfilePhotoSelector;