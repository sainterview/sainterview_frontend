"use client";
import React, { ChangeEvent, useState } from "react";
import Dropdown from "@/components/custom/dropdown";
import { IconArrowLeft } from "@tabler/icons-react";
import InputField from "@/components/custom/inputfield";
import ToggleButton from "@/components/custom/checkbox";
import { useData } from "@/context/CreateInterviewContext";
import { CreateInterviewType } from "@/types/interview-modal";
import Switch from "@/components/custom/switch";
import RadioButton from "@/components/custom/radioButton";
import { useRouter } from "next/navigation";

type Props = {};

const BasicDetailsModal = (props: Props) => {
  const { state, dispatch } = useData();
  const [data, setData] = React.useState(state.basicDetails);
  const [freeFormat, setFreeformat] = useState({
    industry: "",
    department: "",
  });

  const router = useRouter();
  const handleBack = () => router.back();

  React.useEffect(() => {
    dispatch({ type: "UPDATE_BASIC_DETAILS", payload: data });
  }, [data]);
  console.log(state);

  function handleIndustryChange(industry: string) {
    if (industry == "other") {
      setFreeformat({ ...freeFormat, industry: industry });
    }
    setData({ ...data, industry: industry });
  }

  function handleDepartmentChange(department: string) {
    if (department == "other") {
      setFreeformat({ ...freeFormat, department: department });
    }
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

  const dummyParameters = [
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
  ];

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
      <div
        className={`w-full text-start mb-3 text-3xl font-bold flex items-center gap-5 justify-start text-black max-w-screen-xl mx-auto ${
          freeFormat.department !== "" || freeFormat.industry !== ""
            ? "mb-11"
            : ""
        } `}
      >
        <h2 className="flex">Create a Job Interview</h2>
        <span className="center text-lg text-red-600">
          &#42; Mandatory fields
        </span>
      </div>
      <div className="grid md:grid-cols-2 grid-cols-1 gap-10 mb-32 md:mb-48 xl:mb-0 h-fit lg:h-full max-w-screen-xl mx-auto">
        <div className="">
          <Dropdown
            options={industry_choice}
            defaultValue={
              data.industry ? data.industry : industry_choice[0].value
            }
            onStateChange={handleIndustryChange}
            label="Industry"
            required
          />

          {freeFormat.industry === "other" && (
            <InputField
              label="Other Industry"
              id="other_industry"
              type="text"
              required
              value={data.industry}
              onChange={(event) =>
                setData({ ...data, industry: event.target.value })
              }
              placeholder="Please enter the other Industry"
            />
          )}

          <Dropdown
            options={department_choice}
            defaultValue={
              data.department ? data.department : department_choice[0].value
            }
            onStateChange={handleDepartmentChange}
            label="Department"
            required
          />

          {freeFormat.department === "other" && (
            <InputField
              label="Other Department"
              id="other Department"
              type="text"
              required
              value={data.department}
              onChange={(event) =>
                setData({ ...data, department: event.target.value })
              }
              placeholder="Please enter the other department"
            />
          )}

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
                value="general"
                checked={data.mode === "general"}
                onChange={(value, checked) =>
                  handleInterviewModeChange("general")
                }
                labelPosition="left"
              />

              <ToggleButton
                label="Case Study"
                value="case-study"
                checked={data.mode === "case-study"}
                onChange={(value, checked) =>
                  handleInterviewModeChange("case-study")
                }
                labelPosition="left"
              />

              {/* <ToggleButton
                label="Both"
                value="case-study"
                checked={data.mode === "case-study"}
                onChange={(value, checked) =>
                  handleInterviewModeChange("case-study")
                }
                labelPosition="left"
              /> */}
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
            defaultValue={data.jobLevel ? data.jobLevel : job_level[0].value}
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
              {dummyParameters.map((parameter) => (
                <button
                  key={parameter}
                  className={`py-2 px-3 text-center border border-gray-500 rounded-full ${
                    data.parameters.includes(parameter)
                      ? "text-white bg-[#4E5359]"
                      : "text-gray-500"
                  } `}
                  onClick={() => handleParameterClick(parameter)}
                >
                  {parameter}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default BasicDetailsModal;
