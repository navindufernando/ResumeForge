import React, { useRef, useState } from 'react'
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