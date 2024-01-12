import React from "react";
import {
  IconCalendarEvent,
  IconCalendarMonth,
  IconPlus,
} from "@tabler/icons-react";
import { Badge } from "@/components/custom/badge";
import Link from "next/link";

type Props = {};

const page = (props: Props) => {
  const dummyInterviewData = [
    {
      id: 1,
      label: "Job Interview",
      title: "Project Management",
      description: "Construction",
      tags: [
        "Industry Knowledge",
        "Skills & Technical",
        "Leadership",
        "Problem Solving",
        "Ethics and Integrity",
      ],
      startDate: "2021-07-12",
      endDate: "2021-07-12",
      createdOn: "2021-07-12",
    },
    {
      id: 2,
      label: "Interview",
      title: "Interview 2",
      description: "This is the description of the interview",
      tags: ["tag1", "tag2", "tag3"],
      startDate: "2021-07-12",
      endDate: "2021-07-12",
      createdOn: "2021-07-12",
    },
    {
      id: 3,
      label: "Interview",
      title: "Interview 3",
      description: "This is the description of the interview",
      tags: ["tag1", "tag2", "tag3"],
      startDate: "2021-07-12",
      endDate: "2021-07-12",
      createdOn: "2021-07-12",
    },
    {
      id: 34,
      label: "Interview",
      title: "Interview 4",
      description: "This is the description of the interview",
      tags: ["tag1", "tag2", "tag3"],
      startDate: "2021-07-12",
      endDate: "2021-07-12",
      createdOn: "2021-07-12",
    },
    {
      id: 35,
      label: "Interview",
      title: "Interview 5",
      description: "This is the description of the interview",
      tags: ["tag1", "tag2", "tag3"],
      startDate: "2021-07-12",
      endDate: "2021-07-12",
      createdOn: "2021-07-12",
    },
    {
      id: 36,
      label: "Interview",
      title: "Interview 6",
      description: "This is the description of the interview",
      tags: ["tag1", "tag2", "tag3"],
      startDate: "2021-07-12",
      endDate: "2021-07-12",
      createdOn: "2021-07-12",
    },
    {
      id: 37,
      label: "Interview",
      title: "Interview 7",
      description: "This is the description of the interview",
      tags: ["tag1", "tag2", "tag3", "tag4", "tag5", "tag6", "tag7", "tag8"],
      startDate: "2021-07-12",
      endDate: "2021-07-12",
      createdOn: "2021-07-12",
    },
    {
      id: 38,
      label: "Interview",
      title: "Interview 8",
      description: "This is the description of the interview",
      tags: ["tag1", "tag2", "tag3"],
      startDate: "2021-07-12",
      endDate: "2021-07-12",
      createdOn: "2021-07-12",
    },
  ];
  if (dummyInterviewData.length < 0) {
    return (
      <div className="w-full h-full flex items-center justify-center">
        <CreateInterviewCard />;
      </div>
    );
  }
  return (
    <div className="w-full flex flex-wrap p-5 gap-5">
      {dummyInterviewData.map((interview) => (
        <InterviewCard {...interview} key={interview.id} />
      ))}
    </div>
  );
};

export default page;

function CreateInterviewCard() {
  return (
    <div>
      <div className="flex  text-gray-500">
        <IconCalendarMonth size={70} stroke={1.5} color="currentColor" />
        <p className="text-3xl text-gray-500 font-semibold">
          Create Your First <br /> Interview Now{" "}
        </p>
      </div>
      <button className="w-full mt-4 px-3 py-2 bg-black font-semibold text-white rounded-full h-12 text-xl flex space-x-3 justify-center items-center">
        <IconPlus />
        Create
      </button>
    </div>
  );
}

interface InterviewCardProps {
  id: number;
  label: string;
  title: string;
  description: string;
  tags: Array<string>;
  startDate: string;
  endDate: string;
  createdOn: string;
}
function InterviewCard({
  id,
  createdOn,
  description,
  endDate,
  label,
  startDate,
  tags,
  title,
}: InterviewCardProps) {
  return (
    <Link
      href={"/dashboard/interview/interview-details/" + id}
      className="p-4 rounded-md shadow-md flex flex-col gap-2 min-w-[350px] max-w-[350px] min-h-[280px] max-h-[300px]"
    >
      <Badge
        content={label}
        color="gray"
        type="custom"
        customClassName="bg-black max-w-fit px-2 py-1 text-white rounded-md"
      />
      <h2 className="font-bold text-xl">{title}</h2>
      <p className="text-gray-500">{description}</p>
      <div className="flex flex-wrap gap-2">
        {tags.map((tag) => (
          <Badge content={tag} color="gray" radius="full" key={tag} />
        ))}
      </div>
      <div className="mt-auto flex flex-col gap-2">
        <div className="flex gap-2">
          <Badge
            content={startDate}
            color="gray"
            Icon={IconCalendarEvent}
            type="outlined"
          />
          <Badge
            content={endDate}
            color="gray"
            Icon={IconCalendarEvent}
            type="filled"
          />
        </div>
        <p className="text-gray-400">Created on {createdOn}</p>
      </div>
    </Link>
  );
}
