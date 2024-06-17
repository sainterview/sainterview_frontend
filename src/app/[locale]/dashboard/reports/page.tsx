"use client";
import ReportCard from "@/components/custom/reportCard";
import StatsCard from "@/components/custom/statsCard";
import { useNotification } from "@/context/NotificationContext";
import { IconCalendarMonth, IconPlus } from "@tabler/icons-react";
import React, { useEffect } from "react";
import axios from "axios";
import useSWR from "swr";
import { API_BASE_URL } from "@/utils/config";
import FullScreenLoader from "@/components/custom/loaders/FullScreenLoader";

type Props = {};

// const dummyInterviewData = [
//   {
//     id: 4,
//     title: "Senior Smart Contract Developer",
//   },
//   {
//     id: 2,
//     title: "Senior Smart Contract Developer",
//   },
//   {
//     id: 3,
//     title: "Senior Smart Contract Developer",
//   },
//   {
//     id: 1,
//     title: "Frontend Developer",
//   },
//   {
//     id: 5,
//     title: "Frontend Developer",
//   },
//   {
//     id: 6,
//     title: "Frontend Developer",
//   },
// ];

// const dummyInterviewData2 = [
//   {
//     id: 1,
//     reports: [
//       {
//         id: 1,
//         title: "OverAll Analysis",
//         persons: [
//           {
//             id: 2,
//             name: "M Akil P Raj",
//             email: "praj2k2@gmail.com",
//             score: getRandomFloatBetween().toFixed(2),
//           },
//           {
//             id: 3,
//             name: "Sai Prasad",
//             email: "sai.prasad@levantate.io",
//             score: getRandomFloatBetween().toFixed(2),
//           },
//           {
//             id: 4,
//             name: "ALfrin Paulose",
//             email: "alfrinpaulose@gmail.com",
//             score: getRandomFloatBetween().toFixed(2),
//           },
//           {
//             id: 5,
//             name: "Ananya Siraj",
//             email: "ananya.siraj@levante.io",
//             score: getRandomFloatBetween().toFixed(2),
//           },
//         ],
//       },
//       {
//         id: 2,
//         title: "Parameter Analysis",
//         color: "#1BBA02",
//         persons: [
//           {
//             id: 2,
//             name: "M Akil P Raj",
//             email: "praj2k2@gmail.com",
//             score: getRandomFloatBetween().toFixed(2),
//           },
//           {
//             id: 3,
//             name: "Sai Prasad",
//             email: "sai.prasad@levantate.io",
//             score: getRandomFloatBetween().toFixed(2),
//           },
//           {
//             id: 4,
//             name: "ALfrin Paulose",
//             email: "alfrinpaulose@gmail.com",
//             score: getRandomFloatBetween().toFixed(2),
//           },
//           {
//             id: 5,
//             name: "Ananya Siraj",
//             email: "ananya.siraj@levante.io",
//             score: getRandomFloatBetween().toFixed(2),
//           },
//         ],
//       },
//       {
//         id: 3,
//         title: "JD/CV Match",
//         persons: [
//           {
//             id: 2,
//             name: "M Akil P Raj",
//             email: "praj2k2@gmail.com",
//             score: getRandomFloatBetween().toFixed(2),
//           },
//           {
//             id: 3,
//             name: "Sai Prasad",
//             email: "sai.prasad@levantate.io",
//             score: getRandomFloatBetween().toFixed(2),
//           },
//           {
//             id: 4,
//             name: "ALfrin Paulose",
//             email: "alfrinpaulose@gmail.com",
//             score: getRandomFloatBetween().toFixed(2),
//           },
//           {
//             id: 5,
//             name: "Ananya Siraj",
//             email: "ananya.siraj@levante.io",
//             score: getRandomFloatBetween().toFixed(2),
//           },
//         ],
//       },
//       {
//         id: 4,
//         title: "Report 3",
//         persons: [
//           {
//             id: 2,
//             name: "M Akil P Raj",
//             email: "praj2k2@gmail.com",
//             score: getRandomFloatBetween().toFixed(2),
//           },
//           {
//             id: 3,
//             name: "Sai Prasad",
//             email: "sai.prasad@levantate.io",
//             score: getRandomFloatBetween().toFixed(2),
//           },
//           {
//             id: 4,
//             name: "ALfrin Paulose",
//             email: "alfrinpaulose@gmail.com",
//             score: getRandomFloatBetween().toFixed(2),
//           },
//           {
//             id: 5,
//             name: "Ananya Siraj",
//             email: "ananya.siraj@levante.io",
//             score: getRandomFloatBetween().toFixed(2),
//           },
//         ],
//       },
//     ],
//   },
// ];

const Page = (props: Props) => {
  const [selected, setSelected] = React.useState(1);
  const { notify } = useNotification();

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
    `${API_BASE_URL}/organization`,
    fetcher,
  );
  if (isLoading) {
    return <FullScreenLoader />;
  }
  if (error) {
    return <div>error fetching reports</div>;
  }
  const interviewStats = [
    {
      value: data.data ? data.data?.interviews?.length : 0,
      label: "Interviews",
      title: "Interview Created",
    },
    {
      value: 0,
      label: "Reports",
      title: "Reports Genarated",
    },
  ];

  return (
    <>
      <div className="flex  items-start justify-evenly mt-12 flex-wrap">
        {interviewStats.map((item, index) => {
          return <StatsCard key={index} {...item} />;
        })}
      </div>
      <div className="flex justify-between items-center my-4 mt-8 px-8">
        <div>
          <h1 className="text-3xl font-bold text-black">
            Recent Interviews Analysis
          </h1>
          <p className="text-gray-500 my-2 text-xl">
            On the basis of each analaysis{" "}
          </p>
        </div>
        {/* <button className="px-5 py-2 rounded-lg text-white font-bold bg-[#21272A]">
          Download Report
        </button>  */}
      </div>
      {/* <div className="my-5">
        <div className="flex flex-wrap gap-5 p-5">
          {dummyInterviewData.map((interview) => (
            <button
              className={`px-4 py-2   rounded-full font-bold ${selected == interview.id
                  ? "bg-gray-500 text-white"
                  : "text-gray-500 border border-gray-500"
                }`}
              key={interview.id}
              onClick={() => setSelected(interview.id)}
            >
              {interview.title}
            </button>
          ))}
          <button className="underline">View All</button>
        </div>
      </div> */}

      {/* <div className="mb-11">
        {dummyInterviewData2.map((item) => (
          <div className="flex gap-8 flex-wrap" key={item.id}>
            {item.id === selected &&
              (item.reports ? (
                item.reports.map((report) => (
                  <React.Fragment key={report.id}>
                    <ReportCard {...report} />
                  </React.Fragment>
                ))
              ) : (
                <p>No reports available.</p>
              ))}
          </div>
        ))}
      </div> */}
      <div className="w-full h-full flex items-center justify-center">
        <div>
          <div className="flex  text-gray-500">
            <IconCalendarMonth size={70} stroke={1.5} color="currentColor" />
            <p className="text-5xl text-gray-500 font-semibold">
              No Data Available For Existing Interviews <br />
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Page;
