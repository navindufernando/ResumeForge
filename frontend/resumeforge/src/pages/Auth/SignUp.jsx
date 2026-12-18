import React, { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Input from '../../components/Inputs/Input';
import { validateEmail } from '../../utils/helper';
import ProfilePhotoSelector from '../../components/Inputs/ProfilePhotoSelector';
import axiosInstance from '../../utils/axiosInstance';
import { API_URL } from '../../utils/apiPaths';
import { UserContext } from '../../context/userContextValue';
import uploadImage from '../../utils/uploadImage';

const SignUp = ({ setCurrentPage }) => {
  const [profilePicture, setProfilePicture] = useState(null);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [error, setError] = useState(null);

  const {updateUser} = useContext(UserContext);
  const navigate = useNavigate();

  // Handle sign-up form submission

  const handleSignUp = async (e) => {
    e.preventDefault();

    let profileImageUrl = "";

    if (!fullName) {
      setError('Please enter your full name.');
      return;
    }

    if (!validateEmail(email)) {
      setError('Please enter a valid email address.');
      return;
    }

    if (!password) {
      setError('Please enter the password.');
      return;
    }
    if (password.length < 8) {
      setError('Password must be at least 8 characters.');
      return;
    }

    setError('');

    //Sign-up API call
    try {
      // If a profile picture is selected, upload it and get the URL
      if (profilePicture) {
        const imgUploadRes = await uploadImage(profilePicture);
        profileImageUrl = imgUploadRes.imageUrl || ""; // Assuming the response contains the image URL
      }

      const response = await axiosInstance.post(API_URL.AUTH.REGISTER, {
        name: fullName,
        email,
        password,
        profileImageUrl,
      });

      const { token} = response.data;

      if (token) {
        localStorage.setItem('token', token);
        updateUser(response.data);
        navigate('/dashboard'); 
      }
    } catch (error) {
      if (error.response && error.response.data.message) {
        setError(error.response.data.message);
      } else {
        setError('An error occurred while logging in. Please try again.');
      }
    }
  };

  return (
    <div className="w-[90vw] md:w-[33vw] p-7 flex flex-col justify-center">
      <h3 className='text-3xl font-semibold text-black'>Create an Account</h3>
      <p className='text-lg text-slate-700 mt-[5px] mb-6'> Join us today by entering your details below.</p>

      <form onSubmit={handleSignUp}>

        <ProfilePhotoSelector image ={profilePicture} setImage={setProfilePicture} />


        <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
          <Input 
           value={fullName}
           onChange={({ target }) => setFullName(target.value)}
           label="Full Name"
           placeholder="john"
           type="text"
          />

          <Input
           value={email}
           onChange={({ target }) => setEmail(target.value)}
           label="Email Address"
           placeholder="john@example.com"
           type="text"
          />

          <Input
           value={password}
           onChange={({ target }) => setPassword(target.value)}
           label="Password"
           placeholder="Min 8 characters"
           type="password"
          />
        </div>

        {error && <p className="text-red-500 text-xs pb-2.5">{error}</p>}

        <button type="submit" className="w-full text-sm font-medium text-white bg-black shadow-lg shadow-purple-600/5 p-[10px] rounded-md my-1 hover:shadow-xl cursor-pointer">
          SIGN UP
        </button>

        <p className='text-[13px] text-slate-800 mt-3'>
          Already have an account?{' '}
          <button
            className='font-medium text-primary underline cursor-pointer'
            onClick={() => {
              setCurrentPage('login');
            }}
          >
            Login
          </button>
        </p>
      </form>
    </div>
  )
}

export default SignUp