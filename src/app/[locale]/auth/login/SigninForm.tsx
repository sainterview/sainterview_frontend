"use client"


import DynamicLabelInput from '@/components/forms/DynamicLabelInput'
import axios from 'axios'
import Link from 'next/link'
import {  useRouter } from 'next/navigation'
import React, { useState } from 'react'
import { AiOutlineGoogle,AiFillApple } from 'react-icons/ai'

type Props = {}

const SigninForm = (props: Props) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const router = useRouter()

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        console.log('form submitted');

        axios.post('http://localhost:3000/api/auth/signin', {
            email,
            password
        }).then(res => {
            console.log(res);
            router.push('/dashboard')
        }).catch(err => {
            console.log(err);
        })
    }

    return (
        <div className=' m-6 p-11  w-full md:min-w-[500px] rounded-md md:px-16 text-black px-8 mb-11 '>
            <div className="text-center">
                <h2 className=' font-bold  text-4xl md:text-[40px]'>Hey There 👋</h2>
                <p className=' -ml-4'>Please enter your details</p>
            </div>
            <form className='relative' onSubmit={handleSubmit}>
                <DynamicLabelInput label="Email" value={email} onChange={setEmail} />
                <DynamicLabelInput label="Password" value={password} onChange={setPassword} type='password' />
                <div>
                    <Link href={'/dashboard'} className='block text-center bg-black text-white font-semibold rounded-md w-full py-3 mt-6'>Login</Link>
                </div>
                <div className="flex justify-between gap-2">
                    <button className="border-2 border-black bg-transparent text-black rounded-md w-full py-3 mt-6 flex items-center text-sm justify-center space-x-1"><AiOutlineGoogle className="text-3xl"/> Sign Up With Google</button>
                    <button className="border-2 border-black bg-transparent text-black rounded-md w-full py-3 mt-6 flex items-center text-sm justify-center space-x-1"><AiFillApple className="text-3xl"/> Sign Up With Apple</button>
                </div>
                <div className='mt-11'>
                    <p className=' text-center'>Dont have an account? <Link href={'/auth/signup'} className='text-black underline'>SignUp</Link></p>
                </div>
            </form>
        </div>
    )
}

export default SigninForm