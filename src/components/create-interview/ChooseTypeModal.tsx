"use client";
import React from "react";
import {
  CollegeAdmissionIcon,
  JobInterviewIcon,
  ExitInterviewIcon,
} from "@/components/icons";
import Link from "next/link";

type Props = {};

const ChooseTypeModal = (props: Props) => {
  const [selectedType, setSelectedType] = React.useState("job-interview");

  const interviewTypes = [
    {
      title: "Job Interview",
      icon: JobInterviewIcon,
      value: "job-interview",
    },
    {
      title: "College Interview",
      icon: CollegeAdmissionIcon,
      value: "college-interview",
    },
    {
      title: "Exit Interview",
      icon: ExitInterviewIcon,
      value: "exit-interview",
    },
  ];

  return (
    <>
      <div className="flex justify-center items-center space-x-8 h-3/4 ">
        {interviewTypes.map((type, index) => (
          <div
            key={index}
            className={`flex flex-col items-center justify-center rounded-xl space-y-2 cursor-pointer p-2 h-fit shadow-custom-md ${
              selectedType === type.value
                ? "text-white bg-[#232426] "
                : "text-black"
            }`}
            onClick={() => setSelectedType(type.value)}
          >
            <type.icon className={`w-16 h-16 `} />
            <p className="text-lg font-semibold">{type.title}</p>
          </div>
        ))}
      </div>
      <div className="justify-self-end align-bottom w-full flex justify-center">
        <Link
          href="/dashboard/popups/basic-interview-details"
          className="px-4 py-2 rounded-full text-white bg-black text-2xl font-semibold"
        >
          Next
        </Link>
      </div>
    </>
  );
};

export default ChooseTypeModal;
