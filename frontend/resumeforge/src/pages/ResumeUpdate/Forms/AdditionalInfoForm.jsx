import React from 'react';
import Input from '../../../components/Inputs/Input';
import { LuPlus, LuTrash2 } from 'react-icons/lu';

const Section = ({ title, items, renderItem, addItem, removeItem, canRemove = true }) => (
  <div className="space-y-4">
    <h3 className="text-lg font-semibold">{title}</h3>
    {items?.map((item, index) => (
      <div key={index} className="border rounded-lg p-4">
        <div className="flex justify-end">
          {canRemove && items.length > 1 && (
            <button type="button" className="text-red-500" onClick={() => removeItem(index)}>
              <LuTrash2 />
            </button>
          )}
        </div>
        {renderItem(item, index)}
      </div>
    ))}
    <button type="button" className="flex items-center gap-2 text-purple-700" onClick={addItem}>
      <LuPlus /> Add {title.replace(/s$/, '')}
    </button>
  </div>
);

const AdditionalInfoForm = ({
  projects,
  certifications,
  languages,
  interests,
  updateArrayItem,
  addArrayItem,
  removeArrayItem,
}) => (
  <div className="p-5 space-y-8">
    <Section
      title="Projects"
      items={projects}
      removeItem={(index) => removeArrayItem('projects', index)}
      addItem={() => addArrayItem('projects', { projectName: '', description: '', technologies: '', github: '', liveDemo: '' })}
      renderItem={(item, index) => (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input label="Project Name" value={item.projectName || ''} onChange={({ target }) => updateArrayItem('projects', index, 'projectName', target.value)} placeholder="Portfolio Website" />
          <Input label="Technologies" value={item.technologies || ''} onChange={({ target }) => updateArrayItem('projects', index, 'technologies', target.value)} placeholder="React, Node.js" />
          <Input label="GitHub" value={item.github || ''} onChange={({ target }) => updateArrayItem('projects', index, 'github', target.value)} placeholder="https://github.com/..." />
          <Input label="Live Demo" value={item.liveDemo || ''} onChange={({ target }) => updateArrayItem('projects', index, 'liveDemo', target.value)} placeholder="https://..." />
          <div className="md:col-span-2">
            <label className="text-sm font-medium">Description</label>
            <textarea className="w-full p-2 border rounded" rows={3} value={item.description || ''} onChange={({ target }) => updateArrayItem('projects', index, 'description', target.value)} />
          </div>
        </div>
      )}
    />

    <Section
      title="Certifications"
      items={certifications}
      removeItem={(index) => removeArrayItem('certifications', index)}
      addItem={() => addArrayItem('certifications', { certificationName: '', issuingOrganization: '', issueDate: '' })}
      renderItem={(item, index) => (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Input label="Certification" value={item.certificationName || ''} onChange={({ target }) => updateArrayItem('certifications', index, 'certificationName', target.value)} placeholder="AWS Certified" />
          <Input label="Issuer" value={item.issuingOrganization || ''} onChange={({ target }) => updateArrayItem('certifications', index, 'issuingOrganization', target.value)} placeholder="Amazon Web Services" />
          <Input label="Issue Date" value={item.issueDate || ''} onChange={({ target }) => updateArrayItem('certifications', index, 'issueDate', target.value)} placeholder="MM/YYYY" />
        </div>
      )}
    />

    <Section
      title="Languages"
      items={languages}
      removeItem={(index) => removeArrayItem('languages', index)}
      addItem={() => addArrayItem('languages', { languageName: '', proficiency: 'Intermediate' })}
      renderItem={(item, index) => (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input label="Language" value={item.languageName || ''} onChange={({ target }) => updateArrayItem('languages', index, 'languageName', target.value)} placeholder="English" />
          <div>
            <label className="text-sm font-medium">Proficiency</label>
            <select className="w-full p-2 border rounded mt-2" value={item.proficiency || 'Intermediate'} onChange={({ target }) => updateArrayItem('languages', index, 'proficiency', target.value)}>
              <option>Beginner</option>
              <option>Intermediate</option>
              <option>Advanced</option>
              <option>Native</option>
            </select>
          </div>
        </div>
      )}
    />

    <Section
      title="Interests"
      items={interests}
      removeItem={(index) => removeArrayItem('interests', index)}
      addItem={() => addArrayItem('interests', '')}
      renderItem={(item, index) => (
        <Input label="Interest" value={typeof item === 'string' ? item : ''} onChange={({ target }) => updateArrayItem('interests', index, null, target.value)} placeholder="Open source, Photography" />
      )}
    />
  </div>
);

export default AdditionalInfoForm;
