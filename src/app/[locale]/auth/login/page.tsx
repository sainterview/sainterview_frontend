'use client'
import React from 'react'
import Image from 'next/image'
import bg from "@/assets/images/bgelements.png"
import SigninForm from './SigninForm'
import logo from '@/assets/logos/logo.png'

type Props = {}
const Signup = (props: Props) => {
    return (
        <main className='w-screen min-h-screen h-full relative lg:my-0 my-6 bg-black'>


            <div className='grid xl:grid-cols-3 lg:grid-cols-2 absolute inset-0 '>
                <div className='bg-white m-2 rounded-2xl max-w-screen-md flex items-center justify-center xl:col-span-1'>
                    <SigninForm />
                </div>
                <div className='bg-red- relative w-full xl:col-span-2'>
                    <div className='absolute inset-0 blur-sm '>
                        <Image src={bg} alt="bg" objectFit="cover" layout='cover' fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" />
                    </div>
                    <div className='absolute inset-0 md:p-20 p-8'>
                            <div className='w-full h-full flex items-center justify-center'>
                                <Image src={logo} alt="logo" width={400} className=''/>
                            </div>

                            
                    </div>
                </div>
            </div>
        </main>
    )
}

export default Signup



