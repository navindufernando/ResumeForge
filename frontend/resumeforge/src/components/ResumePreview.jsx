import React from 'react';

const Section = ({ title, children }) => {
  if (!children) return null;
  return (
    <section className="mt-5">
      <h3 className="text-sm font-bold uppercase tracking-wider text-gray-800 border-b border-gray-300 pb-1">{title}</h3>
      <div className="mt-2">{children}</div>
    </section>
  );
};

const ResumePreview = ({ data, color = '#5b21b6' }) => {
  const profile = data.profileInfo || {};
  const contact = data.contactInfo || {};

  return (
    <div className="w-full max-w-[800px] bg-white text-gray-800 shadow-lg" style={{ minHeight: '1120px' }}>
      <div className="px-10 pt-10 pb-7 text-white" style={{ backgroundColor: color }}>
        <h1 className="text-3xl font-bold">{profile.fullName || 'Your Name'}</h1>
        <p className="mt-1 text-lg opacity-90">{profile.designation || 'Your Designation'}</p>
      </div>

      <div className="grid grid-cols-[220px,1fr] min-h-[950px]">
        <aside className="bg-gray-50 px-6 py-8 border-r">
          {profile.profilePreviewUrl && (
            <img src={profile.profilePreviewUrl} alt="" className="w-28 h-28 rounded-full object-cover mx-auto mb-5 border-4 border-white shadow" />
          )}
          <Section title="Contact">
            <div className="space-y-1 text-xs break-words">
              {contact.address && <p>{contact.address}</p>}
              {contact.phone && <p>{contact.phone}</p>}
              {contact.email && <p>{contact.email}</p>}
              {contact.linkedIn && <p>{contact.linkedIn}</p>}
              {contact.github && <p>{contact.github}</p>}
              {contact.website && <p>{contact.website}</p>}
            </div>
          </Section>
          <Section title="Skills">
            {data.skills?.filter((item) => item.skillName).map((item, index) => (
              <p key={index} className="text-xs mb-1"><strong>{item.skillName}</strong>{item.proficiency ? ` - ${item.proficiency}` : ''}</p>
            ))}
          </Section>
          <Section title="Languages">
            {data.languages?.filter((item) => item.languageName).map((item, index) => (
              <p key={index} className="text-xs mb-1">{item.languageName}{item.proficiency ? ` - ${item.proficiency}` : ''}</p>
            ))}
          </Section>
          <Section title="Interests">
            {data.interests?.filter(Boolean).map((item, index) => <p key={index} className="text-xs mb-1">{item}</p>)}
          </Section>
        </aside>

        <main className="px-8 py-8">
          {profile.summary && (
            <Section title="Profile">
              <p className="text-sm leading-relaxed">{profile.summary}</p>
            </Section>
          )}
          <Section title="Work Experience">
            {data.workExperience?.filter((item) => item.companyName || item.designation).map((item, index) => (
              <div key={index} className="mb-4">
                <div className="flex justify-between gap-3">
                  <strong className="text-sm">{item.designation}</strong>
                  <span className="text-xs text-gray-500">{item.startDate}{item.endDate ? ` - ${item.endDate}` : ''}</span>
                </div>
                <p className="text-sm font-medium" style={{ color }}>{item.companyName}</p>
                {item.description && <p className="text-xs mt-1 leading-relaxed whitespace-pre-line">{item.description}</p>}
              </div>
            ))}
          </Section>
          <Section title="Education">
            {data.education?.filter((item) => item.degree || item.institutionName).map((item, index) => (
              <div key={index} className="mb-3">
                <div className="flex justify-between gap-3">
                  <strong className="text-sm">{item.degree}</strong>
                  <span className="text-xs text-gray-500">{item.startDate}{item.endDate ? ` - ${item.endDate}` : ''}</span>
                </div>
                <p className="text-sm" style={{ color }}>{item.institutionName}</p>
              </div>
            ))}
          </Section>
          <Section title="Projects">
            {data.projects?.filter((item) => item.projectName).map((item, index) => (
              <div key={index} className="mb-3">
                <strong className="text-sm">{item.projectName}</strong>
                {item.technologies && <p className="text-xs text-gray-500">{item.technologies}</p>}
                {item.description && <p className="text-xs mt-1">{item.description}</p>}
              </div>
            ))}
          </Section>
          <Section title="Certifications">
            {data.certifications?.filter((item) => item.certificationName).map((item, index) => (
              <p key={index} className="text-xs mb-1"><strong>{item.certificationName}</strong>{item.issuingOrganization ? ` - ${item.issuingOrganization}` : ''}{item.issueDate ? ` (${item.issueDate})` : ''}</p>
            ))}
          </Section>
        </main>
      </div>
    </div>
  );
};

export default ResumePreview;
