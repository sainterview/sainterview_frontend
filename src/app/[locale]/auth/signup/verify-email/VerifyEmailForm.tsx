"use client"
import Link from 'next/link'
import React, { useEffect, useState } from 'react'


type Props = {}

const VerifyEmailForm = (props: Props) => {
    const [resendActive, setResendActive] = useState(false);
    const [resendTime, setResendTime] = useState<number>(60); // 300 seconds = 5 minutes
  
    useEffect(() => {
      let interval: NodeJS.Timeout;
      if (resendTime > 0 && !resendActive) {
        interval = setInterval(() => {
          setResendTime((prevTime) => prevTime - 1);
        }, 1000);
      } else if (resendTime === 0 && !resendActive) {
        setResendActive(true);
      }
      return () => clearInterval(interval);
    }, [resendTime, resendActive]);
  
    const handleResendClick = () => {
      setResendTime(60);
      setResendActive(false);
    };
    return (
        <div className='bg-primary m-6 p-11 w-full max-w-[550px] md:min-w-[500px] rounded-md md:px-16 shadow-lg px-8 mb-11 '>
            <div className="text-center">
                <h2 className='text-white font-bold  text-4xl md:text-[40px]'>Verify Your Email </h2>
                <p className='text-white -ml-4 mt-2'>See You Inside👋</p>
            </div>
            <form className='relative mt-11' >
            <div className="flex flex-col space-y-16">
                  <div className="flex flex-row items-center justify-between mx-auto w-full max-w-xs">
                    <div className="w-16 h-16 ">
                      <input className="w-full h-full flex flex-col items-center justify-center text-center px-5 outline-none rounded-xl border border-secondary  bg-[#0D0D0D] focus:bg-[#0D0D0D] focus:ring-0 text-white ring-secondary text-2xl" type="text" name="" id=""></input>
                    </div>
                    <div className="w-16 h-16 ">
                      <input className="w-full h-full flex flex-col items-center justify-center text-center px-5 outline-none rounded-xl border border-secondary  bg-[#0D0D0D] focus:bg-[#0D0D0D] focus:ring-0 text-white ring-secondary text-2xl" type="text" name="" id=""></input>
                    </div>
                    <div className="w-16 h-16 ">
                      <input className="w-full h-full flex flex-col items-center justify-center text-center px-5 outline-none rounded-xl border border-secondary  bg-[#0D0D0D] focus:bg-[#0D0D0D] focus:ring-0 text-white ring-secondary text-2xl" type="text" name="" id=""></input>
                    </div>
                    <div className="w-16 h-16 ">
                      <input className="w-full h-full flex flex-col items-center justify-center text-center px-5 outline-none rounded-xl border border-secondary  bg-[#0D0D0D] focus:bg-[#0D0D0D] focus:ring-0 text-white ring-secondary text-2xl" type="text" name="" id=""></input>
                    </div>
                  </div>
                  <div className="flex flex-col space-y-5">
                    <div>
                      <button className="flex flex-row items-center justify-center text-center w-full border rounded-xl outline-none py-5 bg-secondary border-none text-white  font-medium shadow-sm">
                        Verify Account
                      </button>
                    </div>

                    <div className="flex flex-row items-center justify-center text-center text-sm font-medium space-x-1 text-gray-500">
                      <p>Didn&apos;t receive code?</p>
                      {resendActive ? (
                        <button
                          className="flex flex-row items-center text-secondary"
                          onClick={handleResendClick}
                        >
                          Resend
                        </button>
                      ) : (
                        <span className='text-secondary'>{`${Math.floor(resendTime / 60)}:${(resendTime % 60)
                          .toString()
                          .padStart(2, '0')}`}</span>
                      )}
                    </div>
                  </div>
                </div>
            </form>
        </div>
    )
}

export default VerifyEmailForm