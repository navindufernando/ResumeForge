const fs = require('node:fs');
const path = require('node:path');
const Resume = require('../models/Resume');
// @desc Create a new resume
// @route POST /api/resume
// @access Private
const createResume = async (req, res) => {
    try {
        const { title} = req.body;
        if (!title?.trim()) {
            return res.status(400).json({ message: "Resume title is required" });
        }

        // Default template for the resume
        const defaultResumeDate = {
            profileInfo:{
                profileImg: null,
                profilePreviewUrl: "",
                fullName: "",
                designation: "",
                summary: "",
            },
            contactInfo: {
                email: "",
                phone: "",
                address: "",
                linkedIn: "",
                github: "",
                website: "",
            },
            workExperience: [
                {
                    companyName: "",
                    designation: "",
                    startDate: "",
                    endDate: "",
                    description: "",
                },
            ],
            education: [
                {
                    degree: "",
                    institutionName: "",
                    startDate: "",
                    endDate: "",
                    description: "",
                },
            ],
            skills: [
                {
                    skillName: "",
                    proficiency: "Beginner",
                },
            ],
            projects: [
                {
                    projectName: "",
                    description: "",
                    github: "",
                    liveDemo: "",
                    technologies: "",
                },
            ],
            certifications: [
                {
                    certificationName: "",
                    issuingOrganization: "",
                    issueDate: "",
                },
            ],
            languages: [
                {
                    languageName: "",
                    proficiency: "Intermediate",
                },
            ],
            interests: [""],
        };

        const newResume = await Resume.create({
            userId: req.user.id,
            title: title.trim(),
            ...defaultResumeDate,
        });

        res.status(201).json(newResume);
    } catch (error) {
        res
        .status(500)
        .json({ message:"Faild to create resume", error: error.message });
    }
};

// @desc Get the user's resume
// @route GET /api/resume
// @access Private
const getUserResumes = async (req, res) => {
    try {
        const resumes = await Resume.find({ userId: req.user._id }).sort({updatedAt: -1});
        res.json(resumes);
    } catch (error) {
        res
        .status(500)
        .json({ message:"Faild to create resume", error: error.message });
    }
};

// @desc Get a resume by ID
// @route GET /api/resume/:id
// @access Private
const getResumeById = async (req, res) => { 
    try {
        const resume = await Resume.findOne({_id: req.params.id, userId: req.user._id});

        if (!resume) {
            return res.status(404).json({ message: "Resume not found" });
        }
        res.json(resume);
    } catch (error) {
        res
        .status(500)
        .json({ message:"Faild to create resume", error: error.message });
    } 
}; 

// @desc Update a resume by ID
// @route PUT /api/resume/:id
// @access Private
const updateResume = async (req, res) => {
    try {
        const resume = await Resume.findOne({ 
            _id: req.params.id, 
            userId: req.user._id 
        });

        if (!resume) {
            return res.status(404).json({ message: "Resume not found or Unauthorized" });
        }

        // Merge the update data with the existing resume
        Object.assign(resume, req.body);

        // Save the updated resume
        const savedResume = await resume.save();

        res.json(savedResume);
    } catch (error) {
        res
        .status(500)
        .json({ message:"Faild to create resume", error: error.message });
    }
};

// @desc Delete a resume by ID
// @route DELETE /api/resume/:id
// @access Private
const deleteResume = async (req, res) => {
    try {
        const resume = await Resume.findOne({ 
            _id: req.params.id, 
            userId: req.user._id 
        });

        if (!resume) {
            return res.status(404).json({ message: "Resume not found or Unauthorized" });
        }

        // If the resume has a profile image, delete it from the filesystem
        const uploadsFolder = path.join(__dirname, '..', 'uploads');
        const baseUrl = `${req.protocol}://${req.get('host')}`;

        if (resume.thumbnailLink) {
            const oldThumbnail = path.join(uploadsFolder, path.basename(resume.thumbnailLink));
            if (fs.existsSync(oldThumbnail))
                fs.unlinkSync(oldThumbnail);
        }

        if (resume.profileInfo?.profilePreviewUrl) {
            const oldProfile = path.join(uploadsFolder, path.basename(resume.profileInfo.profilePreviewUrl));
            if (fs.existsSync(oldProfile))
                fs.unlinkSync(oldProfile);
        }
        // Delete the resume
        const deleted = await Resume.deleteOne ({
            _id: req.params.id, 
            userId: req.user._id 
        });

        if (deleted.deletedCount === 0) {
            return res.status(404).json({ message: "Resume not found or Unauthorized" });
        }

        res.json ({ message: "Resume deleted successfully" });
    } catch (error) {
        res
        .status(500)
        .json({ message:"Faild to create resume", error: error.message });
    }
};

module.exports = {
    createResume,
    getUserResumes,
    getResumeById,
    updateResume,
    deleteResume,
};