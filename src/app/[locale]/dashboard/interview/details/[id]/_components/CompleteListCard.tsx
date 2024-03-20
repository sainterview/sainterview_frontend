import { IconFile, IconVideo } from "@tabler/icons-react";
import React from "react";
import { tabList } from "./CustomTab";

export default function CompleteListCard() {
  return (
    <div className="shadow rounded-lg p-5 flex items-center gap-5">
      <div className="flex flex-col gap-2 items-center">
        <h2 className="text-xl font-bold">Test User</h2>
        <span>test@sainterview.com</span>
        <div className="flex gap-2">
          <CustomButton Icon={IconVideo} label="Video" />
          <CustomButton Icon={IconFile} label="Download" />
        </div>
      </div>
      <div className="flex-1 grid grid-cols-5  justify-items-center gap-3">
        {tabList.slice(1).map(({ color, name }) => (
          <div className="flex flex-col gap-1 items-center flex-1" key={name}>
            <span className={`text-${color}-600 font-bold`}>{name}</span>
            <div
              className={`px-5 py-5 flex flex-col items-center max-w-fit bg-${color}-100 rounded-md shadow text-${color}-600`}
            >
              <span className="font-bold text-xs">Overall Score</span>
              <span className="text-2xl font-bold">0</span>
            </div>
          </div>
        ))}
        <div
          className={`p-3 flex flex-col items-center max-w-fit bg-black rounded-md shadow text-white max-h-fit`}
        >
          <span className="font-bold text-xs">Overall Score</span>
          <span className="text-2xl font-bold">0</span>
        </div>
      </div>
    </div>
  );
}

export const CustomButton = (props: { Icon: any; label: string }) => {
  return (
    <button className="text-gray-400 text-xs flex items-center px-2 py-1 border-gray-500 border rounded-full">
      <props.Icon size={20} className="mr-1" />
      {props.label}
    </button>
  );
};
