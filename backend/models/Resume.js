const mongoose = require('mongoose');

const ResumeSchema = new mongoose.Schema(
    {
        userId: { 
            type: mongoose.Schema.Types.ObjectId, 
            ref: 'User', 
            required: true 
        },
        title: { 
            type: String, 
            required: true 
        },
        thumbnailLink: { 
            type: String,
        },
        template: { 
            theme: String, 
            colorPalette: [String] 
        },
        profileInfo: { 
            profilePreviewUrl: String, 
            profileImg: String,
            fullName: String,
            designation: String,
            summary: String, 
        },
        contactInfo: {
            email: String,
            phone: String,
            address: String,
            website: String,
            linkedin: String,
            github: String,
        },
        workExperience: [
            {
                companyName: String,
                designation: String,
                startDate: String,
                endDate: String,
                description: String,
            }
        ],
        education: [
            {
                degree: String,
                institutionName: String,
                startDate: String,
                endDate: String,
                description: String,
            }
        ],
        skills: [
            {
                skillName: String,
                proficiency: String,
            }
        ],
        projects: [
            {
                projectName: String,
                description: String,
                technologies: String,
                github: String,
                liveDemo: String,
            }
        ],
        certifications: [
            {
                certificationName: String,
                issuingOrganization: String,
                issueDate: String,
            }
        ],
        languages: [
            {
                languageName: String,
                proficiency: String,
            }
        ],
        interests: [String],
    },
    {
        timestamps: { createdAt: "createdAt", updatedAt: "updatedAt" },
    }
);

module.exports = mongoose.model("Resume", ResumeSchema);