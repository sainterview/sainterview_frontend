import ProfileForm from '@/components/Profile/ProfileForm'
import { DatePicker } from '@mui/x-date-pickers/DatePicker'
import React from 'react'

type Props = {}

const Page = (props: Props) => {
  return (
    <div className='p-10'>
      <h1 className='text-black text-3xl  font-bold'>Create Your Profile</h1>
      <div className='px-4 mt-6'>

        <p className='text-gray-600 text-2xl'>Organisation Information</p>
        <div className='w-full h-[1px] bg-slate-800 my-2'></div>
          <ProfileForm  />

      </div>
    </div>
  )
}

export default Page