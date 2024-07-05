"use client";
import Header from "@/components/custom/header/Header";
import StatsCard from "@/components/custom/statsCard";
import React from "react";
import { CustomTab } from "./_components/CustomTab";
import { API_BASE_URL } from "@/utils/config";
import axios from "axios";
import useSWR from "swr";
import FullScreenLoader from "@/components/custom/loaders/FullScreenLoader";
import Link from "next/link";

const Page = ({ params }: { params: { id: string } }) => {
  interface InterviewScore {
    data: {
      areas_of_improvement: string;
      culture_fit_score: number;
      email: string;
      id: string;
      jd_cv_score: number;
      overall: string;
      parameter_scores: string[];
      question_score: number;
      strength: string;
      video_urls: string[];
    }[];
  }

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
  const { data, error, isLoading } = useSWR<InterviewScore>(
    `${API_BASE_URL}/interview/${params.id}/score`,
    fetcher,
  );

  if (isLoading) {
    return <FullScreenLoader />;
  }
  if (error) {
    return <div>error fetching interview scores</div>;
  }

  return (
    <div className="flex flex-col h-full">
      <div className="flex gap-10">
        <Header title="Interview Details" />
        <Link
          className=" min-w-fit border-[1px] text-white bg-black py-2 px-4 rounded-lg font-semibold"
          href={`${params.id}/attendeeDetails/`}
        >
          Attendee Details
        </Link>
      </div>
      <div className="flex justify-between mt-5 px-10">
        <div>
          <h2 className="text-2xl font-bold "></h2>
          <span className="text-gray-400 text-lg"></span>
        </div>
        <div className="mr-10">
          <StatsCard
            title="Job Interview"
            value={data?.data?.length ? data.data.length : 0}
            label="attendees"
          />
        </div>
      </div>
      <div className="mt-3"></div>
      <div>
        <CustomTab interviewID={params.id} />
      </div>
    </div>
  );
};
export default Page;
