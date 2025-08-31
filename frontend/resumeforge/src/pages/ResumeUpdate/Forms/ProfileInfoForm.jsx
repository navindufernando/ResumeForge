import React from 'react'

import ProfilePhotoSelector from '../../../components/Inputs/ProfilePhotoSelector';
import Input from  '../../../components/Inputs/Input';

const ProfileInfoForm = ({profileData, updateSection,  onNext}) => {
  return (
    <div className="px-6 py-6 bg-white rounded-2xl shadow-sm border border-gray-100">
      <h2 className="text-xl font-semibold text-gray-900 mb-6">Personal Information</h2>

      <div className="space-y-6">
        <ProfilePhotoSelector
          image={profileData?.profileImg || profileData?.profilePreviewUrl}
          setImage={(value) => updateSection("profileImg", value)}
          preview={profileData?.profilePreviewUrl}
          setPreview={(value) => updateSection("profilePreviewUrl", value)}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            value={profileData.fullName || ""}
            onChange={({ target }) => updateSection("fullName", target.value)}
            label="Full Name"
            placeholder="Enter your full name"
            type="text"
          />

          <Input
            value={profileData.designation || ""}
            onChange={({ target }) => updateSection("designation", target.value)}
            label="Designation"
            placeholder="Enter your designation"
            type="text"
          />

          <div className="col-span-1 md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Summary</label>
            <textarea
              placeholder="Write a short introduction about yourself"
              className="w-full px-4 py-3 text-sm text-gray-900 bg-white border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 hover:border-gray-400 transition-all duration-200 resize-y"
              rows={4}
              value={profileData.summary || ""}
              onChange={({ target }) => updateSection("summary", target.value)}
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProfileInfoForm