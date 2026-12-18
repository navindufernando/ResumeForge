import React, { useCallback, useEffect, useRef, useState } from 'react'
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
import AdditionalInfoForm from './Forms/AdditionalInfoForm'
import ResumePreview from '../../components/ResumePreview'
import Model from '../../components/Model'

const EditResume = () => {
  const { resumeId } = useParams()
  const navigate = useNavigate()

  const resumeRef = useRef(null)
  const resumeDownloadRef = useRef(null)

  const [baseWidth, setBaseWidth] = useState(800);

  const [openThemeSelector, setOpenThemeSelector] = useState(false);

  const [openPreviewModal, setOpenPreviewModal] = useState(false);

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

  const pages = [
    "profile-info",
    "contact-info",
    "work-experience",
    "education-info",
    "skills",
    "additional-info",
  ];

  // validate inputs
  const validateAndNext = () => {
    setErrorMsg("");

    if (currentPage === "profile-info" && !resumeData.profileInfo.fullName?.trim()) {
      setErrorMsg("Please enter your full name.");
      return;
    }

    if (currentPage === "contact-info" && resumeData.contactInfo.email &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(resumeData.contactInfo.email)) {
      setErrorMsg("Please enter a valid email address.");
      return;
    }

    const currentIndex = pages.indexOf(currentPage);
    if (currentIndex < pages.length - 1) {
      setCurrentPage(pages[currentIndex + 1]);
      setProgress(((currentIndex + 1) / (pages.length - 1)) * 100);
    } else {
      setOpenPreviewModal(true);
    }
  };

  // Function to navigate to previous page
  const goToPreviousPage = () => {
    setErrorMsg("");
    const currentIndex = pages.indexOf(currentPage);
    if (currentIndex > 0) {
      setCurrentPage(pages[currentIndex - 1]);
      setProgress((currentIndex - 1) / (pages.length - 1) * 100);
    }
  };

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


            case "education-info":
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

            case "additional-info":
              return (
                <AdditionalInfoForm
                  projects={resumeData.projects}
                  certifications={resumeData.certifications}
                  languages={resumeData.languages}
                  interests={resumeData.interests}
                  updateArrayItem={updateArrayItem}
                  addArrayItem={addArrayItem}
                  removeArrayItem={removeArrayItem}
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
  const fetchResumeDetailsById = useCallback(async () => {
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
  }, [resumeId]);

  // upload thumbnail image
  const uploadResumeImage = async () => {
    try {
      setIsLoading(true);
      let thumbnailLink = resumeData.thumbnailLink;
      let profilePreviewUrl = resumeData.profileInfo.profilePreviewUrl;

      if (resumeData.profileInfo.profileImg instanceof File) {
        const formData = new FormData();
        formData.append("profileImage", resumeData.profileInfo.profileImg);
        const uploadResponse = await axiosInstance.put(
          API_URL.RESUME.UPLOAD_IMAGES(resumeId),
          formData,
          { headers: { "Content-Type": "multipart/form-data" } }
        );
        thumbnailLink = uploadResponse.data.thumbnailLink || thumbnailLink;
        profilePreviewUrl = uploadResponse.data.profilePreviewUrl || profilePreviewUrl;
      }

      await axiosInstance.put(API_URL.RESUME.UPDATE(resumeId), {
        ...resumeData,
        thumbnailLink,
        profileInfo: {
          ...resumeData.profileInfo,
          profilePreviewUrl,
          profileImg: typeof resumeData.profileInfo.profileImg === "string"
            ? resumeData.profileInfo.profileImg
            : "",
        },
      });
      toast.success("Resume saved");
      navigate("/dashboard");
    } catch (error) {
      console.error("Error saving resume:", error);
      toast.error(error.response?.data?.message || "Unable to save resume");
    } finally {
      setIsLoading(false);
    }
  };

  // Delete resume
  const handleDeleteResume = async () => {
    if (!window.confirm("Delete this resume permanently?")) return;
    try {
      setIsLoading(true);
      await axiosInstance.delete(API_URL.RESUME.DELETE(resumeId));
      toast.success("Resume deleted");
      navigate("/dashboard");
    } catch (error) {
      toast.error(error.response?.data?.message || "Unable to delete resume");
    } finally {
      setIsLoading(false);
    }
  };

  // Download resume
  const reactToPrintFn = useReactToPrint ({contentRef: resumeDownloadRef});

  const updateBaseWidth = () => {
    if (resumeRef.current) {
      setBaseWidth(resumeRef.current.offsetWidth || 800);
    }
  };

  useEffect(() => {
    updateBaseWidth();
    window.addEventListener("resize", updateBaseWidth);

    if (resumeId) {
      fetchResumeDetailsById();
    }
    return () => {
      window.removeEventListener("resize", updateBaseWidth);
    };
  }, [fetchResumeDetailsById, resumeId]);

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

            <StepProgress progress={progress} />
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

          <div ref={resumeRef} className='h-[100vh] overflow-auto bg-gray-100 p-4'>
            <div style={{ width: baseWidth > 800 ? 800 : baseWidth }}>
              <ResumePreview
                data={resumeData}
                color={resumeData.template?.theme || '#5b21b6'}
              />
            </div>
          </div>
        </div>
      </div>

      <Model
        isOpen={openThemeSelector}
        onClose={() => setOpenThemeSelector(false)}
        title="Choose a resume theme"
      >
        <div className="grid grid-cols-2 gap-4 p-6">
          {[
            ['Purple', '#5b21b6'],
            ['Blue', '#1d4ed8'],
            ['Green', '#15803d'],
            ['Slate', '#334155'],
          ].map(([name, color]) => (
            <button
              key={color}
              type="button"
              className="rounded-lg border p-4 text-left hover:border-purple-400"
              onClick={() => {
                setResumeData((prev) => ({
                  ...prev,
                  template: { ...prev.template, theme: color },
                }));
                setOpenThemeSelector(false);
              }}
            >
              <span className="block h-8 rounded mb-2" style={{ backgroundColor: color }} />
              <span className="text-sm font-medium">{name}</span>
            </button>
          ))}
        </div>
      </Model>

      <Model
        isOpen={openPreviewModal}
        onClose={() => setOpenPreviewModal(false)}
        title="Resume Preview"
        hideHeader={false}
      >
        <div className="p-4 max-h-[80vh] overflow-auto bg-gray-100">
          <div ref={resumeDownloadRef}>
            <ResumePreview
              data={resumeData}
              color={resumeData.template?.theme || '#5b21b6'}
            />
          </div>
          <button type="button" className="btn-small mt-4" onClick={reactToPrintFn}>
            <LuDownload /> Download PDF
          </button>
        </div>
      </Model>
    </DasboardLayout>
  )
}

export default EditResume