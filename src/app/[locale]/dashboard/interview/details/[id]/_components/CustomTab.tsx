"use client";

import React, { useState } from "react";
import CompleteListCard from "./CompleteListCard";
import axios from "axios";
import useSWR from "swr";
import { API_BASE_URL } from "@/utils/config";
import FullScreenLoader from "@/components/custom/loaders/FullScreenLoader";
import { Icon24Hours, IconCalendarMonth } from "@tabler/icons-react";

enum TabList {
  UserDetails = "User Details",
  Parameters = "Parameters",
  CultureFit = "Culture Fit",
  JDCVMatch = "JD/CV Match",
  CustomQuestions = "Custom Questions",
  Overall = "Overall",
}
export const tabList = [
  {
    name: TabList.UserDetails,
    color: "gray",
  },
  {
    name: TabList.Parameters,
    color: "green",
  },
  {
    name: TabList.JDCVMatch,
    color: "pink",
  },
  {
    name: TabList.CustomQuestions,
    color: "purple",
  },
  {
    name: TabList.Overall,
    color: "black",
  },
];

interface ListItemWithColor {
  name: TabList;
  color: string;
}
interface CustomTabListProps {
  tabList: Array<ListItemWithColor>;
  activeTab: string;
  setActiveTab: React.Dispatch<React.SetStateAction<TabList>>;
  interviewID: string;
}
interface AttendeeDetails {
  attendee_id: string;
  email: string;
  id: string;
  interview_id: string;
  jdcv_match: number;
  parameter_score: number;
  questions: number;
}
const CustomTabList = (props: CustomTabListProps) => {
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
    `${API_BASE_URL}/score/${props.interviewID}`,
    fetcher,
  );
  if (isLoading) {
    return <FullScreenLoader />;
  }

  console.log(data);
  return (
    <>
      {" "}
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
          <div className="grid grid-cols-5">
            {/* {props.tabList.map(({ color, name }) => (
              <button
                key={color + name}
                className={` p-3 bg-${color}-100 text-${color}-600 rounded-t-md font-[600] min-w-[100px] w-auto ${
                  props.activeTab === name && `shadow-md`
                }`}
                onClick={() => props.setActiveTab(name)}
              >
                {name}
              </button>
            ))} */}
          </div>
          <div>
            <CustomTabPanel data={data.data} />
          </div>
        </div>
      )}
    </>
  );
};
const CustomTabPanel = ({ data }: { data: AttendeeDetails[] }) => {
  return (
    <div className="flex-1 flex flex-col gap-2 overflow-auto p-3">
      {data.length <= 0
        ? "No Data"
        : data.map(
            (
              item,
              index, // Corrected 'items' to 'item'
            ) => (
              <div key={index}>
                <CompleteListCard {...item} />
              </div>
            ),
          )}
    </div>
  );
};
export const CustomTab = ({ interviewID }: { interviewID: string }) => {
  const [activeTab, setActiveTab] = useState<TabList>(TabList.Overall);
  const tabListProps: CustomTabListProps = {
    tabList,
    activeTab,
    setActiveTab,
    interviewID,
  };
  return (
    <div className="h-full p-3 flex flex-col gap-2 overflow-auto">
      <CustomTabList {...tabListProps} />
    </div>
  );
};
