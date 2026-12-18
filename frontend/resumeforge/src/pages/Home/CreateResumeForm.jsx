import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import Input from '../../components/Inputs/Input';
import axiosInstance from '../../utils/axiosInstance';
import { API_URL } from '../../utils/apiPaths';

const CreateResumeForm = () => {
  const [title, setTitle] = useState('');
  const [error, setError] = useState(null);
  const [isCreating, setIsCreating] = useState(false);

  const navigate = useNavigate();

  // Handle create resume
  const handleCreateResume = async (e) => {
    e.preventDefault();

    if (!title.trim()) {
      setError('Title is required');
      return;
    }

    setError("");


    //crete resume API call
    try {
      setIsCreating(true);
      const response = await axiosInstance.post(API_URL.RESUME.CREATE, {
        title: title.trim(),
      });
      if (response.data?._id) {
        navigate(`/resume/${response.data._id}`);
      }
    }catch (error) {
      if(error.response && error.response.data.message) {
        setError(error.response.data.message);
      }else {
        setError('Something went wrong, please try again later');
      }
    } finally {
      setIsCreating(false);
    }
  };
  return (
    <div className='w-[90vw] md:w-[70vh] p-7 flex flex-col justify-center'>
      <h3 className='text-lg font-semibold text-black'>Create New Resume</h3>
      <p className='text-sm text-gray-500 mt-1 mb-4'>
        Give your resume a title to easily identify it later. You can change it later.
      </p>

      <form onSubmit={handleCreateResume}>
        <Input
          label="Resume Title"
          placeholder="Enter your resume title"
          value={title}
          onChange={({ target }) => setTitle(target.value)}
          type={"text"}
        />

        {error && <p className='text-red-500 text-xs pb-2.5'>{error}</p>}

        <button
          type="submit"
          className='btn-primary'
          disabled={isCreating}>
          {isCreating ? 'Creating...' : 'Create Resume'}
        </button>
      </form>
    </div>
  )
}

export default CreateResumeForm