"use client";
import React, { useEffect, useState } from "react";
import Dropdown from "@/components/custom/dropdown";
import { IconArrowLeft } from "@tabler/icons-react";
import InputField from "@/components/custom/inputfield";
import ToggleButton from "@/components/custom/checkbox";
import { useData } from "@/context/CreateInterviewContext";
import { CreateInterviewType } from "@/types/interview-modal";
import Switch from "@/components/custom/switch";
import RadioButton from "@/components/custom/radioButton";
import { useRouter } from "next/navigation";
import { BiPlus } from "react-icons/bi";

type Props = {};

const BasicDetailsModal = (props: Props) => {
  const { state, dispatch } = useData();
  const [data, setData] = React.useState(state.basicDetails);
  const [customPara, setCustomPara] = React.useState<boolean>();
  const [inputvalue, setInputvalue] = useState<string>("");
  const [parameters, setParameter] = useState<string[]>([
    "Communication",
    "Interpersonal Skills",
    "Leadership",
    "Teamwork",
    "Emotional Intelligence",
    "Experience",
    "Technical Skills",
    "Time Management",
    "Crisis Management",
    "Problem Solving",
    "Decision Making",
    "Adaptability",
  ]);

  const router = useRouter();
  const handleBack = () => router.back();

  const [dummy, setDummy] = useState(false);

  useEffect(() => {
    dispatch({ type: "UPDATE_BASIC_DETAILS", payload: data });
  }, [data]);
  console.log(state);

  function handleIndustryChange(industry: string) {
    setData({ ...data, industry });
  }

  function handleDepartmentChange(department: string) {
    setData({ ...data, department });
  }

  function handleInterviewModeChange(
    interviewMode: CreateInterviewType["basicDetails"]["mode"],
  ) {
    setData({ ...data, mode: interviewMode });
  }

  function handlejobLevelChange(
    jobLevel: CreateInterviewType["basicDetails"]["jobLevel"],
  ) {
    setData({ ...data, jobLevel });
  }

  function handleParameterClick(parameter: string) {
    if (data.parameters.includes(parameter)) {
      setData({
        ...data,
        parameters: data.parameters.filter((p) => p !== parameter),
      });
    } else {
      setData({ ...data, parameters: [...data.parameters, parameter] });
    }
  }

  const handleCustomInput = (parameter: string) => {
    if (parameter != "" && !data.parameters.includes(parameter)) {
      setData({
        ...data,
        parameters: [...data.parameters, parameter],
      });
      setInputvalue("");
      setParameter((prev) => [...prev, parameter]);
    } else if (parameter && data.parameters.includes(parameter)) {
      setData({
        ...data,
        parameters: data.parameters.filter((p) => p !== parameter),
      });
    }
  };

  const industry_choice = [
    { value: "technology", label: "Technology" },
    { value: "healthcare", label: "Healthcare" },
    { value: "finance", label: "Finance" },
    { value: "education", label: "Education" },
    { value: "manufacturing", label: "Manufacturing" },
    { value: "retail", label: "Retail" },
    { value: "hospitality", label: "Hospitality" },
    { value: "automotive", label: "Automotive" },
    {
      value: "media_and_entertainment",
      label: "Media and Entertainment",
    },
    { value: "real_estate", label: "Real Estate" },
    { value: "other", label: "Other" },
  ];

  const department_choice = [
    { value: "sales", label: "Sales" },
    { value: "marketing", label: "Marketing" },
    { value: "human_resources", label: "Human Resources" },
    { value: "finance", label: "Finance" },
    {
      value: "information_technology",
      label: "Information Technology",
    },
    { value: "customer_service", label: "Customer Service" },
    { value: "operations", label: "Operations" },
    {
      value: "research_and_development",
      label: "Research and Development",
    },
    { value: "legal", label: "Legal" },
    {
      value: "supply_chain_management",
      label: "Supply Chain Management",
    },
    { value: "other", label: "Other" },
  ];

  const job_level = [
    { value: "entry_level", label: "Entry Level" },
    { value: "junior", label: "Junior" },
    { value: "mid_level", label: "Mid Level" },
    { value: "senior", label: "Senior" },
    { value: "manager", label: "Manager" },
    { value: "director", label: "Director" },
    { value: "executive", label: "Executive" },
  ];

  return (
    <>
      <div className="w-full text-start mb-3 text-3xl font-bold flex items-center gap-5 justify-start text-black max-w-screen-xl mx-auto">
        <h2 className="flex">Create a Job Interview</h2>
        <span className="center text-lg text-red-600">
          &#42; Mandatory fields
        </span>
      </div>
      <div className="grid md:grid-cols-2 grid-cols-1 gap-10 mb-32 md:mb-48 xl:mb-0 h-fit lg:h-full max-w-screen-xl mx-auto">
        <div className="">
          <Dropdown
            options={industry_choice}
            onStateChange={handleIndustryChange}
            label="Industry"
            placeholder="Please enter the other Industry"
            required
          />

          <Dropdown
            options={department_choice}
            onStateChange={handleDepartmentChange}
            label="Department"
            placeholder="Please enter the other Department"
            required
          />

          <InputField
            label="Job Role"
            id="designation"
            type="text"
            required
            value={data.jobRole}
            onChange={(event) =>
              setData({ ...data, jobRole: event.target.value })
            }
            placeholder="Software Analyst"
          />
          <InputField
            label="Designation"
            id="designation"
            type="text"
            required
            value={data.designation}
            onChange={(event) =>
              setData({ ...data, designation: event.target.value })
            }
            placeholder="Type in Your Designation"
          />

          <div>
            <h3 className="my-1 text-gray-700 text-xl font-medium">
              Interview Mode
            </h3>

            <div className="flex">
              <ToggleButton
                label="General Q&A"
                value="Question"
                checked={data.mode === "Question"}
                onChange={(value, checked) =>
                  handleInterviewModeChange("Question")
                }
                labelPosition="left"
              />

              <ToggleButton
                label="Case Study"
                value="Case Study"
                checked={data.mode === "Case Study"}
                onChange={(value, checked) =>
                  handleInterviewModeChange("Case Study")
                }
                labelPosition="left"
              />

              <ToggleButton
                label="Both"
                value="Questions and Case Study"
                checked={data.mode === "Questions and Case Study"}
                onChange={(value, checked) =>
                  handleInterviewModeChange("Questions and Case Study")
                }
                labelPosition="left"
              />
            </div>
            <div className="flex items-center space-x-4">
              <h3 className="my-1 text-gray-700 text-xl font-medium">
                Rating Scale
              </h3>
              <Switch
                initialValue={!!data.ratingScale}
                onStateChange={(value) =>
                  setData({
                    ...data,
                    ratingScale: data.ratingScale ? undefined : "1-5",
                  })
                }
              />
            </div>
            <div
              className={`${
                data.ratingScale ? "" : "opacity-50"
              } flex space-x-4`}
            >
              <RadioButton
                label="1-5"
                value="1-5"
                checked={data.ratingScale === "1-5"}
                onChange={(value) => setData({ ...data, ratingScale: "1-5" })}
              />
              <RadioButton
                label="1-10"
                value="1-10"
                checked={data.ratingScale === "1-10"}
                onChange={(value) => setData({ ...data, ratingScale: "1-10" })}
              />
              <RadioButton
                label="1-100"
                value="1-100"
                checked={data.ratingScale === "1-100"}
                onChange={(value) => setData({ ...data, ratingScale: "1-100" })}
              />
            </div>
          </div>
        </div>

        <div>
          <Dropdown
            options={job_level}
            required
            onStateChange={handlejobLevelChange}
            label="Job Level"
          />

          <InputField
            label="Job Location"
            id="designation"
            type="text"
            value={data.location}
            onChange={(event) =>
              setData({ ...data, location: event.target.value })
            }
            placeholder="India"
          />

          <div>
            <h3 className="my-3 text-gray-700 text-xl font-medium">
              Selected Parameters{" "}
              <span className="text-base text-gray-600">( max upto 5)</span>
              <span className="text-red-500 text-2xl">&#42;</span>
            </h3>
            <div className="flex flex-wrap gap-2">
              {parameters.map((parameter) => (
                <button
                  key={parameter}
                  className={`py-2 px-3 text-center border border-gray-500 rounded-full capitalize ${
                    data.parameters.includes(parameter)
                      ? "text-white bg-[#4E5359]"
                      : "text-gray-500"
                  } `}
                  onClick={() => handleParameterClick(parameter)}
                >
                  {parameter}
                </button>
              ))}

              <button
                className="py-2 px-3 text-center border border-gray-500 rounded-full text-white bg-black"
                onClick={() => setCustomPara(!customPara)}
              >
                Custom Parameter
              </button>
              {customPara ? (
                <div className="flex items-center justify-center gap-2 w-full my-5">
                  <input
                    className="border border-black/10 rounded-md p-2 text-black w-full focus:outline-none focus:gray-gray-500 focus:ring focus:ring-gray-200 flex-1"
                    value={inputvalue}
                    onChange={(e) => setInputvalue(e.target.value)}
                  />
                  <button
                    className="min-w-fit p-2 text-center border border-gray-500 rounded-full text-white bg-black"
                    onClick={() => handleCustomInput(inputvalue)}
                  >
                    <BiPlus />
                  </button>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default BasicDetailsModal;
