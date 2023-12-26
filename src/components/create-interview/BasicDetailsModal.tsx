"use client";
import React, { ChangeEvent } from "react";
import Dropdown from "@/components/custom/dropdown";
import { IconArrowLeft } from "@tabler/icons-react";
import InputField from "@/components/custom/inputfield";
import ToggleButton from "@/components/custom/checkbox";
import { useData } from "@/context/CreateInterviewContext";
import { CreateInterviewType } from "@/types/interview-modal";
import Switch from "@/components/custom/switch";
import RadioButton from "@/components/custom/radioButton";
import Link from "next/link";
import { useRouter } from "next/navigation";

type Props = {};

const BasicDetailsModal = (props: Props) => {
  const { state, dispatch } = useData();
  const [data, setData] = React.useState(state.basicDetails);

  const router = useRouter();
  const handleBack = () => router.back();

  React.useEffect(() => {
    dispatch({ type: "UPDATE_BASIC_DETAILS", payload: data });
  }, [data]);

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

  return (
    <>
      <div className="w-full text-start mb-3 text-3xl font-bold text-black">
        <h2 className="flex">
          <IconArrowLeft className="ml-2 h-10 w-10 " aria-hidden="true" />{" "}
          Create a Job Interview
        </h2>
      </div>
      <div className="grid md:grid-cols-2 grid-cols-1 gap-10">
        <div className="">
          <Dropdown
            options={[
              { value: "development", label: "Development" },
              { value: "design", label: "Design" },
              { value: "marketing", label: "Marketing" },
            ]}
            defaultValue={data.industry}
            onStateChange={handleIndustryChange}
            label="Industry"
          />
          <Dropdown
            options={[
              { value: "development", label: "Development" },
              { value: "design", label: "Design" },
              { value: "marketing", label: "Marketing" },
            ]}
            defaultValue={data.department}
            onStateChange={handleDepartmentChange}
            label="Department"
          />
          <InputField
            label="Job Role"
            id="designation"
            type="text"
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
            value={data.jobRole}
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
            options={[
              { value: "development", label: "Development" },
              { value: "design", label: "Design" },
              { value: "marketing", label: "Marketing" },
            ]}
            defaultValue={data.jobLevel}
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
            </h3>
            <div className="flex flex-wrap gap-2">
              {dummyParameters.map((parameter) => (
                <button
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

            <div className="flex justify-center items-center space-x-5 mt-11">
              <button
                className="border-gray-500 border text-black font-semibold text-xl rounded-full px-4 py-2"
                onClick={handleBack}
              >
                Back
              </button>
              <Link
                href="/dashboard/popups/add-custom-questions"
                className="px-4 py-2 rounded-full text-white bg-black text-2xl font-semibold"
              >
                Next
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default BasicDetailsModal;
