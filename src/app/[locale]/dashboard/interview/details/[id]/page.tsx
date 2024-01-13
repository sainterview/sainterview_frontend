import Header from "@/components/custom/header/Header";
import StatsCard from "@/components/custom/statsCard";
import React from "react";
import { CustomTab } from "./_components/CustomTab";

type Props = {};

const page = (props: Props) => {
  return (
    <div className="flex flex-col h-full">
      <Header title="Interview" />
      <div className="flex justify-between mt-5">
        <div>
          <h2 className="text-2xl font-bold">Project Management</h2>
          <span className="text-gray-400 text-lg">Construction</span>
        </div>
        <StatsCard title="Job Interview" value={127} label="attendees" />
      </div>
      <div className="mt-3"></div>
      <CustomTab />
    </div>
  );
};

export default page;
