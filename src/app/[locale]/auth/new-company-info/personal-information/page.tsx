"use client";
import React from "react";
import { useRouter } from "next/navigation";
import InputField from "@/components/custom/inputfield";
import Link from "next/link";

type Props = {};

const PersonalInformation = (props: Props) => {
  const router = useRouter();
  // const handleBack = () => router.back();
  // const handleSave = () => {
  //   router.push("/auth/new-company-info/terms-and-conditions");
  // };
  return (
    <>
      <div className="w-full text-start mb-3 text-4xl font-bold text-black">
        <h2 className="flex">Create You Profile</h2>
        <h3 className="text-xl text-gray-500 mt-5 font-light ml-4">
          Personal information
        </h3>
        <div className="w-full h-0.5 bg-gray-200 mx-4 my-3" />
      </div>
      <div className="grid md:grid-cols-2 grid-cols-1 gap-10 px-8">
        <div>
          <InputField
            label="Name"
            id="name"
            type="text"
            value={"John Doe"}
            onChange={(event) => console.log(event.target.value)}
            placeholder="Levantate Labs Pvt Ltd"
          />

          <InputField
            label="Designation"
            id="designation"
            type="text"
            value={"John Doe"}
            onChange={(event) => console.log(event.target.value)}
            placeholder="Levantate Labs Pvt Ltd"
          />
        </div>
        <div>
          <InputField
            label="Email Address"
            id="email"
            type="email"
            value={""}
            onChange={(event) => console.log(event.target.value)}
            placeholder="Software Analyst"
          />
          <InputField
            label="Mobile"
            id="mobile"
            type="tel"
            value={""}
            onChange={(event) => console.log(event.target.value)}
            placeholder=""
          />
        </div>
      </div>
      {/* <div className='mt-16 px-8'>
        <h3 className='text-xl font-semibold text-gray-900 underline underline-offset-4'>Terms & Conditions</h3>
        <div className="inline-flex items-center ">
          <label
            className="relative flex cursor-pointer items-center rounded-full p-3"
            htmlFor="checkbox"
            data-ripple-dark="true"
          >
            <input
              type="checkbox"
              className="before:content[''] peer relative h-5 w-5 cursor-pointer appearance-none rounded-md border border-blue-gray-200 transition-all before:absolute before:top-2/4 before:left-2/4 before:block before:h-12 before:w-12 before:-translate-y-2/4 before:-translate-x-2/4 before:rounded-full before:bg-blue-gray-500 before:opacity-0 before:transition-opacity checked:border-gray-700 checked:bg-gray-700 checked:before:bg-gray-700 hover:before:opacity-10"
              id="checkbox"

            />
            <div className="pointer-events-none absolute top-2/4 left-2/4 -translate-y-2/4 -translate-x-2/4 text-white opacity-0 transition-opacity peer-checked:opacity-100">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-3.5 w-3.5"
                viewBox="0 0 20 20"
                fill="currentColor"
                stroke="currentColor"
                stroke-width="1"
              >
                <path
                  fillRule="evenodd"
                  d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                  clipRule="evenodd"
                ></path>
              </svg>
            </div>

          </label>
          <label
            className="mt-px cursor-pointer select-none font-light text-black "
            htmlFor="login"
          >
            By checking this, you agree that you have read our <a href="#" className='text-secondary underline'> terms and condition</a>
          </label>
        </div>
      </div> */}
      <div className="absolute bottom-8 left-0 right-0  flex justify-end px-8">
        <Link
          href={"/dashboard"}
          className="bg-black rounded-full text-white text-xl font-medium py-3 px-4 hover:bg-black/70"
          // onClick={handleSave}
        >
          Save & Continue
        </Link>
      </div>
    </>
  );
};

export default PersonalInformation;
