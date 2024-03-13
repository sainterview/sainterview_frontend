"use client";
import React from "react";
import {
  IconCalendarEvent,
  IconCalendarMonth,
  IconPlus,
} from "@tabler/icons-react";
import { Badge } from "@/components/custom/badge";
import Link from "next/link";
import axios from "axios";
import { API_BASE_URL } from "@/utils/config";
import useSWR from "swr";
import { InterviewCard as InterviewCardType } from "@/types/interview";

type Props = {};

const Page = (props: Props) => {
  const fetcher = async (url: string) => {
    const token = localStorage.getItem("token");
    const headers = token
      ? {
          Authorization: `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJJRCI6Ik9STjM2MiIsImVtYWlsIjoiYW1hem9uQHRlc3QuY29tIiwiZXhwIjoxNzEwNDI1Mjg5fQ.9-KvK7YQzr_LCaRONDTVsQNoiJUJhKYfzrB2uHP_2jk`,
        }
      : {
          Authorization: `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJJRCI6Ik9STjM2MiIsImVtYWlsIjoiYW1hem9uQHRlc3QuY29tIiwiZXhwIjoxNzEwNDI1Mjg5fQ.9-KvK7YQzr_LCaRONDTVsQNoiJUJhKYfzrB2uHP_2jk`,
        };

    const res = await axios.get(url, { headers });
    return res.data;
  };
  const { data, error, isLoading } = useSWR(
    `${API_BASE_URL}/interviews`,
    fetcher,
  );
  console.log(data);

  if (isLoading) {
    return <div>Loading....</div>;
  }

  if (error) {
    return <div>error Fetching Data</div>;
  }

  if (!data.data || data.data.length < 0) {
    return (
      <div className="w-full h-full flex items-center justify-center">
        <CreateInterviewCard />;
      </div>
    );
  }
  return (
    <div className="w-full flex flex-wrap p-5 gap-5">
      {data.data.map((interview: InterviewCardType) => (
        <InterviewCard {...interview} key={interview.id} />
      ))}
    </div>
  );
};

export default Page;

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
  start_time,
  end_time,
  industry,
  created_at,
  designation,
  tags,
  job_role,
  status,
}: InterviewCardType) {
  return (
    <Link
      href={`${
        status == "PENDING" ? "#" : `/dashboard/interview/details/${id}`
      }`}
      className="relative p-4 rounded-md shadow-md flex flex-col gap-2 min-w-[350px] max-w-[350px] min-h-[280px] max-h-[300px]"
    >
      {status == "PENDING" ? (
        <div className="absolute inset-0 bg-gray-500/45 flex items-center justify-center">
          <p className="text-white font-black text-xl animate-pulse">
            Creating Interview....
          </p>
        </div>
      ) : (
        ""
      )}
      <Badge
        content={industry}
        color="gray"
        type="custom"
        customClassName="bg-black max-w-fit px-2 py-1 text-white rounded-md"
      />
      <h2 className="font-bold text-xl">{designation}</h2>
      <p className="text-gray-500">{job_role}</p>
      <div className="flex flex-wrap gap-2">
        {tags.map((tag) => (
          <Badge content={tag} color="gray" radius="full" key={tag} />
        ))}
      </div>
      <div className="mt-auto flex flex-col gap-2">
        <div className="flex gap-2">
          <Badge
            content={new Date(start_time).toLocaleString()}
            color="gray"
            Icon={IconCalendarEvent}
            type="outlined"
          />
          <Badge
            content={new Date(end_time).toLocaleString()}
            color="gray"
            Icon={IconCalendarEvent}
            type="filled"
          />
        </div>
        <p className="text-gray-400">
          Created on {new Date(created_at).toLocaleString()}
        </p>
      </div>
    </Link>
  );
}
