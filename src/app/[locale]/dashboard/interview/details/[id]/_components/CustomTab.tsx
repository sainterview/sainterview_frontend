"use client";

import React, { useState } from "react";
import CompleteListCard from "./CompleteListCard";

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
}
const CustomTabList = (props: CustomTabListProps) => {
  return (
    <div className="grid grid-cols-5">
      {props.tabList.map(({ color, name }) => (
        <button
          key={color + name}
          className={` p-3 bg-${color}-100 text-${color}-600 rounded-t-md font-[600] min-w-[100px] w-auto ${
            props.activeTab === name && `shadow-md`
          }`}
          onClick={() => props.setActiveTab(name)}
        >
          {name}
        </button>
      ))}
    </div>
  );
};
const CustomTabPanel = () => {
  return (
    <div className="flex-1 flex flex-col gap-2 overflow-auto p-3">
      <CompleteListCard />
      <CompleteListCard />
      <CompleteListCard />
      <CompleteListCard />
      <CompleteListCard />
      <CompleteListCard />
      <CompleteListCard />
    </div>
  );
};
export const CustomTab = () => {
  const [activeTab, setActiveTab] = useState<TabList>(TabList.Overall);
  const tabListProps: CustomTabListProps = {
    tabList,
    activeTab,
    setActiveTab,
  };
  return (
    <div className="h-full p-3 flex flex-col gap-2 overflow-auto">
      <CustomTabList {...tabListProps} />
      <CustomTabPanel />
    </div>
  );
};
