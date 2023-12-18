import InnerTopBar from '@/components/navigation/InnerTopBar'
import React from 'react'
import { IconCalendarMonth ,IconPlus} from '@tabler/icons-react'



type Props = {}

const page = (props: Props) => {
    return (
        <div className='w-[calc(100vw-300px)] h-screen bg-gray-50 p-10'>
            <InnerTopBar />
            <div className='mt-10'>
                <h1 className='text-3xl font-semibold'>Interview</h1>
            </div>
            <div className='mt-11 border-b border-gray-200 pb-5'>
                <div className='space-x-5'>
                    <button className='text-gray-600 font-semibold text-xl'>Interviews</button>
                    <button className='text-gray-400 font-medium text-xl'>Completed</button>
                </div>
            </div>
            <div className='w-full h-2/3 flex items-center justify-center'>
                <div>
                    <div className='flex  text-gray-500'>
                        <IconCalendarMonth size={70} stroke={1.5} color="currentColor" />
                        <p className='text-3xl text-gray-500 font-semibold'>Create Your First <br /> Interview Now </p>
                    </div>
                    <button className='w-full mt-4 px-3 py-2 bg-black font-semibold text-white rounded-full h-12 text-xl flex space-x-3 justify-center items-center'><IconPlus/>Create</button>
                </div>
            </div>
        </div>
    )
}

export default page