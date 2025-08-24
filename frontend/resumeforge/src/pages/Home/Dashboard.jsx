import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom';
import axiosInstance from '../../utils/axiosInstance';
import { API_URL } from '../../utils/apiPaths';
import DasboardLayout from '../../components/layouts/DasboardLayout';
import { LuCirclePlus } from 'react-icons/lu';
import moment from 'moment';
import ResumeSummaryCard from '../../components/Cards/ResumeSummaryCard';
import CreateResumeForm from './CreateResumeForm';
import Model from '../../components/Model';

const Dashboard = () => {

  const navigate = useNavigate();

  const [openCreateModal, setOpenCreateModal] = React.useState(false);
  const [allResumes, setAllResumes] = React.useState(null);

  const fetchAllResumes = async () => {
    try{
      const response = await axiosInstance.get(API_URL.RESUME.GET_ALL);
      setAllResumes(response.data);
    }catch(error) {
      console.error("Error fetching resumes:", error);
    }
  };

  useEffect(() => {
    fetchAllResumes();
  }, []);

  return (
    <DasboardLayout>
      <div className='grid grid-cols-1 md:grid-cols-5 gap-5 md:gap-7 pt-1 pb-6 px-4 md:px-0'>
        <div
        className='h-[300px] flex flex-col gap-5 items-center justify-center bg-white rounded-lg overflow-hidden border border-purple-100 hover:border-purple-300 shadow-md hover:shadow-lg cursor-pointer transition-all duration-300 ease-in-out'
        onClick={() => setOpenCreateModal(true)}
        >
          <div className='w-12 h-12 rounded-2xl bg-purple-100 flex items-center justify-center'>
            <LuCirclePlus className ='text-xl text-purple-500'/>
          </div>

          <h3 className='font-medium text-gray-800'>Add New Resume</h3>
        </div>


        {allResumes?.map((resume) => (
          <ResumeSummaryCard
            key = {resume?._id}
            imgUrl = {resume?.thumbnailLink || null}
            title = {resume.title}
            lastUpdated = {
              resume?.updatedAt
                ? moment(resume.updatedAt).format('MMM DD, YYYY')
                : ''
              }
            onSelect = {() => navigate(`/resume/${resume._id}`)} 
          />
        ))}
      </div>

      <Model
        isOpen = {openCreateModal}
        onClose = {() => {
          setOpenCreateModal(false)
        }}
        hideHeader
        >
          <div>
            <CreateResumeForm/>
          </div>
        </Model>
    </DasboardLayout>
  )
};

export default Dashboard