import { IconFile, IconVideo } from "@tabler/icons-react";
import React from "react";
import { tabList } from "./CustomTab";

interface Props {
  attendee_id: string;
  email: string;
  id: string;
  interview_id: string;
  jdcv_match: number;
  parameter_score: number;
  questions: number;
}
export function getRandomFloatBetween(min = 4, max = 10) {
  return Math.random() * (max - min) + min;
}
export default function CompleteListCard(props: Props) {
  const scores = [
    getRandomFloatBetween(),
    getRandomFloatBetween(),
    getRandomFloatBetween(),
  ];

  const tabscores = [
    { name: "JD/CV Match", value: props.jdcv_match, color: "green" },
    { name: "Parameters", value: props.parameter_score, color: "pink" },
    { name: "Custom Questions", value: props.questions, color: "purple" },
    {
      name: "Overall",
      value: (props.questions + props.parameter_score + props.jdcv_match) / 3,
      color: "black",
    },
  ];
  return (
    <div className="shadow rounded-lg p-5 flex items-center gap-5">
      <div className="flex flex-col gap-2 items-center">
        <h2 className="text-xl font-bold">{props.email}</h2>
        <span>{props.attendee_id}</span>
        <div className="flex gap-2">
          {/* <CustomButton Icon={IconVideo} label="Video" />
          <CustomButton Icon={IconFile} label="Download" /> */}
        </div>
      </div>
      <div className="flex-1 grid grid-cols-4 justify-items-center gap-3 place-items-center">
        {tabscores.map(({ color, name, value }, index) => (
          <div className="flex flex-col gap-1 items-center flex-1" key={name}>
            <span className={`text-${color}-600 font-bold`}>{name}</span>
            <div
              className={`px-5 py-5 flex flex-col items-center max-w-fit bg-${color}-100 rounded-md shadow text-${color}-600`}
            >
              <span className="font-bold text-xs">Overall Score</span>
              <span className="text-2xl font-bold">{value}</span>
            </div>
          </div>
        ))}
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
