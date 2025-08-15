import React, { useState } from 'react'
import {FaRegEye, FaRegEyeSlash} from "react-icons/fa6"

const Input = ({value, onChange, label, placeholder, type }) => {
    const [showPassword, setShowPassword] = useState(false);

    const toggleShowPassword = () => {
        setShowPassword(!showPassword);
    }

    return (
        <div className='mb-4'>
            <label className='text-[13px] text-slate-800 block mb-1'>{label}</label>

            <div className='input box flex items-center border border-gray-300 rounded-lg px-3 py-2 focus-within:border-blue-500 focus-within:ring-1 focus-within:ring-blue-500'>
                <input type={type === "password" ? (showPassword ? "text" : "password") : type}
                placeholder={placeholder}
                className='w-full bg-transparent outline-none text-sm'
                value={value}
                onChange={(e) => onChange(e)} 
                />

                {type === "password" && (
                    <>
                    {showPassword ? (
                        <FaRegEyeSlash 
                        size={18}
                        className='text-slate-400 cursor-pointer hover:text-slate-600 transition-colors ml-2'
                        onClick={toggleShowPassword}/>
                    ) : (
                        <FaRegEye 
                        size={18}
                        className='text-slate-400 cursor-pointer hover:text-blue-500 transition-colors ml-2'
                        onClick={toggleShowPassword}/>
                    )}
                </>
            )}
            </div>
        </div>
    )
}

export default Input