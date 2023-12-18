import React from 'react'
import Image from 'next/image'

type Props = {
    image: string,
    name: string,
    message: string,
    time: string,

}

const Chat = (props: Props) => {
    return (
        <div className='bg-white shadow-sm p-2 rounded-2xl'>
            <div className='flex justify-between items-center'>
                <div className='flex items-center'>
                    <div className='w-12 h-12  relative overflow-cilp rounded-full '>
                        <Image src={props.image} alt='profile' layout='fill' className='rounded-full'/>
                    </div>
                    <p className='text-xl  font-bold ml-2'>{props.name}</p>
                </div>
                <p className='text-gray-400 text-xl font-semibold'>{props.time}</p>
            </div>
            <div className='mt-4'>
                <p className='text-gray-700'>{props.message}</p>
            </div>
        </div>
    )
}

export default Chat