"use client";

import React, { useState } from "react";
import CompleteListCard from "./CompleteListCard";
import axios from "axios";
import useSWR from "swr";
import { API_BASE_URL } from "@/utils/config";
import FullScreenLoader from "@/components/custom/loaders/FullScreenLoader";
import { Icon24Hours } from "@tabler/icons-react";
import SpecificListCard from "./SpecificListCard";
import {
  AllAttendeeDetails,
  SpecificAttendeeDetails,
  Tag,
} from "@/types/interview";

enum TabList {
  Overall = "Overall",
  Parameters = "Parameters",
  CultureFit = "Culture Fit",
  JDCVMatch = "JD/CV Match",
  CustomQuestions = "Custom Questions",
}

const maindummyData: AllAttendeeDetails[] = [
  {
    id: "",
    attendee_id: "ATND028",
    email: "praj2k2@gmail.com",
    interview_id: "",
    jdcv_match: 8,
    parameter_score: 7.8,
    questions: 9,
    overall_score: 8.266,
  },
  {
    id: "",
    attendee_id: "ATND030",
    email: "anaya.siraj@levantate.io",
    interview_id: "",
    jdcv_match: 7.5,
    overall_score: 7.16,
    parameter_score: 5.4,
    questions: 8.6,
  },
];

const dummySpecificData = {
  [TabList.Parameters]: [
    {
      attendee_id: "ATND028",
      email: "praj2k2@gmail.com",
      color: "green-600",
      tags: [
        { name: "Technical Proficiency", value: 95 },
        { name: "Problem-Solving Aptitude", value: 92 },
        { name: "Communication Skills", value: 80 },
        { name: "Time Management", value: 88 },
        { name: "Adaptability", value: 75 },
      ],
      overall_score: 7.8,
    },
    {
      attendee_id: "ATND030",
      email: "anaya.siraj@levantate.io",
      color: "green-600",
      tags: [
        { name: "Technical Proficiency", value: 80 },
        { name: "Problem-Solving Aptitude", value: 85 },
        { name: "Communication Skills", value: 70 },
        { name: "Time Management", value: 65 },
        { name: "Adaptability", value: 82 },
      ],
      overall_score: 5.4,
    },
  ],
  [TabList.CultureFit]: [
    {
      attendee_id: "ATND028",
      email: "praj2k2@gmail.com",
      color: "orange-600",
      tags: [
        { name: "Team Collaboration", value: 90 },
        { name: "Value Alignment", value: 85 },
        { name: "Enthusiasm", value: 92 },
        { name: "Growth Mindset", value: 88 },
        { name: "Initiative", value: 78 },
      ],
      overall_score: 8,
    },
    {
      attendee_id: "ATND030",
      email: "anaya.siraj@levantate.io",
      color: "orange-600",
      tags: [
        { name: "Team Collaboration", value: 75 },
        { name: "Value Alignment", value: 80 },
        { name: "Enthusiasm", value: 85 },
        { name: "Growth Mindset", value: 72 },
        { name: "Initiative", value: 68 },
      ],
      overall_score: 7.5,
    },
  ],
  [TabList.JDCVMatch]: [
    {
      attendee_id: "ATND028",
      email: "praj2k2@gmail.com",
      color: "pink-600",
      tags: [
        { name: "Experience Relevance", value: 92 },
        { name: "Skill Match", value: 88 },
        { name: "Education Fit", value: 75 },
        { name: "Project Experience", value: 95 },
        { name: "Career Progression", value: 80 },
      ],
      overall_score: 8,
    },
    {
      attendee_id: "ATND030",
      email: "anaya.siraj@levantate.io",
      color: "pink-600",
      tags: [
        { name: "Experience Relevance", value: 80 },
        { name: "Skill Match", value: 75 },
        { name: "Education Fit", value: 85 },
        { name: "Project Experience", value: 70 },
        { name: "Career Progression", value: 65 },
      ],
      overall_score: 7.5,
    },
  ],
  [TabList.CustomQuestions]: [
    {
      attendee_id: "ATND028",
      email: "praj2k2@gmail.com",
      color: "purple-600",
      tags: [
        { name: "Industry Knowledge", value: 85 },
        { name: "Problem Solving", value: 92 },
        { name: "Leadership", value: 78 },
        { name: "Technical Skills", value: 95 },
        { name: "Communication", value: 80 },
      ],
      overall_score: 9,
    },
    {
      attendee_id: "ATND030",
      email: "anaya.siraj@levantate.io",
      color: "purple-600",
      tags: [
        { name: "Industry Knowledge", value: 85 },
        { name: "Problem Solving", value: 92 },
        { name: "Leadership", value: 78 },
        { name: "Technical Skills", value: 95 },
        { name: "Communication", value: 80 },
      ],
      overall_score: 8.6,
    },
  ],
};

export const tabList = [
  {
    name: TabList.Overall,
    color: "gray",
  },
  {
    name: TabList.Parameters,
    color: "green",
  },
  {
    name: TabList.CultureFit,
    color: "orange",
  },
  {
    name: TabList.JDCVMatch,
    color: "pink",
  },
  {
    name: TabList.CustomQuestions,
    color: "purple",
  },
];

export const CustomTab = ({ interviewID }: { interviewID: string }) => {
  const [activeTab, setActiveTab] = useState<TabList>(TabList.Overall);
  const fetcher = async (url: string) => {
    const token = localStorage.getItem("jwtToken");
    const headers = token
      ? {
          Authorization: `Bearer ${token}`,
        }
      : {
          Authorization: `Bearer `,
        };

    const res = await axios.get(url, { headers });
    return res.data;
  };

  const { data, error, isLoading } = useSWR(
    `${API_BASE_URL}/score/${interviewID}`,
    fetcher,
  );

  if (isLoading) {
    return <FullScreenLoader />;
  }

  if (error) {
    return <>Error Fetcing adata</>;
  }

  console.log(data);
  return (
    <>
      {interviewID != "INTVX763" ? (
        <div className="w-full h-full flex items-center justify-center">
          <div>
            <div className="flex flex-col items-center  text-gray-500">
              <Icon24Hours size={70} stroke={1.5} color="currentColor" />
              <p className="text-5xl text-gray-500 font-semibold mt-3">
                No Data Available For Existing Interviews <br />
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div>
          <div className="grid grid-cols-5 gap-3 p-5">
            {tabList?.map(({ color, name }) => (
              <button
                key={color + name}
                className={` p-3 bg-${color}-100 text-${color}-600 rounded-t-lg font-[600] min-w-[100px] w-auto text-xl ${
                  activeTab === name && `scale-125`
                }`}
                onClick={() => setActiveTab(name)}
              >
                {name}
              </button>
            ))}
          </div>
          <div className="flex-1 flex flex-col gap-10 overflow-auto p-3 mt-8">
            {activeTab !== "Overall"
              ? dummySpecificData == null
                ? "No Data"
                : dummySpecificData[activeTab].map((item, index) => (
                    <div key={index}>
                      <SpecificListCard {...item} />
                    </div>
                  ))
              : maindummyData.length <= 0
                ? "No Data"
                : maindummyData.map((item, index) => (
                    <div key={index} className="center flex-col gap-5 w-full">
                      <CompleteListCard {...item} />
                    </div>
                  ))}
          </div>
        </div>
      )}
    </>
  );
};
