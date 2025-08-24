import React, { useEffect, useRef, useState } from 'react'
import {useNavigate, useParams} from 'react-router-dom'
import {
  LuArrowLeft,
  LuCircleAlert,
  LuDownload,
  LuPalette,
  LuSave,
  LuTrash2,
} from 'react-icons/lu'
import toast from 'react-hot-toast'
import DasboardLayout from '../../components/layouts/DasboardLayout'
import TitleInput from '../../components/Inputs/TitleInput'
import { useReactToPrint } from 'react-to-print'
import axiosInstance from '../../utils/axiosInstance'
import { API_URL } from '../../utils/apiPaths'

const EditResume = () => {
  const { resumeId } = useParams()
  const navigate = useNavigate()

  const resumeRef = useRef(null)
  const resumeDownloadRef = useRef(null)

  const [baseWidth, setBaseWidth] = useState(800);

  const [openThemeSelector, setOpenThemeSelector] = useState(false);

  const [openPreviesModal, setOpenPreviewModal] = useState(false);

  const [currentPage, setCurrentPage] = useState("profile-info");
  const [progress, setProgress] = useState(0);
  const [resumeData, setResumeData] = useState({
    title: "",
    thumbnailLink: "",
    profileInfo: {
      profileImg: "",
      profilePreviewUrl: "",
      fullName: "",
      designation: "",
      summary: ""
    },
    template: {
      theme:"",
      colorPlatte: "",
    },
    contactInfo: {
      email: "",
      phone: "",
      address: "",
      linkedIn: "",
      github: "",
      website: ""
    },
    workExperience: [
      {
        companyName: "",
        designation: "",
        startDate: "",
        endDate: "",
        description: ""
      }
    ],
    education: [
      {
        institutionName: "",
        degree: "",
        startDate: "",
        endDate: "",
        description: ""
      }
    ],
    skills: [
      {
        skillName: "",
        proficiency: ""
      }
    ],
    projects: [
      {
        projectName: "",
        description: "",
        technologies: ""
      }
    ],
    certifications: [
      {
        certificationName: "",
        issuingOrganization: "",
        issueDate: ""
      }
    ],
    languages: [
      {
        languageName: "",
        proficiency: ""
      }
    ],
    interests: [""],
  });

  const [errorMsg, setErrorMsg] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // validate inputs
  const validateAndNext = (e) => {};

  // Function to navigate to next page
  const goToNextPage = () => {};

  // Function to navigate to previous page
  const goToPreviousPage = () => {};

  const renderForm = () => {};

  //Update simple nested objects
  const updateSection = (section, key, value) => {};

  // Update nested objects with arrays
  const updateArrayItem = (section, index, key, value) => {};

  //Add item to array
  const addArrayItem = (section, newItem) => {};

  // Remove item from array
  const removeArrayItem = (section, index) => {};

  // fetch resume info by Id
  const fetchResumeDetailsById = async () => {
    try{
      const response = await axiosInstance.get(
        API_URL.RESUME.GET_BY_ID(resumeId)
      );

      if (response.data && response.data.profileInfo) {
        const resumeInfo = response.data;

        setResumeData ((prevState) => ({
          ...prevState,
          title: resumeInfo?.title || "Untitled Resume",
          template: resumeInfo?.template || prevState?.template,
          profileInfo: resumeInfo?.profileInfo || prevState?.profileInfo,
          contactInfo: resumeInfo?.contactInfo || prevState?.contactInfo,
          workExperience: 
            resumeInfo?.workExperience || prevState?.workExperience,
          education: resumeInfo?.education || prevState?.education,
          skills: resumeInfo?.skills || prevState?.skills,
          projects: resumeInfo?.projects || prevState?.projects,
          certifications: 
            resumeInfo?.certifications || prevState?.certifications,
          languages: resumeInfo?.languages || prevState?.languages, 
          interests: resumeInfo?.interests || prevState?.interests,
        }));
      }
    } catch (error) {
      console.error("Error fetching resume details:", error);
    }
  };

  // upload thumbnail image
  const uploadResumeImage = async (file) => {};

  const updateResumeDetails = async (thumbnailLink, profilePreviewUrl) => {};

  // Delete resume
  const handleDeleteResume = async () => {};

  // Download resume
  const reactToPrintFn = useReactToPrint ({contentRef: resumeDownloadRef});

  const updateBaseWidth = () => {};

  useEffect(() => {
    updateBaseWidth();
    window.addEventListener("resize", updateBaseWidth);

    if (resumeId) {
      fetchResumeDetailsById();
    }
    return () => {
      window.removeEventListener("resize", updateBaseWidth);
    };
  },[]);

  return (
    <DasboardLayout>
      <div className='container mx-auto'>
        <div className='flex iteams-center justify-between gap-5 bg-white rounded-lg border border-purple-100 py-3 px-4 mb-4'>
          <TitleInput 
            title={resumeData.title}
            setTitle={(value) => 
              setResumeData( (prevState ) => ({
                ...prevState,
                title: value,
              }))
            }
          />
        </div>
      </div>
    </DasboardLayout>
  )
}

export default EditResume