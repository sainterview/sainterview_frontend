"use client";

import ToggleButton from "@/components/custom/checkbox";
import Dropdown from "@/components/custom/dropdown";
import InputField from "@/components/custom/inputfield";
import RadioButton from "@/components/custom/radioButton";
import Switch from "@/components/custom/switch";
import { DataProvider, useData } from "@/context/CreateInterviewContext";
import { API_BASE_URL } from "@/utils/config";
import {
  IconArrowNarrowLeft,
  IconArrowNarrowRight,
  IconEdit,
  IconTrash,
} from "@tabler/icons-react";
import axios from "axios";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import toast from "react-hot-toast";

type Props = {};

const Page = (props: Props) => {
  const [loader, setLoader] = useState(false);
  const router = useRouter();
  const { state, dispatch } = useData();
  // const createInterview = async () => {
  //   try {
  //     setLoader(true);
  //     const token = localStorage.getItem("jwtToken");
  //     const response = await axios.post(
  //       `${API_BASE_URL}/interview`,
  //       {
  //         industry: state.basicDetails.industry,
  //         job_role: state.basicDetails.jobRole,
  //         job_description: state.customRemarks.jobdescription,
  //         designation: state.basicDetails.designation,
  //         job_level: state.basicDetails.jobLevel,
  //         avatar_id: state.avatar,
  //         generated_questions_count: parseInt(
  //           state.customQuestions.generated_questions_count
  //         ),
  //         participants: state.invitationDetails.participants,
  //         parameters: state.basicDetails.parameters,
  //         extra_questions: state.customQuestions.customQuestionsList,
  //         start_time: state.invitationDetails.startDate,
  //         end_time: state.invitationDetails.endDate,
  //         interviwer_name: state.customRemarks.nameOnScreen,
  //         opening_remarks: state.customRemarks.openingRemarks,
  //         closing_remarks: state.customRemarks.closingRemarks,
  //         // company_logo: state.customRemarks.CompanyLogo,
  //       },
  //       {
  //         headers: {
  //           Authorization: `Bearer ${token}`,
  //           "Content-Type": "application/json",
  //           "Access-Control-Allow-Origin": "*",
  //         },
  //       }
  //     );

  //     if (response.status === 200) {
  //       setLoader(false);
  //       router.push("/dashboard/interview");
  //     } else {
  //       setLoader(false);
  //       console.log(response);
  //       toast.error("Error creating interview", { position: "top-right" });
  //     }
  //   } catch (error) {
  //     setLoader(false);
  //     toast.error("Error creating interview", { position: "top-right" });
  //     console.error("Error creating interview:", error);
  //   }
  // };

  return (
    <div className="w-full">
      <div className="w-full py-5 flex justify-between items-center pr-5">
        <h1 className="text-3xl font-bold capitalize">
          {state.basicDetails.department} new project
        </h1>
        <button className="flex gap-2 min-w-fit border-[1px] border-black py-2 px-4 rounded-lg font-semibold">
          <IconTrash />
          Delete
        </button>
      </div>
      <div className="grid grid-cols-2">
        <div className="col-span-1 pr-10">
          <div className="flex gap-5">
            <div className="flex-1">
              <InputField
                label="Industry"
                id="industry"
                type="text"
                value={state.basicDetails.industry}
              />
            </div>
            <div className="flex-1">
              <InputField
                label="Department"
                id="department"
                type="text"
                value={state.basicDetails.department}
              />
            </div>
          </div>
          <div className="flex gap-5">
            <div className="flex-1">
              <InputField
                label="Designation"
                id="designation"
                type="text"
                value={state.basicDetails.designation}
              />
            </div>
            <div className="flex-1">
              <InputField
                label="Job Role"
                id="job_role"
                type="text"
                value={state.basicDetails.jobRole}
              />
            </div>
          </div>
          <div className="flex gap-5">
            <div className="flex-1">
              <div>
                <h3 className="my-1 text-gray-700 text-xl font-medium">
                  Interview Mode
                </h3>
                <div className="text-xl">{state.basicDetails.mode}</div>
              </div>
            </div>
            <div className="flex-1">
              <div className="flex items-start space-x-4 flex-col justify-center">
                <h3 className="my-1 text-gray-700 text-xl font-medium">
                  Rating Scale
                </h3>
                <span className="text-xl">
                  {state.basicDetails.ratingScale}
                </span>
              </div>
            </div>
          </div>
          <div>
            <h3 className="my-3 text-gray-700 text-xl font-medium">
              Selected Parameters
            </h3>
            <div className="flex flex-wrap gap-2">
              {state.basicDetails.parameters.map((parameter) => (
                <button
                  key={parameter}
                  className="py-2 px-3 text-center border border-gray-500 rounded-full text-white bg-[#4E5359]"
                >
                  {parameter}
                </button>
              ))}
            </div>
          </div>
          <div>
            <h3 className="my-1 text-gray-700 text-xl font-medium">
              Selected Avatar
            </h3>
            <div className="border-black/40 border-black bg-gray-400 border-2 rounded-2xl  flex items-center md:w-[260px] 2xl:w-[270px] hover:bg-gray-400 flex-col">
              {/* <Image
              src={state.avatar}
              layout="responsive"
              alt=""
              className="h-full"
              width={300}
              height={200}
            /> */}
            </div>
          </div>
          <div>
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
                    value={state.invitationDetails.startDate.toDateString()}
                  />
                </div>
                <div className="flex-1">
                  <InputField
                    label="Start Time"
                    id="start_time"
                    type="time"
                    value={state.invitationDetails.startDate.toLocaleTimeString()}
                  />
                </div>
              </div>
              <div className="flex gap-5">
                <div className="flex-1">
                  <InputField
                    label="End Date"
                    id="end_date"
                    type="date"
                    value={state.invitationDetails.endDate.toDateString()}
                  />
                </div>
                <div className="flex-1">
                  <InputField
                    label="End Time"
                    id="end_time"
                    type="time"
                    value={state.invitationDetails.endDate.toLocaleTimeString()}
                  />
                </div>
              </div>
            </div>
          </div>
          <div>
            <h3 className="my-1 text-gray-700 text-xl font-medium">
              Interviewer Name
            </h3>
            <div>
              <InputField
                label=""
                id="end_time"
                type="time"
                value={state.customRemarks.nameOnScreen}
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
              value={state.customRemarks.jobdescription}
              className="border border-black/10 rounded-md px-2 py-3 h-52  text-black w-full focus:outline-none focus:gray-gray-500 focus:ring focus:ring-gray-200"
            />
          </div>
          <div className="flex flex-col items-start gap-3">
            <label className=" text-gray-700 text-xl font-medium'">
              Custom Opening remarks
            </label>
            <textarea
              id="description"
              value={state.customRemarks.openingRemarks}
              className="border border-black/10 rounded-md px-2 py-3 h-52  text-black w-full focus:outline-none focus:gray-gray-500 focus:ring focus:ring-gray-200"
            />
          </div>
          <div className="flex flex-col items-start gap-3">
            <label className=" text-gray-700 text-xl font-medium'">
              Custom Closing Remarks
            </label>
            <textarea
              id="description"
              value={state.customRemarks.closingRemarks}
              className="border border-black/10 rounded-md px-2 py-3 h-52  text-black w-full focus:outline-none focus:gray-gray-500 focus:ring focus:ring-gray-200"
            />
          </div>
        </div>
        <div className="col-span-2">
          <div className="flex flex-col my-5 col-span-2 shadow-custom-md mx-4 rounded-2xl p-4 mb-14">
            <div className="flex items-center gap-x-3 text-start my-2">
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
                        {state.invitationDetails.participants.map(
                          (participant, index) => (
                            <>
                              <td className="px-4 py-4 text-xl text-gray-500 text-center whitespace-nowrap">
                                {index}
                              </td>
                              <td className="px-4 py-4 text-xl text-gray-500 tex whitespace-nowrap">
                                {participant}
                              </td>
                              <td className="px-4 py-4 text-sm whitespace-nowrap">
                                <div className="flex items-center gap-x-6">
                                  <button className="text-gray-500 transition-colors duration-200 dark:hover:text-red-500 hover:text-red-500 focus:outline-none">
                                    <IconTrash />
                                  </button>

                                  <button className="text-gray-500 transition-colors duration-200 dark:hover:text-yellow-500 hover:text-yellow-500 focus:outline-none">
                                    <IconEdit />
                                  </button>
                                </div>
                              </td>
                            </>
                          ),
                        )}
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
              (question, index) => (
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
            <div className="w-full flex justify-end items-center px-6 my-3  md:flex-row flex-col-reverse space-y-6 md:space-y-0">
              <div className="flex items-center space-x-6">
                <button className="p-1 border border-black rounded-full">
                  <IconArrowNarrowLeft size={28} />
                </button>
                <button className="p-1 border border-black rounded-full">
                  <IconArrowNarrowRight size={28} />
                </button>
              </div>
            </div>
          </div>

          {/* AI Genreated Questions */}
          <div className="col-span-2 shadow-custom-md mx-4 rounded-2xl p-4 mb-32">
            <div className="col-span-2 text-start mt-5">
              <h3 className="my-1 text-gray-700 text-xl font-medium">
                AI Generated Questions
              </h3>
            </div>

            <InputField
              label="Question"
              id="question"
              type="text"
              placeholder="Type Your Question Here"
            />
            <div className="w-full flex justify-end items-center px-6 my-3  md:flex-row flex-col-reverse space-y-6 md:space-y-0">
              <div className="flex items-center space-x-6">
                <button className="p-1 border border-black rounded-full">
                  <IconArrowNarrowLeft size={28} />
                </button>
                <button className="p-1 border border-black rounded-full">
                  <IconArrowNarrowRight size={28} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page;
