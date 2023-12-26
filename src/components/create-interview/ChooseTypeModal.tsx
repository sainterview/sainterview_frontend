"use client";
import React from "react";
import {
  CollegeAdmissionIcon,
  JobInterviewIcon,
  ExitInterviewIcon,
} from "@/components/icons";
import Link from "next/link";
import { useData } from "@/context/CreateInterviewContext";
import { CreateInterviewType } from "@/types/interview-modal";

type Props = {};

const ChooseTypeModal = (props: Props) => {
  const [selectedType, setSelectedType] =
    React.useState<CreateInterviewType["insterviewType"]>("job-interview");
  const { state, dispatch } = useData();

  React.useEffect(() => {
    dispatch({ type: "UPDATE_INTERVIEW_TYPE", payload: selectedType });
  }, [selectedType]);

  function handleInterviewTypeChange(
    selectedType: CreateInterviewType["insterviewType"],
  ) {
    setSelectedType(selectedType);
    dispatch({ type: "UPDATE_INTERVIEW_TYPE", payload: selectedType });
  }

  const interviewTypes: {
    title: string;
    icon: React.ComponentType<any>;
    value: CreateInterviewType["insterviewType"];
  }[] = [
    {
      title: "Job Interview",
      icon: JobInterviewIcon,
      value: "job-interview",
    },
    {
      title: "College Interview",
      icon: CollegeAdmissionIcon,
      value: "college-admission",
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
            onClick={() => handleInterviewTypeChange(type.value)}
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
