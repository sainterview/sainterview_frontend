"use client";

import React, { useState } from "react";
import CompleteListCard from "./CompleteListCard";
import axios from "axios";
import useSWR from "swr";
import { API_BASE_URL } from "@/utils/config";
import FullScreenLoader from "@/components/custom/loaders/FullScreenLoader";
import { Icon24Hours, IconBellRinging } from "@tabler/icons-react";
import SpecificListCard from "./SpecificListCard";
import { AllAttendeeDetails } from "@/types/interview";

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
  // {
  //   name: TabList.CultureFit,
  //   color: "orange",
  // },
  // {
  //   name: TabList.JDCVMatch,
  //   color: "pink",
  // },
  // {
  //   name: TabList.CustomQuestions,
  //   color: "purple",
  // },
];

export const CustomTab = (props: { interviewID: string }) => {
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
    `${API_BASE_URL}/interview/${props.interviewID}/score`,
    fetcher,
  );

  interface DataObject {
    areas_of_improvement: string;
    culture_fit_score: number;
    email: string;
    id: string;
    jd_cv_score: number;
    parameter_scores: null | string[]; // Adjust 'any' to match the actual type of parameter_scores if known
    question_score: number;
    strength: string;
    video_urls: null | any; // Adjust 'any' to match the actual type of video_urls if known
  }

  if (isLoading) {
    return <FullScreenLoader />;
  }

  if (
    data.data.map((obj: DataObject) => {
      if (obj.parameter_scores == null || obj.video_urls == null) {
        return true;
      } else {
        return false;
      }
    })
  ) {
    return (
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
    );
  }

  if (error) {
    return <>Error Fetching data</>;
  }

  return (
    <>
      {data.data ? (
        <div className="p-10">
          <div className="flex items-center justify-evenly gap-5 px-5 w-full">
            {tabList?.map(({ color, name }) => (
              <button
                key={color + name}
                className={`p-3 bg-${color}-100 text-${color}-600 rounded-t-lg font-[600] min-w-[50px] w-[30%] min-h-[70px] text-xl ${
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
              ? data.data.map((item: any, index: number) => (
                  <div key={index}>
                    <SpecificListCard {...item} />
                  </div>
                ))
              : data.data.map((item: any, index: number) => (
                  <div key={index} className="center flex-col gap-5 w-full">
                    <CompleteListCard {...item} />
                  </div>
                ))}
          </div>
        </div>
      ) : (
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
      )}
    </>
  );
};
