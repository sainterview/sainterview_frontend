import InnerTopBar from '@/components/navigation/InnerTopBar'
import React from 'react'



type Props = {}

const page = (props: Props) => {
  return (
    <div className='w-[calc(100vw-300px)] h-screen bg-gray-50 p-10'>
      <InnerTopBar />

      <div className='mt-10'>
        <h1 className='text-3xl font-semibold'>Dashboard</h1>
      </div>
    </div>
  )
}

export default page