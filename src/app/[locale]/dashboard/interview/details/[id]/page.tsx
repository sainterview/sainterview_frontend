import Header from "@/components/custom/header/Header";
import StatsCard from "@/components/custom/statsCard";
import React from "react";
import { CustomTab } from "./_components/CustomTab";

type Props = {
  params: { id: string };
};

const Page = ({ params }: { params: { id: string } }) => {
  console.log(params.id + "Pradnsjdhjkh");
  return (
    <div className="flex flex-col h-full">
      <Header title="Interview Details" />
      <div className="flex justify-between mt-5">
        <div>
          <h2 className="text-2xl font-bold "></h2>
          <span className="text-gray-400 text-lg"></span>
        </div>
        <StatsCard title="Job Interview" value={0} label="attendees" />
      </div>
      <div className="mt-3"></div>
      <CustomTab interviewID={params.id} />
    </div>
  );
};
export default Page;
