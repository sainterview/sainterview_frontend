"use client";
import React, { useState } from "react";
import CustomFileUpload from "../custom/fileUpload";
import Link from "next/link";
import InputField from "../custom/inputfield";
import { useData } from "@/context/CreateInterviewContext";

type Props = {};

const CustomRemarks = (props: Props) => {
  const { state, dispatch } = useData();

  const [fileBlob, setFileBlob] = React.useState<string | null>(null);

  const [companyLogo, setCompanyLogo] = React.useState<File | null | undefined>(
    state.customRemarks.CompanyLogo,
  );

  const [remarks, setRemarks] = useState({
    jobDescription: state.customRemarks.jobdescription,
    culturalFit: state.customRemarks.culturalFit,
    closingRemarks: state.customRemarks.closingRemarks,
    openingRemarks: state.customRemarks.openingRemarks,
  });

  const [interviewerName, setInterviewerName] = React.useState<string>(
    state.customRemarks.nameOnScreen,
  );

  React.useEffect(() => {
    dispatch({
      type: "UPDATE_CUSTOM_REMARKS",
      payload: {
        jobdescription: remarks.jobDescription,
        nameOnScreen: interviewerName,
        culturalFit: remarks.culturalFit,
        CompanyLogo: companyLogo,
        closingRemarks: remarks.closingRemarks,
        openingRemarks: remarks.openingRemarks,
      },
    });
  }, [remarks, interviewerName]);

  const handleFileChange = (file: File) => {
    setCompanyLogo(file);
    console.log(fileBlob);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    console.log(e.target.value, e.target.name);
    setRemarks((prevData) => ({
      ...prevData,
      [e.target.name]: e.target.value,
    }));
  };

  const handleInterviewerNameChange = (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    setInterviewerName(event.target.value);
  };

  return (
    <div>
      <div className="w-full text-start mb-3 text-3xl font-bold flex items-center gap-5 justify-start text-black max-w-screen-xl mx-auto">
        <h2 className="flex">Create a Job Interview</h2>
        <span className="center text-lg text-red-600">
          &#42; All fields are mandatory
        </span>
      </div>

      <div className="grid grid-cols-3 xl:gap-8 max-w-screen-xl mx-auto gap-5 h-screen overflow-y-auto no-scrollbar items-start place-content-start">
        <div>
          <div className="flex items-center justify-start">
            <label className="text-gray-700 text-xl font-medium">
              Cultural Fit
            </label>
            <span className="text-red-500 text-2xl">&#42;</span>
          </div>
          <textarea
            id="description"
            name="culturalFit"
            className="border border-black/10 rounded-md px-2 py-3 h-52  text-black w-full focus:outline-none focus:gray-gray-500 focus:ring focus:ring-gray-200"
            value={remarks.culturalFit}
            onChange={(e) => handleInputChange(e)}
          />
        </div>
        <div>
          <div className="flex items-center justify-start">
            <label className="text-gray-700 text-xl font-medium">
              Job Description
            </label>
            <span className="text-red-500 text-2xl">&#42;</span>
          </div>

          <textarea
            id="description"
            name="jobDescription"
            className="border border-black/10 rounded-md px-2 py-3 h-52  text-black w-full focus:outline-none focus:gray-gray-500 focus:ring focus:ring-gray-200"
            value={remarks.jobDescription}
            onChange={(e) => handleInputChange(e)}
          />
        </div>
        <div>
          <div className="flex items-center justify-start">
            <label className="text-gray-700 text-xl font-medium">
              Opening remarks
            </label>
            <span className="text-red-500 text-2xl">&#42;</span>
          </div>
          <textarea
            id="description"
            name="openingRemarks"
            className="border border-black/10 rounded-md px-2 py-3 h-52  text-black w-full focus:outline-none focus:gray-gray-500 focus:ring focus:ring-gray-200"
            value={remarks.openingRemarks}
            onChange={(e) => handleInputChange(e)}
          />
        </div>
        <div>
          <div className="flex items-center justify-start">
            <label className="text-gray-700 text-xl font-medium">
              Closing remarks
            </label>
            <span className="text-red-500 text-2xl">&#42;</span>
          </div>
          <textarea
            id="description"
            name="closingRemarks"
            className="border border-black/10 rounded-md px-2 py-3 h-52  text-black w-full focus:outline-none focus:gray-gray-500 focus:ring focus:ring-gray-200"
            value={remarks.closingRemarks}
            onChange={(e) => handleInputChange(e)}
          />
        </div>
        <div>
          <InputField
            label="Interviewer Name"
            placeholder="Enter interviewer name"
            type="text"
            id="interviewerName"
            value={interviewerName}
            onChange={handleInterviewerNameChange}
          />
        </div>
      </div>
    </div>
  );
};

export default CustomRemarks;
