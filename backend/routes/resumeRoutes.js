const express = require("express");
const {
    createResume,
    getUserResumes,
    getResumeById,
    updateResume,
    deleteResume,
} = require("../controllers/resumeController");
const { protect } = require("../middlewares/authMiddleware");
const { uploadResumeImages } = require("../controllers/uploadImages");

const router = express.Router();


router.post("/", protect, createResume); // Create a new resume
router.get("/", protect, getUserResumes); // Get the user's resume
router.get("/:id", protect, getResumeById); // Get a resume by ID
router.put("/:id", protect, updateResume); // Update a resume by ID
router.put("/:id/upload-images", protect, uploadResumeImages); // Upload an image for a resume

router.delete("/:id", protect, deleteResume); // Delete a resume by ID

module.exports = router;