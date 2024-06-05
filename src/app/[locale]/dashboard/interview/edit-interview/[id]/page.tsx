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
import { create } from "domain";

const Page = ({ params: { id } }: { params: { id: string } }) => {
  const [loader, setLoader] = useState(false);
  const router = useRouter();
  const { state, dispatch } = useData();
  const [newbasicDetails, setbasicDetails] = useState(state.basicDetails);
  const [newcustomQuestions, setcustomQuestions] = useState(
    state.customQuestions,
  );
  const [newcustomRemarks, setcustomRemarks] = useState(state.customRemarks);
  const [participantEmails, setParticipantEmails] = useState(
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

  useEffect(() => {
    dispatch({
      type: "UPDATE_BASIC_DETAILS",
      payload: newbasicDetails,
    });
  }, [newbasicDetails]);

  useEffect(() => {
    dispatch({
      type: "UPDATE_CUSTOM_QUESTIONS",
      payload: {
        questions: newcustomQuestions.customQuestionsList,
        generated_questions_count: newcustomQuestions.generated_questions_count,
      },
    });
  }, [newcustomQuestions]);

  useEffect(() => {
    dispatch({
      type: "UPDATE_CUSTOM_REMARKS",
      payload: newcustomRemarks,
    });
  }, [newcustomRemarks]);

  useEffect(() => {
    dispatch({
      type: "UPDATE_AI_QUESTIONS",
      payload: newaiQuestions,
    });
  }, [newaiQuestions]);

  console.log(newaiQuestions);

  const formattedStartDate = `${new Date(
    state.invitationDetails.startDate,
  ).getFullYear()}-${
    new Date(state.invitationDetails.startDate).getMonth() + 1 < 10 ? "0" : ""
  }${new Date(state.invitationDetails.startDate).getMonth() + 1}-${
    new Date(state.invitationDetails.startDate).getDate() < 10 ? "0" : ""
  }${new Date(state.invitationDetails.startDate).getDate()}`;

  const formattedEndDate = `${new Date(
    state.invitationDetails.endDate,
  ).getFullYear()}-${
    new Date(state.invitationDetails.endDate).getMonth() + 1 < 10 ? "0" : ""
  }${new Date(state.invitationDetails.endDate).getMonth() + 1}-${
    new Date(state.invitationDetails.endDate).getDate() < 10 ? "0" : ""
  }${new Date(state.invitationDetails.endDate).getDate()}`;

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

  const handleAiQuestions = (
    e: React.ChangeEvent<HTMLInputElement>,
    index: number,
  ) => {
    const updatedQuestions = [...newaiQuestions];
    updatedQuestions[index] = e.target.value;
    setaiQuestions(updatedQuestions);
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
    const updatedQuestions = newaiQuestions.filter((q) => q !== question);
    setaiQuestions(updatedQuestions);
  };

  const removeCustomQuestion = (question: string) => {
    const updatedQuestions = newcustomQuestions.customQuestionsList.filter(
      (q) => q.question !== question,
    );
    setcustomQuestions((prevState) => ({
      ...prevState,
      customQuestionsList: updatedQuestions,
    }));
  };

  const createInterview = async () => {
    if (
      state.basicDetails.industry === "" ||
      state.basicDetails.department === "" ||
      state.basicDetails.jobLevel === "" ||
      state.basicDetails.jobRole === "" ||
      state.basicDetails.designation === "" ||
      !state.basicDetails.parameters ||
      state.basicDetails.parameters.length === 0 ||
      state.customQuestions.generated_questions_count === 0 ||
      state.customRemarks.jobdescription === ""
    ) {
      toast.error("Required Fileds not found");
    } else {
      try {
        setLoader(true);
        const token = localStorage.getItem("jwtToken");
        const response = await axios.post(
          `${API_BASE_URL}/interview/preview`,
          {
            industry: state.basicDetails.industry,
            job_role: state.basicDetails.jobRole,
            job_description: state.customRemarks.jobdescription,
            designation: state.basicDetails.designation,
            job_level: state.basicDetails.jobLevel,
            avatar_id: state.avatar,
            generated_questions_count:
              state.customQuestions.generated_questions_count,
            participants: state.invitationDetails.participants,
            parameters: state.basicDetails.parameters,
            extra_questions: state.customQuestions.customQuestionsList,
            start_time: state.invitationDetails.startDate,
            end_time: state.invitationDetails.endDate,
            interviewer_name: state.customRemarks.nameOnScreen,
            opening_remarks: state.customRemarks.openingRemarks,
            closing_remarks: state.customRemarks.closingRemarks,
            generatedQuestions: newaiQuestions,
          },
          {
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
              "Access-Control-Allow-Origin": "*",
            },
          },
        );
        if (response.status === 200) {
          setLoader(false);
          router.push("/dashboard/interview");
        } else {
          setLoader(false);
          toast.error("Error creating interview", { position: "top-right" });
        }
      } catch (error) {
        setLoader(false);
        toast.error("Error creating interview", { position: "top-right" });
        console.error("Error creating interview:", error);
      }
    }
  };

  return (
    <div className="w-full">
      <div className="w-full py-5 flex justify-between items-center pr-5">
        <h1 className="text-3xl font-bold capitalize">
          {newbasicDetails.department} new project
        </h1>
        <div className="center gap-5">
          <button className="flex gap-2 min-w-fit border-[1px] border-black py-2 px-4 rounded-lg font-semibold">
            <IconTrash />
            Delete
          </button>
          <button
            onClick={createInterview}
            className={`px-4 py-2 rounded-lg text-white text-xl font-semibold ${
              loader ? "bg-gray-800" : "bg-black"
            }`}
            disabled={loader}
          >
            {loader ? (
              <div className="mx-3">
                <Spinner h="8" w="8" />
              </div>
            ) : (
              "Create Interview"
            )}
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
                value={newbasicDetails.industry}
                onChange={(e) => handlebasicDetails(e)}
                disabled
              />
            </div>
            <div className="flex-1">
              <InputField
                label="Department"
                id="department"
                type="text"
                value={newbasicDetails.designation}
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
                value={newbasicDetails.designation}
                onChange={(e) => handlebasicDetails(e)}
                disabled
              />
            </div>
            <div className="flex-1">
              <InputField
                label="Job Role"
                id="jobRole"
                type="text"
                value={newbasicDetails.jobRole}
                onChange={(e) => handlebasicDetails(e)}
                disabled
              />
            </div>
          </div>
          <div className="flex gap-5">
            {/* <div className="flex-1">
              <div>
                <h3 className="my-1 text-gray-700 text-xl font-medium">
                  Interview Mode
                </h3>
                <div className="text-xl">{interview.mode}</div>
              </div>
            </div> */}
            <div className="flex-1">
              <div className="flex items-start space-x-4 flex-col justify-center">
                <h3 className="my-1 text-gray-700 text-xl font-medium">
                  Rating Scale
                </h3>
                <span className="text-xl">{newbasicDetails.ratingScale}</span>
              </div>
            </div>
          </div>
          <div>
            <h3 className="my-3 text-gray-700 text-xl font-medium">
              Selected Parameters
            </h3>
            <div className="flex flex-wrap gap-2">
              {newbasicDetails.parameters.map((parameter: string) => (
                <button
                  key={parameter}
                  className="py-2 px-3 text-center border border-gray-500 rounded-full text-white bg-[#4E5359]"
                >
                  {parameter}
                </button>
              ))}
            </div>
          </div>
          {/* <div className="mt-5">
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
          </div> */}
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
                    value={new Date(state.invitationDetails.startDate)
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
                    value={new Date(
                      state.invitationDetails.endDate,
                    ).toLocaleTimeString()}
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
                id="nameOnScreen"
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
              id="jobdescription"
              value={newcustomRemarks.jobdescription}
              onChange={(e) => handlecustomRemarks(e)}
              className="border border-black/10 rounded-md px-2 py-3 h-52  text-black w-full focus:outline-none focus:gray-gray-500 focus:ring focus:ring-gray-200"
            />
          </div>
          <div className="flex flex-col items-start gap-3">
            <label className=" text-gray-700 text-xl font-medium'">
              Cultural Fit
            </label>
            <textarea
              id="culturalFit"
              value={newcustomRemarks.culturalFit}
              onChange={(e) => handlecustomRemarks(e)}
              className="border border-black/10 rounded-md px-2 py-3 h-52  text-black w-full focus:outline-none focus:gray-gray-500 focus:ring focus:ring-gray-200"
            />
          </div>
          <div className="flex flex-col items-start gap-3">
            <label className=" text-gray-700 text-xl font-medium'">
              Custom Opening remarks
            </label>
            <textarea
              id="openingRemarks"
              value={newcustomRemarks.openingRemarks}
              onChange={(e) => handlecustomRemarks(e)}
              className="border border-black/10 rounded-md px-2 py-3 h-52  text-black w-full focus:outline-none focus:gray-gray-500 focus:ring focus:ring-gray-200"
            />
          </div>
          <div className="flex flex-col items-start gap-3">
            <label className=" text-gray-700 text-xl font-medium'">
              Custom Closing Remarks
            </label>
            <textarea
              id="closingRemarks"
              value={newcustomRemarks.closingRemarks}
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
                              {index + 1}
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

            {newcustomQuestions.customQuestionsList.map(
              (question: { question: string }, index) =>
                (question.question !== null || "") && (
                  <div key={index} className="flex gap-5 w-full">
                    <div className="w-full">
                      <InputField
                        label=""
                        id={`question-${index}`}
                        type="text"
                        value={question.question}
                        placeholder="Type Your Question Here"
                      />
                    </div>
                    <button
                      className="text-gray-500 transition-colors duration-200 dark:hover:text-red-500 hover:text-red-500 focus:outline-none"
                      onClick={() => removeCustomQuestion(question.question)}
                    >
                      <IconTrash />
                    </button>
                  </div>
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

            {newaiQuestions.map(
              (question, index) =>
                (question.question !== null || "") && (
                  <div key={index} className="flex gap-5 w-full">
                    <div className="w-full">
                      <InputField
                        label=""
                        id={`question-${index}`}
                        type="text"
                        value={question.question}
                        placeholder="Type Your Question Here"
                      />
                    </div>
                    <button
                      className="text-gray-500 transition-colors duration-200 dark:hover:text-red-500 hover:text-red-500 focus:outline-none"
                      onClick={() => removeAiQuestion(question)}
                    >
                      <IconTrash />
                    </button>
                  </div>
                ),
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page;
