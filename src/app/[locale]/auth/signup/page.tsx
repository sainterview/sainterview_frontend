"use client";
import React, { useState } from "react";
import Image from "next/image";
import bg from "@/assets/images/bgelements.png";
import SignupForm from "./SignupForm";
import logo from "@/assets/logos/logo.png";
import { IconExclamationCircle } from "@tabler/icons-react";
import Link from "next/link";

type Props = {};
const Signup = (props: Props) => {
  const [submit, setSubmit] = useState(false);
  return (
    <main className="w-screen min-h-screen h-full relative lg:my-0 my-6 bg-black">
      {submit && (
        <div className="w-full h-full flex absolute inset-0 items-center justify-center z-[9999999]">
          <div className="bg-white p-10 text-center shadow-lg rounded-md center flex-col">
            <div className="center flex-col gap-5">
              <h1 className="text-8xl font-extrabold text-red-500">
                <IconExclamationCircle size={100} />
              </h1>
              <p className="text-3xl text-gray-800">
                Please contact the administrator
              </p>
              <Link
                className="text-xl flex gap-2 min-w-fit border-[1px] border-black py-2 px-4 rounded-lg font-semibold"
                href="/auth/login"
              >
                Go Back
              </Link>
            </div>
          </div>
        </div>
      )}
      <div className="grid xl:grid-cols-3 lg:grid-cols-2 absolute inset-0 ">
        <div className="bg-white m-2 rounded-2xl max-w-screen-md flex items-center justify-center xl:col-span-1">
          <SignupForm button={() => setSubmit(true)} />
        </div>
        <div className="bg-red- relative w-full xl:col-span-2">
          <div className="absolute inset-0 blur-sm ">
            <Image
              src={bg}
              alt="bg"
              objectFit="cover"
              layout="cover"
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          </div>
          <div className="absolute inset-0 md:p-20 p-8">
            <div className="w-full h-full flex items-center justify-center">
              <Image src={logo} alt="logo" width={400} className="" />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Signup;
