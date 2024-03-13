"use client";
import React from "react";
import Image from "next/image";
import { IconHandFinger, IconAlertTriangle } from "@tabler/icons-react";
import logo from "@/assets/logos/logo-black.png";
import Link from "next/link";

type Props = {};

const page = (props: Props) => {
  return (
    <div className="bg-[#F2F4F8] h-screen p-11">
      <div className="flex justify-center items-center">
        <Image
          src="https://assets.aboutamazon.com/88/05/0feec6ff47bab443d2c82944bb09/amazon-logo.png"
          width={200}
          height={200}
          alt=""
        />
      </div>
      <div className="flex  flex-col justify-center items-center mt-11">
        <p className="text-3xl font-bold text-[#232323]">
          Amazon has selected you for an interview
        </p>
        <p className="mt-8 text-xl text-gray-600">
          You have been invited to taken an interview for the Web developer
          position at the Amazon
        </p>
      </div>
      <div className="grid grid-cols-2 max-w-screen-xl mx-auto px-11 mt-10">
        <div>
          <h3 className="text-3xl font-bold text-black">Requirements</h3>
          <ul className="pl-11 mt-3 space-y-4">
            <li className="text-xl text-black flex font-medium">
              <IconHandFinger size={30} className="rotate-90 mr-1" />A working
              Web Camera
            </li>
            <li className="text-xl text-black flex font-medium">
              <IconHandFinger size={30} className="rotate-90 mr-1" />A working
              microphone
            </li>
            <li className="text-xl text-black flex font-medium">
              <IconHandFinger size={30} className="rotate-90 mr-1" />
              Fast & Stable internet connectivity
            </li>
            <li className="text-xl text-black flex font-medium">
              <IconHandFinger size={30} className="rotate-90 mr-1" />A place
              with minimal background noise
            </li>
          </ul>
        </div>
        <div className="relative h-[350px] overflow-clip">
          <Image
            src="https://images.unsplash.com/photo-1506863530036-1efeddceb993?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzF8fHBlcnNvbnxlbnwwfDB8MHx8fDA%3D"
            layout="fill"
            alt=""
            className="rounded-2xl object-cover object-center"
          />
        </div>
      </div>
      <div className="my-6 grid-cols-2 grid">
        <div className="flex items-center justify-center space-x-2">
          <IconAlertTriangle size={50} className="text-gray-500" />
          <p>
            This interview process will be simitar to a live interview.
            <br /> Once the interview begins it will not pause until <br />
            interview is fully completed
          </p>
        </div>

        <Link
          href="/take-interview/10"
          className="w-2/5 text-center py-2 rounded-xl text-white bg-[#21272A] flex justify-center items-center text-2xl font-semibold"
        >
          Start Interview
        </Link>
      </div>
      <div className=" flex justify-center items-center space-y-4 flex-col">
        <div>
          <p className="text-gray-500 font-semibold">Powered By</p>
          <div className="w-[150px] relative overflow-clip mx-auto">
            <Image src={logo} alt="company logo" width={150} height={150} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default page;
