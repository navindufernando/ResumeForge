import React from 'react'
import Input from '../../../components/Inputs/Input';

const ContactInfoForm = ({contactInfo, updateSection}) => {
  return (
    <div className='px-6 py-6 bg-white rounded-2xl shadow-sm border border-gray-100'>
        <h2 className='text-xl font-semibold text-gray-900 mb-6'>
            Contact Information
        </h2>

        <div className='mt-4 grid grid-cols-1 md:grid-cols-2 gap-4'>
            <div className='col-span-2'>
                <Input
                    label="Address"
                    placeholder="Enter your address"
                    type="text"
                    value={contactInfo.address || ""}
                    onChange={({ target }) => updateSection("address", target.value)}
                />
            </div>

            <Input
                label="Phone"
                placeholder="Enter your phone number"
                type="text"
                value={contactInfo.phone || ""}
                onChange={({ target }) => updateSection("phone", target.value)}
            />
            <Input

                label="Email"
                placeholder="Enter your email"
                type="email"
                value={contactInfo.email || ""}
                onChange={({ target }) => updateSection("email", target.value)}
            />
            <Input
                label="LinkedIn"
                placeholder="Enter your LinkedIn profile URL"
                type="text"
                value={contactInfo.linkedIn || ""}
                onChange={({ target }) => updateSection("linkedIn", target.value)}
            />
            <Input
                label="GitHub"
                placeholder="Enter your GitHub profile URL"
                type="text"
                value={contactInfo.github || ""}
                onChange={({ target }) => updateSection("github", target.value)}
            />

            <div className='md:col-span-2'>
                <Input
                    label="Portfolio/Website"
                    placeholder="Enter your personal website URL"
                    type="text"
                    value={contactInfo.website || ""}
                    onChange={({ target }) => updateSection("website", target.value)}
                />
            </div>
        </div>
    </div>
  )
}

export default ContactInfoForm