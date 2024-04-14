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
  const [companyLogo, setCompanyLogo] = React.useState<File | null>(
    state.customRemarks.CompanyLogo,
  );
  const [jobDescription, setJobDescription] = React.useState<string>(
    state.customRemarks.jobdescription,
  );
  const [culturalFit, setCulturalFit] = React.useState<string>(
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
      <div className="w-full text-start mb-3 text-3xl font-bold text-black -mt-11">
        <h2 className="flex">Create a Job Interview</h2>
      </div>

      <div className="grid grid-cols-2 xl:gap-24 max-w-screen-xl mx-auto gap-5 h-screen overflow-y-audto no-scrollbar">
        <div className="space-y-11">
          {/* <div>
            <label className="my-2 text-gray-700 text-xl font-medium'">
              Custom opening remarks
            </label>
            <textarea
              id="description"
              className="border border-black/10 rounded-md px-2 py-3 h-32  text-black w-full focus:outline-none focus:gray-gray-500 focus:ring focus:ring-gray-200"
            />
          </div> */}
          <div>
            <label className="my-2 text-gray-700 text-xl font-medium'">
              Cultural Fit
            </label>
            <textarea
              id="description"
              className="border border-black/10 rounded-md px-2 py-3 h-52  text-black w-full focus:outline-none focus:gray-gray-500 focus:ring focus:ring-gray-200"
              value={culturalFit}
              onChange={culturalFitChange}
            />
          </div>
          <div>
            <label className="my-2 text-gray-700 text-xl font-medium'">
              Job Description
            </label>
            <textarea
              id="description"
              className="border border-black/10 rounded-md px-2 py-3 h-52  text-black w-full focus:outline-none focus:gray-gray-500 focus:ring focus:ring-gray-200"
              value={jobDescription}
              onChange={handleJobDescriptionChange}
            />
          </div>
        </div>

        <div className="space-y-11">
          {/* <div>
            <p className="text-gray-600 font-semibold text-xl">Company Logo</p>
            <CustomFileUpload
              fileBlob={null}
              width={100}
              height={52}
              onFileChange={handleFileChange}
              layout="fill"
            />
            {companyLogo && <p>Filename: {companyLogo.name}</p>}
          </div> */}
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
    </div>
  );
};

export default CustomRemarks;
