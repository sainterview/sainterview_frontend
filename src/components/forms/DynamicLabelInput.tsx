"use client";
import React from 'react';
import {GrFormViewHide} from 'react-icons/gr';
import {BiSolidShow,BiSolidHide} from 'react-icons/bi';

interface DynamicLabelInputProps {
    label: string;
    onChange: (value: string) => void;
    value: string;
    type?: "text" | "password"; 
    custom_error ?: string;
}

const DynamicLabelInput: React.FC<DynamicLabelInputProps> = ({ label, onChange, value, type = "text" ,custom_error}) => {
    const hasValue = value !== '';
    const [isFocused, setIsFocused] = React.useState(false);
    const [showPassword, setShowPassword] = React.useState(false); // State to toggle password visibility

    const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        onChange(event.target.value);
    };

    return (
        <div className='relative min-h-10 my-6'>
            <input
                type={showPassword ? "text" : type} // Toggle between 'text' and 'password'
                className={`block w-full py-3 text-black mt-2 focus:ring-0 focus:outline-none bg-transparent focus:ring-opacity-40  border-black placeholder:text-black border-b px-4 ${isFocused || hasValue ? 'border-white' : 'border-gray-300'} ${custom_error?"border-red-600":""}`}
                value={value}
                onChange={handleInputChange}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
            />
            <label className={`absolute mb-2 transition-all duration-300 ${isFocused || hasValue ? "-top-3" : "top-3"}`}>
                {label}
            </label>
            {type === "password" && ( 
                <button
                    type="button"
                    className="absolute top-1 right-1 text-black focus:outline-none"
                    onClick={() => setShowPassword(!showPassword)}
                >
                   {showPassword ? <BiSolidHide className="text-black text-2xl" /> : <BiSolidShow className="text-gray-500 text-2xl" />}
                </button>
            )}
            {
                type === "password" && (
                    <span className='text-xs text-black'>It must be a combination of minimum 8 letters, numbers, and symbols.</span>
                )
            }
            <span className='text-xs text-red-600'>{custom_error?custom_error:""}</span>
        </div>
    );
};


export default DynamicLabelInput;