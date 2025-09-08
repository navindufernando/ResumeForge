import React from 'react';
import Input from '../../../components/Inputs/Input';
import { LuPlus, LuTrash2 } from 'react-icons/lu';

const SkillsInfoForm = ({
  skillsInfo,
  updateArrayItem,
  addArrayItem,
  removeArrayItem,
}) => {
  return (
    <div className="p-5">
      <h2 className="text-xl font-bold mb-4">Skills</h2>

      <div className="space-y-6">
        {skillsInfo?.map((skill, index) => (
          <div
            key={index}
            className="grid grid-cols-[2fr,1fr,auto] items-start gap-3 mb-4"
          >
            <div>
              <Input
                label="Skill Name"
                placeholder="JavaScript"
                type="text"
                value={skill.skillName || ''}
                onChange={({ target }) =>
                  updateArrayItem(index, 'skillName', target.value)
                }
                className="w-full p-2 border rounded text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">
                Proficiency ({skill.proficiency || 'Beginner'})
              </label>
              <select
                className="w-full p-2 border rounded text-sm"
                value={skill.proficiency || 'Beginner'}
                onChange={({ target }) =>
                  updateArrayItem(index, 'proficiency', target.value)
                }
              >
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
                <option value="Expert">Expert</option>
              </select>
            </div>

            {skillsInfo.length > 1 && (
              <button
                type="button"
                className="text-red-500 hover:text-red-700 mt-7"
                onClick={() => removeArrayItem(index)}
              >
                <LuTrash2 className="text-lg" />
              </button>
            )}
          </div>
        ))}

        <button
          className="mt-4 flex items-center gap-2 text-blue-500 hover:text-blue-700"
          onClick={() =>
            addArrayItem({
              skillName: '',
              proficiency: 'Beginner',
            })
          }
        >
          <LuPlus className="text-lg" />
          Add Skill
        </button>
      </div>
    </div>
  );
};

export default SkillsInfoForm;