import React from 'react';
import Input from '../../../components/Inputs/Input';
import { LuPlus, LuTrash2 } from 'react-icons/lu';

const EducationDetailForm = ({
  educationInfo,
  updateArrayItem,
  addArrayItem,
  removeArrayItem,
}) => {
  return (
    <div className="p-5">
      <h2 className="text-xl font-bold mb-4">Education</h2>

      <div className="space-y-6">
        {educationInfo?.map((education, index) => (
          <div key={index} className="border p-4 rounded-lg">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Degree"
                placeholder="BEng Software Engineering"
                type="text"
                value={education.degree || ''}
                onChange={({ target }) => updateArrayItem(index, 'degree', target.value)}
              />
              <Input
                label="Institution"
                placeholder="University of ABC"
                type="text"
                value={education.institutionName || ''} // Changed from institution
                onChange={({ target }) => updateArrayItem(index, 'institutionName', target.value)}
              />
              <Input
                label="Start Date"
                placeholder="MM/YYYY"
                type="text"
                value={education.startDate || ''}
                onChange={({ target }) => updateArrayItem(index, 'startDate', target.value)}
              />
              <Input
                label="End Date"
                placeholder="MM/YYYY or Present"
                type="text"
                value={education.endDate || ''}
                onChange={({ target }) => updateArrayItem(index, 'endDate', target.value)}
              />
            </div>

            {            educationInfo.length > 1 && (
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
              degree: '',
              institutionName: '', // Changed from institution
              startDate: '',
              endDate: '',
            })
          }
        >
          <LuPlus />
          Add Education
        </button>
      </div>
    </div>
  );
};

export default EducationDetailForm;