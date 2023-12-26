"use client";
import React from "react";
import CustomFileUpload from "../custom/fileUpload";
import InputField from "../custom/inputfield";
import {
  IconArrowNarrowRight,
  IconArrowNarrowLeft,
  IconTrash,
} from "@tabler/icons-react";
import Link from "next/link";

type Props = {};

const CustomisedQuestionsModal = (props: Props) => {
  const [fileBlob, setFileBlob] = React.useState<string | null>(null);

  const handleFileChange = (file: File) => {
    // Handle the file, e.g., upload it, process it, etc.
    // For now, just update the fileBlob state
    setFileBlob(URL.createObjectURL(file));
    console.log(fileBlob);
  };
  return (
    <div>
      <div className="w-full text-start mb-3 text-3xl font-bold text-black -mt-2">
        <h2 className="flex">Create a Job Interview</h2>
      </div>
      <div className="grid grid-cols-2 max-w-screen-xl mx-auto pt-6">
        <div className="flex space-x-3 px-8">
          <div>
            <p className="text-gray-600 font-semibold text-xl">
              Check Cultural Fit
            </p>
            <CustomFileUpload
              fileBlob={null}
              width={36}
              height={22}
              onFileChange={handleFileChange}
            />
          </div>
          <div>
            <p className="text-gray-600 font-semibold text-xl">Upload JD</p>
            <CustomFileUpload
              fileBlob={null}
              width={36}
              height={22}
              onFileChange={handleFileChange}
            />
          </div>
        </div>
        <div className="col-span-2 text-start mt-5">
          <h3 className="my-1 text-gray-700 text-xl font-medium">
            Customized Questions
          </h3>
        </div>
        <div className="col-span-2 my-2 shadow-custom-md mx-4 rounded-2xl p-4">
          <InputField
            label="Question"
            id="question"
            type="text"
            value=""
            onChange={(event) => {}}
            placeholder="Type Your Question Here"
          />

          <div>
            <label className="my-2 text-gray-700 text-xl font-medium'">
              Answer
            </label>
            <textarea
              id="description"
              className="border border-black/10 rounded-md px-2 py-3 h-32  text-black w-full focus:outline-none focus:gray-gray-500 focus:ring focus:ring-gray-200"
            />
          </div>

          <div className="w-full flex justify-between items-center px-6 my-3">
            <div>
              <button className="px-3 py-2 font-medium text-white rounded-full bg-black">
                Add Question
              </button>
            </div>
            <div className="flex items-center space-x-6">
              <button className="p-1 border border-black rounded-full">
                <IconArrowNarrowLeft size={28} />{" "}
              </button>
              <p className="text-black text-xl">1/1</p>
              <button className="p-1 border border-black rounded-full">
                <IconArrowNarrowRight size={28} />{" "}
              </button>
            </div>
            <div>
              <button className="text-red-500 flex items-center ">
                <IconTrash size={28} className="text-red-500 mr-2" /> Delete
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="flex justify-center items-center space-x-5 mt-4">
        <button className="border-gray-500 border text-black font-semibold text-xl rounded-full px-4 py-2">
          Back
        </button>
        <Link
          href="/dashboard/popups/add-custom-interview-remarks"
          className="px-4 py-2 rounded-full text-white bg-black text-2xl font-semibold"
        >
          Next
        </Link>
      </div>
    </div>
  );
};

export default CustomisedQuestionsModal;
