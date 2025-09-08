import React from 'react';
import Input from '../../../components/Inputs/Input';
import { LuPlus, LuTrash2 } from 'react-icons/lu';

const WorkExperienceForm = ({ workExperience, updateArrayItem, addArrayItem, removeArrayItem }) => {
  return (
    <div className="p-5">
      <h2 className="text-xl font-bold mb-4">Work Experience</h2>

      <div className="space-y-6">
        {workExperience?.map((item, index) => (
          <div key={index} className="border p-4 rounded-lg">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Company"
                placeholder="ABC Pvt Ltd"
                type="text"
                value={item.companyName || ''} // Changed from experience.company
                onChange={({ target }) => updateArrayItem(index, 'companyName', target.value)}
              />
              <Input
                label="Designation"
                placeholder="Software Engineer"
                type="text"
                value={item.designation || ''} // Changed from experience.role
                onChange={({ target }) => updateArrayItem(index, 'designation', target.value)}
              />
              <Input
                label="Start Date"
                placeholder="MM/YYYY"
                type="text"
                value={item.startDate || ''}
                onChange={({ target }) => updateArrayItem(index, 'startDate', target.value)}
              />
              <Input
                label="End Date"
                placeholder="MM/YYYY or Present"
                type="text"
                value={item.endDate || ''}
                onChange={({ target }) => updateArrayItem(index, 'endDate', target.value)}
              />
            </div>

            <div className="mt-4">
              <label className="block text-sm font-medium">Description</label>
              <textarea
                placeholder="What did you do in this role?"
                className="w-full p-2 border rounded"
                rows={3}
                value={item.description || ''}
                onChange={({ target }) => updateArrayItem(index, 'description', target.value)}
              />
            </div>

            {workExperience.length > 1 && (
              <button
                type="button"
                className="mt-2 text-red-500 hover:text-red-700"
                onClick={() => removeArrayItem(index)}
              >
                <LuTrash2 />
              </button>
            )}
          </div>
        ))}

        <button
          type="button"
          className="mt-4 flex items-center gap-2 text-blue-500 hover:text-blue-700"
          onClick={() =>
            addArrayItem({
              companyName: '', // Changed from company
              designation: '',  // Changed from role
              startDate: '',
              endDate: '',
              description: '',
            })
          }
        >
          <LuPlus />
          <span>Add Work Experience</span>
        </button>
      </div>
    </div>
  );
};

export default WorkExperienceForm;