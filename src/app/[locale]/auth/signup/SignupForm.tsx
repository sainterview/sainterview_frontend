"use client"


import DynamicLabelInput from '@/components/forms/DynamicLabelInput'
import { AUTH_API_BASE_URL } from '@/utils/config'
import axios from 'axios'
import Link from 'next/link'
import { redirect } from 'next/navigation'
import React, { useState } from 'react'
import { AiOutlineGoogle, AiFillApple } from 'react-icons/ai'
import { BsFillPersonFill } from 'react-icons/bs'
import { HiUserGroup } from 'react-icons/hi'
import {  useRouter } from 'next/navigation'

type Props = {}

const SignupForm = (props: Props) => {
    const [fullName, setFullName] = useState('');
    const [selectedOption, setSelectedOption] = useState('Personal');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const router = useRouter()

    const [error, setError] = useState({
        fullName: '',
        email: '',
        password: ''
    })

    function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        console.log(fullName, selectedOption, email, password)
        if (validate()) {
            axios.post('http://localhost:3000/api/auth/signup', {
                email: email,
                userName: fullName,
                password: password,
                accountType: selectedOption.toLowerCase()
            }).then(res => {
                console.log(res)
                router.push('/dashboard')
            }).catch(err => {
                console.log(err)
            })
        }

    }

    const validate = () => {
        let isValid = true;
        let error = {
            fullName: '',
            email: '',
            password: ''
        }

        if (fullName == '') {
            isValid = false;
            error.fullName = 'Please enter your full name'
        }

        if (email == '') {
            isValid = false;
            error.email = 'Please enter your email'
        }
        if (email) {
            if (!/\S+@\S+\.\S+/.test(email)) {
                isValid = false;
                error.email = 'Please enter a valid email'
            }
        }
        if (password == '') {
            isValid = false;
            error.password = 'Please enter your password'
        }
        // if (password) {
        //     if (!/^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[a-zA-Z]).{8,}$/.test(password)) {
        //         isValid = false;
        //         error.password = 'Please enter a valid password'
        //     }
        // }
        setError(error)
        return isValid;
    }



    return (
        <div className=' m-6 p-11  w-full md:min-w-[500px] rounded-md md:px-16 text-black px-8 mb-11 '>
            <div className="text-center">
                <h2 className=' font-bold  text-4xl md:text-[40px]'>Hey There 👋</h2>
                <p className=' -ml-4'>Please enter your details</p>
            </div>
            <form className='relative' onSubmit={(e) => handleSubmit(e)}>
                <DynamicLabelInput label="Username" value={fullName} onChange={setFullName} custom_error={error.fullName} />
                <div className="flex gap-3 md:gap-10 mt-4 justify-between px-2">
                    <div className="inline-flex items-center justify-start -ml-5">
                        <label
                            className="relative flex cursor-pointer items-center rounded-full p-3"
                            htmlFor="html"
                            data-ripple-dark="true"
                        >
                            <input
                                name='Personal'
                                value='Personal'
                                checked={selectedOption === 'Personal'}
                                onChange={(e) => setSelectedOption(e.target.value)}
                                type="radio"
                                className="before:content[''] peer relative h-5 w-5 cursor-pointer appearance-none rounded-full border border-blue-gray-200 text-secondary transition-all before:absolute before:top-2/4 before:left-2/4 before:block before:h-12 before:w-12 before:-translate-y-2/4 before:-translate-x-2/4 before:rounded-full before:bg-blue-gray-500 before:opacity-0 before:transition-opacity checked:border-none checked:before:bg-secondary hover:before:opacity-10"
                            />
                            <div className="pointer-events-none absolute top-2/4 left-2/4 -translate-y-2/4 -translate-x-2/4 text-secondary opacity-0 transition-opacity peer-checked:opacity-100">
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="h-3.5 w-3.5"
                                    viewBox="0 0 16 16"
                                    fill="currentColor"
                                >
                                    <circle data-name="ellipse" cx="8" cy="8" r="8"></circle>
                                </svg>
                            </div>
                        </label>
                        <label
                            className="mt-px cursor-pointer select-none font-light text-black flex items-center justify-center  "
                            htmlFor="Personal"
                        >
                            <BsFillPersonFill className="md:text-xl mr-2 text-black" /> Personal <span className='hidden md:block ml-1'>Use</span>
                        </label>
                    </div>
                    <div className="inline-flex items-center justify-start">
                        <label
                            className="relative flex cursor-pointer items-center rounded-full p-3"
                            htmlFor="react"
                            data-ripple-dark="true"
                        >
                            <input
                                name='Organization'
                                value='Organization'
                                checked={selectedOption === 'Organization'}
                                onChange={(e) => setSelectedOption(e.target.value)}

                                type="radio"
                                className="before:content[''] peer relative h-5 w-5 cursor-pointer appearance-none rounded-full border border-blue-gray-200 text-secondary transition-all before:absolute before:top-2/4 before:left-2/4 before:block before:h-12 before:w-12 before:-translate-y-2/4 before:-translate-x-2/4 before:rounded-full before:bg-blue-gray-500 before:opacity-0 before:transition-opacity checked:border-none checked:before:bg-secondary hover:before:opacity-10"
                            />
                            <div className="pointer-events-none absolute top-2/4 left-2/4 -translate-y-2/4 -translate-x-2/4 text-secondary opacity-0 transition-opacity peer-checked:opacity-100">
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="h-3.5 w-3.5"
                                    viewBox="0 0 16 16"
                                    fill="currentColor"
                                >
                                    <circle data-name="ellipse" cx="8" cy="8" r="8"></circle>
                                </svg>
                            </div>
                        </label>
                        <label
                            className="mt-px cursor-pointer select-none font-light text-black flex items-center"
                            htmlFor="Organization"
                        >
                            <HiUserGroup className="text-xl mr-2 text-black w-5" /> Organization <span className='hidden md:block ml-1'>Use</span>
                        </label>
                    </div>
                </div>
                <DynamicLabelInput label="Email" value={email} onChange={setEmail} custom_error={error.email}/>
                <DynamicLabelInput label="Password" value={password} onChange={setPassword} type='password' custom_error={error.password} />
                <div className="inline-flex items-center -m-4">
                    <label
                        className="relative flex cursor-pointer items-center rounded-full p-3"
                        htmlFor="checkbox"
                        data-ripple-dark="true"
                    >
                        <input
                            type="checkbox"
                            className="before:content[''] peer relative h-5 w-5 cursor-pointer appearance-none rounded-md border border-blue-gray-200 transition-all before:absolute before:top-2/4 before:left-2/4 before:block before:h-12 before:w-12 before:-translate-y-2/4 before:-translate-x-2/4 before:rounded-full before:bg-blue-gray-500 before:opacity-0 before:transition-opacity checked:border-secondary checked:bg-secondary checked:before:bg-secondary hover:before:opacity-10"
                            id="checkbox"

                        />
                        <div className="pointer-events-none absolute top-2/4 left-2/4 -translate-y-2/4 -translate-x-2/4 text-white opacity-0 transition-opacity peer-checked:opacity-100">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-3.5 w-3.5"
                                viewBox="0 0 20 20"
                                fill="currentColor"
                                stroke="currentColor"
                                stroke-width="1"
                            >
                                <path
                                    fillRule="evenodd"
                                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                    clipRule="evenodd"
                                ></path>
                            </svg>
                        </div>

                    </label>
                    <label
                        className="mt-px cursor-pointer select-none font-light text-black text-sm"
                        htmlFor="login"
                    >
                        By checking this, you agree that you have read our <a href="#" className='text-secondary underline'> terms and condition</a>
                    </label>
                </div>

                <div>
                    <button type='submit' className='block text-center bg-black text-white font-semibold rounded-md w-full py-3 mt-6'>Sign Up</button>
                </div>
                <div className="flex justify-between gap-2">
                    <button className="border-2 border-black bg-transparent text-black rounded-md w-full py-3 mt-6 flex items-center text-sm justify-center space-x-1"><AiOutlineGoogle className="text-3xl" /> Sign Up With Google</button>
                    <button className="border-2 border-black bg-transparent text-black rounded-md w-full py-3 mt-6 flex items-center text-sm justify-center space-x-1"><AiFillApple className="text-3xl" /> Sign Up With Apple</button>
                </div>
                <div className='mt-11'>
                    <p className=' text-center'>Already have an account? <Link href={'/auth/login'} className='text-black underline'>Login</Link></p>
                </div>
            </form>
        </div>
    )
}

export default SignupForm