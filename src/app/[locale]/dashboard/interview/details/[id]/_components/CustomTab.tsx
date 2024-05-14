"use client";

import React, { useState } from "react";
import CompleteListCard from "./CompleteListCard";
import axios from "axios";
import useSWR from "swr";
import { API_BASE_URL } from "@/utils/config";
import FullScreenLoader from "@/components/custom/loaders/FullScreenLoader";
import { Icon24Hours } from "@tabler/icons-react";
import SpecificListCard from "./SpecificListCard.tsx";
import {
  AllAttendeeDetails,
  SpecificAttendeeDetails,
  Tag,
} from "@/types/interview";

const generateDummyData = (count: number): AllAttendeeDetails[] => {
  const dummyData: AllAttendeeDetails[] = [];
  for (let i = 1; i <= count; i++) {
    const attendeeID = i.toString();
    const email = `user${i}@example.com`;
    const interviewID = "1"; // Assuming same interview ID for all attendees
    const jdcvMatch = Math.floor(Math.random() * 100); // Random value between 0 and 100
    const parameterScore = Math.floor(Math.random() * 100); // Random value between 0 and 100
    const questions = Math.floor(Math.random() * 100); // Random value between 0 and 100
    const id = i.toString(); // Assuming each attendee has a unique ID
    const overall_score = 9.8;
    dummyData.push({
      attendee_id: attendeeID,
      email,
      id,
      interview_id: interviewID,
      jdcv_match: jdcvMatch,
      parameter_score: parameterScore,
      questions: questions,
      overall_score: overall_score,
    });
  }
  return dummyData;
};

const generateDummySpecificData = (
  count: number,
): SpecificAttendeeDetails[] => {
  const dummyData: SpecificAttendeeDetails[] = [];
  const tags = [
    "Industry Knowledge",
    "Problem Solving",
    "Leadership",
    "Technical Skills",
    "Communication",
  ];
  for (let i = 1; i <= count; i++) {
    const attendeeID = i.toString();
    const email = `user${i}@example.com`;
    const color = "red-600";
    const dummyTags: Tag[] = [];
    for (const tag of tags) {
      const value = Math.floor(Math.random() * 100); // Random value between 0 and 100
      dummyTags.push({ name: tag, value });
    }
    const overall_score = 10;
    dummyData.push({
      attendee_id: attendeeID,
      email: email,
      color: color,
      tags: dummyTags,
      overall_score: overall_score,
    });
  }
  return dummyData;
};

// Generate 20 dummy data entries for testing
const dummyAllAttendeeData = generateDummyData(20);
const dummySpecificAttendeeData = generateDummySpecificData(20);

enum TabList {
  Overall = "Overall",
  Parameters = "Parameters",
  CultureFit = "Culture Fit",
  JDCVMatch = "JD/CV Match",
  CustomQuestions = "Custom Questions",
}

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
      {data.data.length == 10 ? (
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
                className={` p-3 bg-${color}-100 text-${color}-600 rounded-t-lg font-[600] min-w-[100px] w-auto text-2xl ${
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
              ? dummySpecificAttendeeData.length <= 0
                ? "No Data"
                : dummySpecificAttendeeData.map((item, index) => (
                    <div key={index}>
                      <SpecificListCard {...item} />
                    </div>
                  ))
              : dummyAllAttendeeData.length <= 0
                ? "No Data"
                : dummyAllAttendeeData.map((item, index) => (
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
