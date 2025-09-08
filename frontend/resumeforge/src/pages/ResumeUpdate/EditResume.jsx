import React, { useEffect, useRef, useState } from 'react'
import {useNavigate, useParams} from 'react-router-dom'
import {
  LuArrowLeft,
  LuArrowRight,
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
import StepProgress from '../../components/StepProgress'
import ProfileInfoForm from './Forms/ProfileInfoForm'
import ContactInfoForm from './Forms/ContactInfoForm'
import WorkExperienceForm from './Forms/WorkExperienceForm'
import EducationDetailForm from './Forms/EducationDetailForm'
import SkillsInfoForm from './Forms/SkillsInfoForm'

const EditResume = () => {
  const { resumeId } = useParams()
  const navigate = useNavigate()

  const resumeRef = useRef(null)
  const resumeDownloadRef = useRef(null)

  const [baseWidth, setBaseWidth] = useState(800);

  const [openThemeSelector, setOpenThemeSelector] = useState(false);

  const [openPreviesModal, setOpenPreviewModal] = useState(false);

  const [currentPage, setCurrentPage] = useState("skills");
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

  const renderForm = () => { 
    switch (currentPage) {
      case "profile-info":
        return (
          <ProfileInfoForm 
            profileData ={resumeData?.profileInfo}
            updateSection ={(key, value) => {
              updateSection("profileInfo", key, value);
            }}
            onNext = {validateAndNext}
          />
        );

        case "contact-info":
          return(
            <ContactInfoForm
              contactInfo={resumeData?.contactInfo}
              updateSection={(key, value) => {
                updateSection("contactInfo", key, value);
              }}
            />
          );

          case "work-experience":
            return (
              <WorkExperienceForm
                workExperience={resumeData?.workExperience}
                updateArrayItem = {(index, key, value) => {
                  updateArrayItem("workExperience", index, key, value);
                }}
                addArrayItem = {(newItem) => addArrayItem("workExperience", newItem) }
                removeArrayItem = {(index) => 
                  removeArrayItem("workExperience", index)
                }
              />
            );


            case "education -info":
              return (
                <EducationDetailForm
                  educationInfo={resumeData?.education}
                  updateArrayItem = {(index, key, value) => {
                    updateArrayItem("education", index, key, value);
                  }}
                  addArrayItem = {(newItem) => addArrayItem("education", newItem) }
                  removeArrayItem = {(index) =>
                    removeArrayItem("education", index)
                  }
                />
              );

              case "skills":
                return (
                  < SkillsInfoForm
                    skillsInfo={resumeData?.skills}
                    updateArrayItem = {(index, key, value) => {
                      updateArrayItem("skills", index, key, value);
                    }}
                    addArrayItem = {(newItem) => addArrayItem("skills", newItem) }
                    removeArrayItem = {(index) =>
                      removeArrayItem("skills", index)
                    }
                  />
                )

        default:
          return null
    }
  };

  //Update simple nested objects
  const updateSection = (section, key, value) => {
    setResumeData((prev) => ({
      ...prev,
      [section]: {
        ...prev[section],
        [key]: value,
      },
    }));  
  };

  // Update nested objects with arrays
  const updateArrayItem = (section, index, key, value) => {
    setResumeData((prev) => {
      const updatedArray = [...prev[section]];

      if(key === null){
        updatedArray[index] = value;
      }else{
        updatedArray[index] = {
          ...updatedArray[index],
          [key]: value,
        };
      }
      return {
        ...prev,
        [section]: updatedArray,
      };
    });
  };

  //Add item to array
  const addArrayItem = (section, newItem) => {
    setResumeData((prev) => ({
      ...prev,
      [section]: [...prev[section], newItem],
    }));
  };

  // Remove item from array
  const removeArrayItem = (section, index) => {
    setResumeData((prev) => {
      const updatedArray = [...prev[section]];
      updatedArray.splice(index, 1);
      return {
        ...prev,
        [section]: updatedArray,
      };
    });
  };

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

          <div className='flex items-center gap-4'>
            <button
              className='btn-small-light'
              onClick={() => setOpenThemeSelector(true)}
            >
              <LuPalette className='text-[16px]' />
              <span className='hidden md:block'>Change Theme</span>
            </button>

            <button className='btn-small-light' onClick={handleDeleteResume}>
              <LuTrash2 className='text-[16px]' />
              <span className='hidden md:block'>Delete Resume</span> 
            </button>

            <button 
              className='btn-small-light' 
              onClick={() => setOpenPreviewModal(true)}
            >
                <LuDownload className='text-[16px]' />
                <span className='hidden md:block'>Preview & Download Resume</span>
            </button>
          </div>
        </div>

        <div className='grid grid-cols-1 md:grid-cols-2 gap-5'>
          <div className='bg-white rounded-lg border border-purple-100 overflow-hidden'>

            <StepProgress progress={0} />
            {renderForm()}

            <div className='mx-5'>
              {errorMsg && (
                <div className='flex items-center gap-2 text-[11px] font-medium text-amber-600 bg-amber-100 px-2 py-0.5 my-1 rounded'>
                  <LuCircleAlert className='text-md' />{errorMsg}
                </div>
              )}

              <div className='flex items-center justify-between gap-3 mt-3 mb-5'>
                <button 
                  className='btn-small-light' 
                  onClick={goToPreviousPage}
                  disabled={isLoading}
                >
                  <LuArrowLeft className='text-[16px]' />
                  Back
                </button>

                <button 
                  className='btn-small-light' 
                  onClick={uploadResumeImage}
                  disabled={isLoading}
                >
                  <LuSave className='text-[16px]' />
                  {isLoading ? "Updating..." : "Save & Exit"}
                </button>

                <button
                className='btn-small'
                onClick={validateAndNext}
                disabled={isLoading}
                >
                  {currentPage === "additional-info" && (
                  <LuDownload className='text-[16px]' />
                  )}

                  {currentPage === "additional-info" 
                  ? "Preview & Download Resume" 
                  : "Next"}
                  {currentPage === "additional-info" && (
                    <LuArrowLeft className='text-[16px] rotate-180'/>
                  )}
                </button>
              </div>
            </div>
          </div>

          <div ref={resumeRef} className='h-[100vh]'>
            {/* Resume Template */}
          </div>
        </div>
      </div>
    </DasboardLayout>
  )
}

export default EditResume