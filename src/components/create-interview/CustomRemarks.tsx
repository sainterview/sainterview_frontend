"use client";
import React from "react";
import CustomFileUpload from "../custom/fileUpload";
import Link from "next/link";
import InputField from "../custom/inputfield";

type Props = {};

const CustomRemarks = (props: Props) => {
  const [fileBlob, setFileBlob] = React.useState<string | null>(null);

  const handleFileChange = (file: File) => {
    // Handle the file, e.g., upload it, process it, etc.
    // For now, just update the fileBlob state
    setFileBlob(URL.createObjectURL(file));
    console.log(fileBlob);
  };
  return (
    <div>
      <div className="w-full text-start mb-3 text-3xl font-bold text-black -mt-11">
        <h2 className="flex">Create a Job Interview</h2>
      </div>

      <div className="grid grid-cols-2 xl:gap-24 max-w-screen-xl mx-auto">
        <div className="space-y-11">
          <div>
            <label className="my-2 text-gray-700 text-xl font-medium'">
              Custom opening remarks
            </label>
            <textarea
              id="description"
              className="border border-black/10 rounded-md px-2 py-3 h-32  text-black w-full focus:outline-none focus:gray-gray-500 focus:ring focus:ring-gray-200"
            />
          </div>
          <div>
            <label className="my-2 text-gray-700 text-xl font-medium'">
              Custom closing remarks
            </label>
            <textarea
              id="description"
              className="border border-black/10 rounded-md px-2 py-3 h-32  text-black w-full focus:outline-none focus:gray-gray-500 focus:ring focus:ring-gray-200"
            />
          </div>
        </div>

        <div className="space-y-11">
          <div>
            <InputField
              label="Interviewer Name"
              placeholder="Enter interviewer name"
              type="text"
              id="interviewerName"
            />
          </div>

          <div>
            <p className="text-gray-600 font-semibold text-xl">
              Check Cultural Fit
            </p>
            <CustomFileUpload
              fileBlob={null}
              width={36}
              height={22}
              onFileChange={handleFileChange}
              layout="fill"
            />
          </div>
        </div>
      </div>
      <div className="flex justify-center items-center space-x-5 mt-12">
        <button className="border-gray-500 border text-black font-semibold text-xl rounded-full px-4 py-2">
          Back
        </button>
        <Link
          href="/dashboard/popups/choose-interview-avatar"
          className="px-4 py-2 rounded-full text-white bg-black text-xl font-semibold"
        >
          Next
        </Link>
      </div>
    </div>
  );
};

export default CustomRemarks;
