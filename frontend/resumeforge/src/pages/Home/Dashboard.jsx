import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom';
import axiosInstance from '../../utils/axiosInstance';
import { API_URL } from '../../utils/apiPaths';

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
    <div>Dashboard</div>
  )
}

export default Dashboard