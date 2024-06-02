"use client";

import ToggleButton from "@/components/custom/checkbox";
import Dropdown from "@/components/custom/dropdown";
import InputField from "@/components/custom/inputfield";
import RadioButton from "@/components/custom/radioButton";
import Spinner from "@/components/custom/spinner";
import Switch from "@/components/custom/switch";
import { useData } from "@/context/CreateInterviewContext";
import { API_BASE_URL } from "@/utils/config";
import {
  IconArrowNarrowLeft,
  IconArrowNarrowRight,
  IconEdit,
  IconTrash,
} from "@tabler/icons-react";
import axios from "axios";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import useSWR from "swr";
import Image from "next/image";
import { BsQuestion } from "react-icons/bs";

const Page = ({ params: { id } }: { params: { id: string } }) => {
  const [loader, setLoader] = useState(false);
  const router = useRouter();
  const { state, dispatch } = useData();
  const [newbasicDetails, setbasicDetails] = useState(state.basicDetails);
  const [newcustomQuestions, setcustomQuestions] = useState(
    state.customQuestions,
  );
  const [newcustomRemarks, setcustomRemarks] = useState(state.customRemarks);
  const [participantEmails, setParticipantEmails] = useState<string[]>(
    state.invitationDetails.participants,
  );
  const [newaiQuestions, setaiQuestions] = useState<string[]>(
    state.aiQuestions,
  );
  const [date, setDate] = useState<{ startDate: string; endDate: string }>({
    startDate: "",
    endDate: "",
  });
  const [time, setTime] = useState<{ startTime: string; endTime: string }>({
    startTime: "",
    endTime: "",
  });

  const fetcher = (url: string) => {
    const token = localStorage.getItem("jwtToken");
    const headers = token
      ? {
          Authorization: `Bearer ${token}`,
          "Access-Control-Allow-Origin": "*",
        }
      : {
          Authorization: `Bearer `,
        };

    return axios.get(url, { headers }).then((res) => res.data);
  };

  const { data, error, isLoading } = useSWR(
    `${API_BASE_URL}/interview/${id}`,
    fetcher,
  );

  const interview = data?.data ? data.data : null;

  if (isLoading) {
    return <Spinner h="full" w="full" />;
  }

  if (error) {
    return <div>error Fetching Data</div>;
  }

  useEffect(() => {
    setaiQuestions(interview.questions.question);
  }, []);

  useEffect(() => {
    const startDateTime = new Date(date.startDate + "T" + time.startTime);
    const endDateTime = new Date(date.endDate + "T" + time.endTime);
    dispatch({
      type: "UPDATE_PARTICIPANTS",
      payload: {
        participants: participantEmails,
        startDate: startDateTime,
        endDate: endDateTime,
      },
    });
  }, [
    participantEmails,
    date.startDate,
    date.endDate,
    time.startTime,
    time.endTime,
  ]);

  const formattedStartDate = `${new Date(interview.start_time).getFullYear()}-${
    new Date(interview.start_time).getMonth() + 1 < 10 ? "0" : ""
  }${new Date(interview.start_time).getMonth() + 1}-${
    new Date(interview.start_time).getDate() < 10 ? "0" : ""
  }${new Date(interview.start_time).getDate()}`;

  const formattedEndDate = `${new Date(interview.end_time).getFullYear()}-${
    new Date(interview.end_time).getMonth() + 1 < 10 ? "0" : ""
  }${new Date(interview.end_time).getMonth() + 1}-${
    new Date(interview.end_time).getDate() < 10 ? "0" : ""
  }${new Date(interview.end_time).getDate()}`;

  const handlebasicDetails = (e: React.ChangeEvent<HTMLInputElement>) => {
    setbasicDetails({
      ...newbasicDetails,
      [e.target.name]: e.target.value,
    });
  };

  const handlecustomQuestions = (e: React.ChangeEvent<HTMLInputElement>) => {
    setcustomQuestions({
      ...newcustomQuestions,
      [e.target.name]: e.target.value,
    });
  };

  const handlecustomRemarks = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setcustomRemarks({
      ...newcustomRemarks,
      [e.target.name]: e.target.value,
    });
  };

  const handleAddParticipants = (email: string) => {
    setParticipantEmails((prevEmails) => [...prevEmails, email]);
  };

  const handleAiQuestions = (e: React.ChangeEvent<HTMLInputElement>) => {
    setaiQuestions((prevQuestions) => [...prevQuestions, e.target.value]);
  };

  const handleInterviewCreate = () => {
    console.log("create interview");
  };

  const removeParticipant = (participant: string) => {
    setParticipantEmails((prevEmails) =>
      prevEmails.filter((email) => email !== participant),
    );
  };

  const removeAiQuestion = (question: string) => {
    if (state.aiQuestions) {
      const index = state.aiQuestions.indexOf(question);
      if (index > -1) {
        state.aiQuestions.splice(index, 1);
      }
    } else {
      console.log("No questions present");
      toast.error("No questions present");
    }
  };

  return (
    <div className="w-full">
      <div className="w-full py-5 flex justify-between items-center pr-5">
        <h1 className="text-3xl font-bold capitalize">
          {interview.department} new project
        </h1>
        <div className="center gap-5">
          <button className="flex gap-2 min-w-fit border-[1px] border-black py-2 px-4 rounded-lg font-semibold">
            <IconTrash />
            Delete
          </button>
          <button
            className="flex gap-2 min-w-fit border-[1px] border-black text-white bg-black py-2 px-4 rounded-lg font-semibold"
            onClick={handleInterviewCreate}
          >
            Create Interview
          </button>
        </div>
      </div>
      <div className="grid grid-cols-2">
        <div className="col-span-1 pr-10">
          <div className="flex gap-5">
            <div className="flex-1">
              <InputField
                label="Industry"
                id="industry"
                type="text"
                value={interview.industry}
                onChange={(e) => handlebasicDetails(e)}
                disabled
              />
            </div>
            <div className="flex-1">
              <InputField
                label="Department"
                id="department"
                type="text"
                value={interview.designation}
                onChange={(e) => handlebasicDetails(e)}
                disabled
              />
            </div>
          </div>
          <div className="flex gap-7">
            <div className="flex-1">
              <InputField
                label="Designation"
                id="designation"
                type="text"
                value={interview.designation}
                onChange={(e) => handlebasicDetails(e)}
                disabled
              />
            </div>
            <div className="flex-1">
              <InputField
                label="Job Role"
                id="job_role"
                type="text"
                value={interview.job_role}
                onChange={(e) => handlebasicDetails(e)}
                disabled
              />
            </div>
          </div>
          <div className="flex gap-5">
            <div className="flex-1">
              <div>
                <h3 className="my-1 text-gray-700 text-xl font-medium">
                  Interview Mode
                </h3>
                {/* <div className="text-xl">{interview.mode}</div> */}
              </div>
            </div>
            <div className="flex-1">
              <div className="flex items-start space-x-4 flex-col justify-center">
                <h3 className="my-1 text-gray-700 text-xl font-medium">
                  Rating Scale
                </h3>
                <span className="text-xl">{interview.rating_scale}</span>
              </div>
            </div>
          </div>
          <div>
            <h3 className="my-3 text-gray-700 text-xl font-medium">
              Selected Parameters
            </h3>
            <div className="flex flex-wrap gap-2">
              {interview.parameters.map((parameter: string) => (
                <button
                  key={parameter}
                  className="py-2 px-3 text-center border border-gray-500 rounded-full text-white bg-[#4E5359]"
                >
                  {parameter}
                </button>
              ))}
            </div>
          </div>
          <div className="mt-5">
            <h3 className="my-1 text-gray-700 text-xl font-medium">
              Selected Avatar
            </h3>
            <div className="border-black/40 border-black bg-gray-400 border-2 rounded-2xl  flex items-center md:w-[260px] 2xl:w-[270px] hover:bg-gray-400 flex-col">
              <Image
                src={interview.avatar.thumbnail_path}
                layout="responsive"
                alt=""
                className="h-full"
                width={300}
                height={200}
              />
            </div>
          </div>
          <div className="mt-5">
            <h3 className="my-1 text-gray-700 text-xl font-medium">
              Interview Date & Time
            </h3>
            <div>
              <div className="flex gap-5">
                <div className="flex-1">
                  <InputField
                    label="Start Date"
                    id="start_date"
                    type="date"
                    value={formattedStartDate}
                    onChange={(e) =>
                      setDate((prevDate) => ({
                        ...prevDate,
                        startDate: e.target.value,
                      }))
                    }
                  />
                </div>
                <div className="flex-1">
                  <InputField
                    label="Start Time"
                    id="start_time"
                    type="time"
                    value={new Date(interview.start_time)
                      .toLocaleTimeString()
                      .replace(
                        /^\d+:(\d+):\d+\s(\w+)$/,
                        (match, minutes, ampm) =>
                          `${("0" + (parseInt(match) % 12 || 12)).slice(
                            -2,
                          )}:${minutes} ${ampm}`,
                      )}
                    onChange={(e) =>
                      setTime((prevTime) => ({
                        ...prevTime,
                        startTime: e.target.value,
                      }))
                    }
                  />
                </div>
              </div>
              <div className="flex gap-5">
                <div className="flex-1">
                  <InputField
                    label="End Date"
                    id="end_date"
                    type="date"
                    value={formattedEndDate}
                    onChange={(e) =>
                      setDate((prevDate) => ({
                        ...prevDate,
                        endDate: e.target.value,
                      }))
                    }
                  />
                </div>
                <div className="flex-1">
                  <InputField
                    label="End Time"
                    id="end_time"
                    type="time"
                    value={new Date(interview.end_time).toLocaleTimeString()}
                    onChange={(e) =>
                      setTime((prevTime) => ({
                        ...prevTime,
                        endTime: e.target.value,
                      }))
                    }
                  />
                </div>
              </div>
            </div>
          </div>
          <div>
            <div>
              <InputField
                label="Interviewer Name"
                id="interviewer_name"
                type="text"
                value={state.customRemarks.nameOnScreen}
                onChange={(e) => handlecustomRemarks(e)}
              />
            </div>
          </div>
        </div>
        <div className="col-span-1 pl-10 pr-5 flex flex-col gap-5">
          <div className="flex flex-col items-start gap-3">
            <label className=" text-gray-700 text-xl font-medium'">
              Job Description
            </label>
            <textarea
              id="description"
              value={interview.job_description}
              onChange={(e) => handlecustomRemarks(e)}
              className="border border-black/10 rounded-md px-2 py-3 h-52  text-black w-full focus:outline-none focus:gray-gray-500 focus:ring focus:ring-gray-200"
            />
          </div>
          <div className="flex flex-col items-start gap-3">
            <label className=" text-gray-700 text-xl font-medium'">
              Cultural Fit
            </label>
            <textarea
              id="cultural_fit"
              value={interview.cultural_fit}
              onChange={(e) => handlecustomRemarks(e)}
              className="border border-black/10 rounded-md px-2 py-3 h-52  text-black w-full focus:outline-none focus:gray-gray-500 focus:ring focus:ring-gray-200"
            />
          </div>
          <div className="flex flex-col items-start gap-3">
            <label className=" text-gray-700 text-xl font-medium'">
              Custom Opening remarks
            </label>
            <textarea
              id="opening_remarks"
              value={interview.opening_remarks}
              onChange={(e) => handlecustomRemarks(e)}
              className="border border-black/10 rounded-md px-2 py-3 h-52  text-black w-full focus:outline-none focus:gray-gray-500 focus:ring focus:ring-gray-200"
            />
          </div>
          <div className="flex flex-col items-start gap-3">
            <label className=" text-gray-700 text-xl font-medium'">
              Custom Closing Remarks
            </label>
            <textarea
              id="closing_remarks"
              value={interview.closing_remarks}
              onChange={(e) => handlecustomRemarks(e)}
              className="border border-black/10 rounded-md px-2 py-3 h-52  text-black w-full focus:outline-none focus:gray-gray-500 focus:ring focus:ring-gray-200"
            />
          </div>
        </div>
        <div className="col-span-2">
          <div className="flex flex-col my-5 col-span-2 shadow-custom-md mx-4 rounded-2xl p-4 mb-14">
            <div className="flex items-center  justify-between gap-x-3 text-start my-2">
              <h3 className="my-1 text-gray-700 text-xl font-medium">
                Participants Details
              </h3>
              <button className="px-3 py-2 font-medium text-white rounded-full bg-black w-full md:w-auto">
                Add Participant
              </button>
            </div>
            <div className="-mx-4 -my-2 overflow-x-auto sm:-mx-6 lg:-mx-8">
              <div className="inline-block min-w-full py-2 align-middle md:px-6 lg:px-8">
                <div className="overflow-hidden border border-gray-200 md:rounded-lg">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr className="h-14">
                        <th
                          scope="col"
                          className="px-4 text-left rtl:text-right my-2 text-nowrap min-w-fit text-gray-700 text-xl font-medium"
                        >
                          Sl No
                        </th>
                        <th
                          scope="col"
                          className="px-4 text-left rtl:text-right my-2 w-full text-gray-700 text-xl font-medium"
                        >
                          Email address
                        </th>
                        <th scope="col" className="relative py-3.5 px-4">
                          <span className=" my-2 text-gray-700 text-xl font-medium sr-only">
                            Edit
                          </span>
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      <tr>
                        {participantEmails?.map((participant, index) => (
                          <>
                            <td className="px-4 py-4 text-xl text-gray-500 text-center whitespace-nowrap">
                              {index}
                            </td>
                            <td className="px-4 py-4 text-xl text-gray-500 tex whitespace-nowrap">
                              {participant}
                            </td>
                            <td className="px-4 py-4 text-sm whitespace-nowrap">
                              <div className="flex items-center gap-x-6">
                                <button
                                  className="text-gray-500 transition-colors duration-200 dark:hover:text-red-500 hover:text-red-500 focus:outline-none"
                                  onClick={() => removeParticipant(participant)}
                                >
                                  <IconTrash />
                                </button>
                              </div>
                            </td>
                          </>
                        ))}
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>

          {/* User generated Questions */}
          <div className="col-span-2 shadow-custom-md mx-4 rounded-2xl p-4 mb-14">
            <div className="col-span-2 text-start mt-5">
              <h3 className="my-1 text-gray-700 text-xl font-medium">
                Customized Questions
              </h3>
            </div>

            {state.customQuestions.customQuestionsList.map(
              (question: { question: string }, index) => (
                <InputField
                  label="Question"
                  id="question"
                  type="text"
                  value={question.question}
                  placeholder="Type Your Question Here"
                  key={index}
                />
              ),
            )}
          </div>

          {/* AI Genreated Questions */}
          <div className="col-span-2 shadow-custom-md mx-4 rounded-2xl p-4 mb-32">
            <div className="col-span-2 text-start mt-5">
              <h3 className="my-1 text-gray-700 text-xl font-medium">
                AI Generated Questions
              </h3>
            </div>

            {(!interview.opening_remarks || !interview.closing_remarks) &&
              interview.questions.question.map(
                (question: string, index: number) => (
                  <>
                    <InputField
                      label="Question"
                      id="question"
                      type="text"
                      value={question}
                      placeholder="Type Your Question Here"
                      key={index}
                      onChange={(e) => handleAiQuestions(e)}
                    />
                    <button onClick={() => removeAiQuestion(question)}>
                      delete
                    </button>
                  </>
                ),
              )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page;
