"use client";

import InputField from "@/components/custom/inputfield";
import Preview from "@/components/custom/pdfTemplate/preview";
import Spinner from "@/components/custom/spinner";
import { PreviewDataType } from "@/types/interview";
import { API_BASE_URL } from "@/utils/config";
import { formatDate, formatDateToHHMM } from "@/utils/dateTime";
import { transformString } from "@/utils/textFormate";
import { IconTrash } from "@tabler/icons-react";
import axios from "axios";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React, { ReactNode, useEffect, useState } from "react";
import toast from "react-hot-toast";

interface QuestionList {
  question: string;
  answer: string;
}

const Page = ({ params: { id } }: { params: { id: string } }) => {
  const storedData = sessionStorage.getItem("previewData") as any;
  const parsedData = JSON.parse(storedData);

  const [interviewData, setInterviewData] = useState<PreviewDataType>({
    industry: parsedData.industry,
    department: parsedData.department,
    job_role: parsedData.job_role,
    designation: parsedData.designation,
    mode: parsedData.mode,
    rating_scale: parsedData.rating_scale,
    job_level: parsedData.job_level,
    parameters: parsedData.parameters,

    job_description: parsedData.job_description,
    cultural_fit: parsedData.cultural_fit,
    opening_remarks: parsedData.opening_remarks,
    closing_remarks: parsedData.closing_remarks,
    interviewer_name: parsedData.interviewer_name,

    avatar_url: parsedData.avatar_url,
    avatar_id: parsedData.avatar_id,

    generated_questions_count: parsedData.generated_questions_count,

    participants: parsedData.participants,
    start_date: parsedData.start_date,
    end_date: parsedData.end_date,
  });

  const [generatedQuestions, setGeneratedQuestions] = useState<QuestionList[]>(
    parsedData.generated_questions || [],
  );

  function filterQuestions(input: QuestionList[]): QuestionList[] {
    let filtered = input.filter(
      (item) => item.question && item.question.trim() !== "",
    );
    let uniqueQuestions: QuestionList[] = [];
    let seenQuestions = new Set<string>();

    filtered.forEach((item) => {
      if (!seenQuestions.has(item.question)) {
        seenQuestions.add(item.question);
        uniqueQuestions.push(item);
      }
    });

    return uniqueQuestions;
  }

  const [extraQuestions, setExtraQuestions] = useState<
    { question: string; answer: string }[]
  >(filterQuestions(parsedData.extra_questions));

  useEffect(() => {
    console.log(generatedQuestions, extraQuestions, interviewData);
  }, [generatedQuestions, extraQuestions, interviewData]);

  const [loader, setLoader] = useState(false);
  const router = useRouter();

  const [date, setDate] = useState<{ startDate: string; endDate: string }>({
    startDate: interviewData.start_date.toString(),
    endDate: "",
  });
  const [time, setTime] = useState<{ startTime: string; endTime: string }>({
    startTime: "",
    endTime: "",
  });

  const removeQuestion = (question: string, type: string) => {
    if (type === "generated") {
      setGeneratedQuestions((prevData) => {
        const updatedQuestions = prevData.filter(
          (q) => q.question !== question,
        );
        return updatedQuestions;
      });
    } else {
      setExtraQuestions((prevData) => {
        const updatedQuestions = prevData.filter(
          (q) => q.question !== question,
        );
        return updatedQuestions;
      });
    }
  };

  // const addQuestion = (type: string) => {
  //   const emptyQuestion: QuestionList = { question: "", answer: "" };

  //   if (type === "generated") {
  //     setGeneratedQuestions((prevData) => [...prevData, emptyQuestion]);
  //   } else {
  //     setExtraQuestions((prevData) => [...prevData, emptyQuestion]);
  //   }
  // };

  const modifyQuestionField = (
    index: number,
    newValue: string,
    field: "question" | "answer",
    type: string,
  ) => {
    if (type === "generated") {
      setGeneratedQuestions((prevData) => {
        const updatedQuestions = prevData.map((question, idx) => {
          if (idx === index) {
            return {
              ...question,
              [field]: newValue,
            };
          }
          return question;
        });
        return updatedQuestions;
      });
    } else {
      setExtraQuestions((prevData) => {
        const updatedQuestions = prevData.map((question, idx) => {
          if (idx === index) {
            return {
              ...question,
              [field]: newValue,
            };
          }
          return question;
        });
        return updatedQuestions;
      });
    }
  };

  const handleInputChange = (
    e:
      | React.ChangeEvent<HTMLInputElement>
      | React.ChangeEvent<HTMLTextAreaElement>,
  ) => {
    console.log(e.target.value, e.target.name);
    setInterviewData((prevData) => ({
      ...prevData,
      [e.target.name]: e.target.value,
    }));
  };

  const handleChangeParticipant = (index: number, newName: string) => {
    setInterviewData((prevData) => {
      const updatedParticipants = [...prevData.participants];
      updatedParticipants[index] = newName;
      return {
        ...prevData,
        participants: updatedParticipants,
      };
    });
  };

  const removeParticipant = (participant: string) => {
    setInterviewData((prevInterviewData) => ({
      ...prevInterviewData,
      participants: prevInterviewData.participants.filter(
        (email) => email !== participant,
      ),
    }));
  };

  const createInterview = async () => {
    if (
      interviewData.industry === "" ||
      interviewData.department === "" ||
      interviewData.job_level === "" ||
      interviewData.job_role === "" ||
      interviewData.designation === "" ||
      !interviewData.parameters ||
      interviewData.parameters.length === 0 ||
      interviewData.generated_questions_count === 0 ||
      interviewData.job_description === "" ||
      interviewData.closing_remarks === "" ||
      interviewData.opening_remarks === ""
    ) {
      toast.error("Required Fileds not found");
    } else {
      try {
        setLoader(true);
        const token = localStorage.getItem("jwtToken");
        console.log("start_data", interviewData.start_date);
        const response = await axios.post(
          `${API_BASE_URL}/interview/create`,
          {
            id: id,
            industry: interviewData.industry,
            job_role: interviewData.job_role,
            job_description: interviewData.job_description,
            designation: interviewData.designation,
            job_level: interviewData.job_level,
            culture_fit: interviewData.cultural_fit,
            avatar_id: interviewData.avatar_id,
            generated_questions_count: String(
              interviewData.generated_questions_count,
            ),
            participants: interviewData.participants,
            parameters: interviewData.parameters,
            extra_questions: extraQuestions,
            generated_questions: generatedQuestions,
            start_time: String(interviewData.start_date),
            end_time: String(interviewData.end_date),
            interviewer_name: interviewData.interviewer_name,
            opening_remarks: interviewData.opening_remarks,
            closing_remarks: interviewData.closing_remarks,
          },
          {
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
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

  const deleteInterview = () => {
    sessionStorage.clear();
    router.push("/dashboard/interview");
  };

  return (
    <div className="w-full">
      <div className="w-full py-5 flex justify-between items-center pr-5">
        <h1 className="text-3xl font-bold capitalize">
          Interview Preview : {transformString(interviewData.department)}
        </h1>
        <div className="center gap-5">
          <button
            className="flex gap-2 min-w-fit border-[1px] border-black py-2 px-4 rounded-lg font-semibold"
            onClick={deleteInterview}
          >
            <IconTrash />
            Delete
          </button>
          <button
            className="flex gap-2 min-w-fit border-[1px] border-black py-2 px-4 rounded-lg font-semibold"
            onClick={() =>
              Preview({
                previewData: interviewData,
                customQuestions: extraQuestions,
                aiQuestions: generatedQuestions,
              })
            }
          >
            Save draft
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
                value={interviewData.industry}
                onChange={(e) => handleInputChange(e)}
                disabled
              />
            </div>
            <div className="flex-1">
              <InputField
                label="Department"
                id="department"
                type="text"
                value={interviewData.department}
                onChange={(e) => handleInputChange(e)}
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
                value={interviewData.designation}
                onChange={(e) => handleInputChange(e)}
                disabled
              />
            </div>
            <div className="flex-1">
              <InputField
                label="Job Role"
                id="jobRole"
                type="text"
                value={interviewData.job_role}
                onChange={(e) => handleInputChange(e)}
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
                <div className="text-xl capitalize">{interviewData.mode}</div>
              </div>
            </div>
            <div className="flex-1">
              <div className="flex items-start space-x-4 flex-col justify-center">
                <h3 className="my-1 text-gray-700 text-xl font-medium">
                  Rating Scale
                </h3>
                <span className="text-xl">{interviewData.rating_scale}</span>
              </div>
            </div>
          </div>
          <div>
            <h3 className="my-3 text-gray-700 text-xl font-medium">
              Selected Parameters
            </h3>
            <div className="flex flex-wrap gap-2">
              {interviewData.parameters.map((parameter: string) => (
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
                src={interviewData.avatar_url}
                layout="responsive"
                alt=""
                className="h-full"
                width={300}
                height={200}
                onError={(e) => {
                  console.error(
                    "Avatar image failed to load:",
                    interviewData.avatar_url,
                  );
                  // Set a placeholder or hide the image
                  e.currentTarget.style.display = "none";
                }}
                onLoad={() => {
                  console.log(
                    "Avatar image loaded successfully:",
                    interviewData.avatar_url,
                  );
                }}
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
                    value={formatDate(interviewData.start_date)}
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
                    id="start_date"
                    type="time"
                    value={formatDateToHHMM(interviewData.start_date)}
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
                    value={formatDate(interviewData.end_date)}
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
                    id="end_date"
                    type="time"
                    value={formatDateToHHMM(interviewData.end_date)}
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
                value={interviewData.interviewer_name}
                onChange={(e) => handleInputChange(e)}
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
              id="job_description"
              name="job_description"
              value={interviewData.job_description}
              onChange={(e) => handleInputChange(e)}
              className="border border-black/10 rounded-md px-2 py-3 h-52  text-black w-full focus:outline-none focus:gray-gray-500 focus:ring focus:ring-gray-200"
            />
          </div>
          <div className="flex flex-col items-start gap-3">
            <label className=" text-gray-700 text-xl font-medium'">
              Cultural Fit
            </label>
            <textarea
              id="cultural_fit"
              name="cultural_fit"
              value={interviewData.cultural_fit}
              onChange={(e) => handleInputChange(e)}
              className="border border-black/10 rounded-md px-2 py-3 h-52  text-black w-full focus:outline-none focus:gray-gray-500 focus:ring focus:ring-gray-200"
            />
          </div>
          <div className="flex flex-col items-start gap-3">
            <label className=" text-gray-700 text-xl font-medium'">
              Custom Opening remarks
            </label>
            <textarea
              id="opening_remarks"
              name="opening_remarks"
              value={interviewData.opening_remarks}
              onChange={(e) => handleInputChange(e)}
              className="border border-black/10 rounded-md px-2 py-3 h-52  text-black w-full focus:outline-none focus:gray-gray-500 focus:ring focus:ring-gray-200"
            />
          </div>
          <div className="flex flex-col items-start gap-3">
            <label className=" text-gray-700 text-xl font-medium'">
              Custom Closing Remarks
            </label>
            <textarea
              id="closing_remarks"
              name="closing_remarks"
              value={interviewData.closing_remarks}
              onChange={(e) => handleInputChange(e)}
              className="border border-black/10 rounded-md px-2 py-3 h-52  text-black w-full focus:outline-none focus:gray-gray-500 focus:ring focus:ring-gray-200"
            />
          </div>
        </div>

        <div className="col-span-2">
          <Table title="Participants Details" rowHeading={["Email address"]}>
            {interviewData.participants?.map((participant, index) => (
              <tr key={index}>
                <td className="px-4 py-2 text-xl text-gray-500 text-center whitespace-nowrap">
                  {index + 1}
                </td>
                <td className="px-4 py-2 text-xl text-gray-500 tex whitespace-nowrap">
                  <InputField
                    label=""
                    id={`participant-${index}`}
                    type="text"
                    value={participant}
                    onChange={() => handleChangeParticipant(index, participant)}
                  />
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
              </tr>
            ))}
          </Table>

          {extraQuestions ? (
            <Table title="Custom Questions" rowHeading={["Question"]}>
              {extraQuestions.map((questionList, index) => (
                <tr key={index}>
                  <td className="px-4 py-2 text-xl text-gray-500 text-center whitespace-nowrap">
                    {index + 1}
                  </td>
                  <td className="px-4 py-2 text-xl text-gray-500 text-center whitespace-nowrap">
                    <InputField
                      label=""
                      id="custom"
                      type="text"
                      value={questionList.question}
                      placeholder="Type Your Question Here"
                      onChange={(e) =>
                        modifyQuestionField(
                          index,
                          e.target.value,
                          "question",
                          e.target.name,
                        )
                      }
                    />
                  </td>
                  <td className="px-4 py-2 text-sm whitespace-nowrap">
                    <div className="flex items-center gap-x-6">
                      <button
                        className="text-gray-500 transition-colors duration-200 hover:text-red-500 focus:outline-none"
                        onClick={() =>
                          removeQuestion(questionList.question, "custom")
                        }
                      >
                        <IconTrash />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </Table>
          ) : null}

          {interviewData.generated_questions_count != 0 ||
          generatedQuestions ? (
            <Table title="Generated Questions" rowHeading={["Question"]}>
              {generatedQuestions.map((question, index) => (
                <tr key={index}>
                  <td className="px-4 py-2 text-xl text-gray-500 text-center whitespace-nowrap">
                    {index + 1}
                  </td>
                  <td className="px-4 py-2 text-xl text-gray-500 text-center whitespace-nowrap">
                    <InputField
                      label=""
                      id="generated"
                      type="text"
                      value={question.question}
                      placeholder="Type Your Question Here"
                      onChange={(e) =>
                        modifyQuestionField(
                          index,
                          e.target.value,
                          "question",
                          e.target.name,
                        )
                      }
                    />
                  </td>
                  <td className="px-4 py-2 text-sm whitespace-nowrap">
                    <div className="flex items-center gap-x-6">
                      <button
                        className="text-gray-500 transition-colors duration-200 hover:text-red-500 focus:outline-none"
                        onClick={() =>
                          removeQuestion(question.question, "generated")
                        }
                      >
                        <IconTrash />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </Table>
          ) : null}
        </div>
      </div>
    </div>
  );
};

export default Page;

type TableProps = {
  title: string;
  rowHeading: string[];
  children: ReactNode;
};
const Table = ({ title, rowHeading, children }: TableProps) => {
  return (
    <div className="flex flex-col my-5 col-span-2 shadow-custom-md mx-4 rounded-2xl p-4 mb-14">
      <div className="flex items-center  justify-between gap-x-3 text-start my-2">
        <h3 className="my-1 text-gray-700 text-xl font-medium">{title}</h3>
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
                  {rowHeading.map((heading: string, index: number) => (
                    <th
                      scope="col"
                      key={index}
                      className="px-4 text-left rtl:text-right my-2 w-full flex-grow text-gray-700 text-xl font-medium"
                    >
                      {heading}
                    </th>
                  ))}
                  <th scope="col" className="relative py-3.5 px-4">
                    <span className=" my-2 text-gray-700 text-xl font-medium sr-only">
                      Edit
                    </span>
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {children}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
