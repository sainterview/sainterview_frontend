'use client'
import React from 'react'
import Image from 'next/image'
import bg from "@/assets/images/bgelements.png"

import logo from '@/assets/logos/logo.png'
import VerifyEmailForm from './VerifyEmailForm'

type Props = {}
const Signup = (props: Props) => {
    return (
        <main className='w-screen min-h-screen h-full relative lg:my-0 my-6'>
            <div className='absolute inset-0 blur-sm '>
                <Image src={bg} alt="bg" objectFit="cover" layout='cover' fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" />
            </div>
            <div className="absolute z-10 grid lg:grid-cols-2 grid-cols-1 place-items-center inset-0 m-3 lg:mx-11 gap-10 h-full mb-20">
                <VerifyEmailForm />
                <div className='flex items-center justify-center relative order-first lg:order-last'>
                    <div className='w-auto'>

                    <Image src={logo} alt="logo" objectFit="contain" width={600} />
                    </div>
                </div>
            <div className="h-6 w-6 block lg:hidden"></div>
            </div>

        </main>
    )
}

export default Signup