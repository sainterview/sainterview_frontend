"use client";
import React from "react";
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
  const [jobDescription, setJobDescription] = React.useState<string>(
    state.customRemarks.jobdescription,
  );
  const [culturalFit, setCulturalFit] = React.useState<string>(
    state.customRemarks.culturalFit,
  );
  const [openingRemarks, setOpeningRemarks] = React.useState<string>(
    state.customRemarks.culturalFit,
  );
  const [closingRemarks, setClosingRemarks] = React.useState<string>(
    state.customRemarks.culturalFit,
  );
  const [interviewerName, setInterviewerName] = React.useState<string>(
    state.customRemarks.nameOnScreen,
  );

  React.useEffect(() => {
    dispatch({
      type: "UPDATE_CUSTOM_REMARKS",
      payload: {
        jobdescription: jobDescription,
        nameOnScreen: interviewerName,
        culturalFit: culturalFit,
        CompanyLogo: companyLogo,
        closingRemarks: closingRemarks,
        openingRemarks: openingRemarks,
      },
    });
  }, [jobDescription, interviewerName]);

  const handleFileChange = (file: File) => {
    setCompanyLogo(file);
    console.log(fileBlob);
  };

  const handleJobDescriptionChange = (
    event: React.ChangeEvent<HTMLTextAreaElement>,
  ) => {
    setJobDescription(event.target.value);
  };
  const handleOpeningRemarksChange = (
    event: React.ChangeEvent<HTMLTextAreaElement>,
  ) => {
    setOpeningRemarks(event.target.value);
  };
  const handleclosingRemarksChange = (
    event: React.ChangeEvent<HTMLTextAreaElement>,
  ) => {
    setClosingRemarks(event.target.value);
  };

  const culturalFitChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
    setCulturalFit(event.target.value);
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
            className="border border-black/10 rounded-md px-2 py-3 h-52  text-black w-full focus:outline-none focus:gray-gray-500 focus:ring focus:ring-gray-200"
            value={culturalFit}
            onChange={culturalFitChange}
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
            className="border border-black/10 rounded-md px-2 py-3 h-52  text-black w-full focus:outline-none focus:gray-gray-500 focus:ring focus:ring-gray-200"
            value={jobDescription}
            onChange={handleJobDescriptionChange}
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
            className="border border-black/10 rounded-md px-2 py-3 h-52  text-black w-full focus:outline-none focus:gray-gray-500 focus:ring focus:ring-gray-200"
            value={openingRemarks}
            onChange={handleOpeningRemarksChange}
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
            className="border border-black/10 rounded-md px-2 py-3 h-52  text-black w-full focus:outline-none focus:gray-gray-500 focus:ring focus:ring-gray-200"
            value={closingRemarks}
            onChange={handleclosingRemarksChange}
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
