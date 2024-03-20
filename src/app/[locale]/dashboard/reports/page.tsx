"use client";
import ReportCard from "@/components/custom/reportCard";
import StatsCard from "@/components/custom/statsCard";
import { useNotification } from "@/context/NotificationContext";
import { IconCalendarMonth, IconPlus } from "@tabler/icons-react";
import React, { useEffect } from "react";

type Props = {};

const interviewStats = [
  {
    value: 0,
    label: "attended",
    title: "Total Interviews",
  },
  {
    value: 0,
    label: "Interviews",
    title: "Interview Created",
  },
  {
    value: 0,
    label: "Reports",
    title: "Reports Genarated",
  },
  {
    value: 0,
    label: "rating",
    title: "Average Rating",
  },
];

const dummyInterviewData = [
  {
    id: 1,
    title: "Project Management",
  },
  {
    id: 2,
    title: "Ui/Ux Designer",
  },
  {
    id: 3,
    title: "Software Engineer",
  },
  {
    id: 4,
    title: "Data Analyst",
  },
];

const dummyInterviewData2 = [
  {
    id: 1,
    reports: [
      {
        id: 1,
        title: "OverAll Analysis",
        persons: [
          {
            id: 1,
            name: "Ratheesh PP",
            email: "ratheeshpp@gmail.com",
            score: 4.5,
          },
          { id: 2, name: "Jhon Doe", email: "jhonedoe@gmail.com", score: 3.5 },
          { id: 3, name: "Jhon Doe", email: "jhonedoe@gmail.com", score: 3.5 },
          { id: 4, name: "Jhon Doe", email: "jhonedoe@gmail.com", score: 3.5 },
          { id: 5, name: "Jhon Doe", email: "jhonedoe@gmail.com", score: 3.5 },
        ],
      },
      {
        id: 2,
        title: "Parameter Analysis",
        color: "#1BBA02",
        persons: [
          {
            id: 1,
            name: "Ratheesh PP",
            email: "ratheeshpp@gmail.com",
            score: 8.0,
          },
          { id: 2, name: "Jhon Doe", email: "jhonedoe@gmail.com", score: 7.5 },
          { id: 3, name: "Jhon Doe", email: "jhonedoe@gmail.com", score: 6.5 },
        ],
      },
      {
        id: 3,
        title: "JD/CV Match",
        persons: [
          {
            id: 1,
            name: "Ratheesh PP",
            email: "ratheeshpp@gmail.com",
            score: 85,
          },
          { id: 2, name: "Jhon Doe", email: "jhonedoe@gmail.com", score: 70 },
          { id: 3, name: "Jhon Doe", email: "jhonedoe@gmail.com", score: 75 },
        ],
      },
      {
        id: 4,
        title: "Report 3",
        persons: [
          {
            id: 1,
            name: "Ratheesh PP",
            email: "ratheeshpp@gmail.com",
            score: 9.0,
          },
          { id: 2, name: "Jhon Doe", email: "jhonedoe@gmail.com", score: 8.5 },
          { id: 3, name: "Jhon Doe", email: "jhonedoe@gmail.com", score: 7.5 },
        ],
      },
      {
        id: 1,
        title: "Blah Blah Blah",
        persons: [
          {
            id: 1,
            name: "Ratheesh PP",
            email: "ratheeshpp@gmail.com",
            score: 4.5,
          },
          { id: 2, name: "Jhon Doe", email: "jhonedoe@gmail.com", score: 3.5 },
          { id: 3, name: "Jhon Doe", email: "jhonedoe@gmail.com", score: 3.5 },
          { id: 4, name: "Jhon Doe", email: "jhonedoe@gmail.com", score: 3.5 },
          { id: 5, name: "Jhon Doe", email: "jhonedoe@gmail.com", score: 3.5 },
        ],
      },
    ],
  },
];

const Page = (props: Props) => {
  const [selected, setSelected] = React.useState(1);
  const { notify } = useNotification();

  useEffect(() => {
    // Example of using notify to display a notification
    notify("success", "This is a success message!");
  }, []);

  return (
    <>
      <div className="flex  items-start justify-evenly mt-12 flex-wrap">
        {interviewStats.map((item, index) => {
          return <StatsCard key={index} {...item} />;
        })}
      </div>
      {/* <div className="flex justify-between items-center my-4 mt-8 px-8">
        <div>
          <h1 className="text-3xl font-bold text-black">
            Recent Interviews Analysis
          </h1>
          <p className="text-gray-500 my-2 text-xl">
            On the basis of each analaysis{" "}
          </p>
        </div>
        <button className="px-5 py-2 rounded-lg text-white font-bold bg-[#21272A]">
          Download Report
        </button>
      </div> */}
      {/* <div className="my-5">
        <div className="flex flex-wrap gap-5 p-5">
          {dummyInterviewData.map((interview) => (
            <button
              className={`px-4 py-2   rounded-full font-bold ${
                selected == interview.id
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
            {/* <IconCalendarMonth size={70} stroke={1.5} color="currentColor" /> */}
            <p className="text-5xl text-gray-500 font-semibold">
              No Data Available For Existing Interviews <br />
            </p>
          </div>
          {/* <button className="w-full mt-4 px-3 py-2 bg-black font-semibold text-white rounded-full h-12 text-xl flex space-x-3 justify-center items-center">
            <IconPlus />
            Create
          </button> */}
        </div>
      </div>
    </>
  );
};

export default Page;
