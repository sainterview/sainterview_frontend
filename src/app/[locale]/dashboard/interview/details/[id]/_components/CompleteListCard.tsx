import { IconFile, IconVideo } from "@tabler/icons-react";
import React, { ReactNode, useRef } from "react";
import {
  AllAttendeeDetails,
  ParameterScore,
  SpecificAttendeeDetails,
  Tag,
} from "@/types/interview";
import { PDFDownloadLink } from "@react-pdf/renderer";
import IndividualReport from "@/components/custom/pdfTemplate/individualReport";

interface CustomButtonProps {
  Icon: React.ElementType;
  label: string;
  variant?: "normal" | "gray";
}

export default function CompleteListCard(props: SpecificAttendeeDetails) {
  function calculateAverageScore(candidate: SpecificAttendeeDetails): number {
    let totalScore =
      candidate.culture_fit_score +
      candidate.jd_cv_score +
      candidate.question_score;
    let count = 3; // Start with 3 scores: culture_fit_score, jd_cv_score, question_score

    for (const score of candidate.parameter_scores) {
      totalScore += score.score;
      count++;
    }

    const averageScore = totalScore / count;
    return averageScore;
  }

  function calculateParameterScore(parameterScores: ParameterScore[]): number {
    let totalScore = 0;
    for (const score of parameterScores) {
      totalScore += score.score;
    }
    return totalScore;
  }
  const tabscores = [
    { name: "Parameters", value: props.parameter_scores, color: "pink" },
    { name: "Culture Fit", value: props.culture_fit_score, color: "purple" },
    { name: "JD/CV Match", value: props.jd_cv_score, color: "green" },
    { name: "Custom Questions", value: props.question_score, color: "purple" },
  ];

  return (
    <div className="shadow-lg rounded-xl p-5 pr-0 flex items-center gap-5 w-full relative min-h-[250px]">
      <div className="flex flex-col gap-2 items-center">
        <h2 className="text-xl font-bold">{props.email}</h2>
        <span>{props.id}</span>
        <div className="flex gap-2 flex-1">
          <CustomButton Icon={IconVideo} label="Video" />
          <PDFDownloadLink
            document={<IndividualReport />}
            fileName={`OVerall Report - ${props.id}`}
          >
            {({ blob, url, loading, error }) =>
              loading ? (
                <CustomButton
                  Icon={IconFile}
                  label="Loading..."
                  variant="gray"
                />
              ) : (
                <CustomButton
                  Icon={IconFile}
                  label="Download Report"
                  variant="gray"
                />
              )
            }
          </PDFDownloadLink>
        </div>
      </div>
      <div className="flex-1 gap-5 flex-wrap flex justify-center items-center">
        {tabscores.map(({ color, name, value }) => (
          <div
            className="flex flex-col gap-1 items-center flex-grow mb-10"
            key={name}
          >
            <span className={`text-${color}-600 font-bold text-xl min-w-fit`}>
              {name}
            </span>
            <div
              className={`py-2 px-3 flex flex-col items-center max-w-fit bg-${color}-100 rounded-lg shadow text-${color}-600`}
            >
              <span className="font-medium text-sm">Overall Score</span>
              {value != props.parameter_scores ? (
                <span className="text-5xl font-bold">{value as number}</span>
              ) : (
                <span className="text-5xl font-bold">
                  {calculateParameterScore(value)}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
      <div className="space-y-5">
        <div className="py-2 px-3 flex text-white flex-col items-center min-w-fit bg-[#21272A] rounded-tl-lg rounded-bl-lg text-white-600">
          <span className="font-medium text-sm">Overall Score</span>
          <span className="text-4xl font-bold">
            {calculateAverageScore(props).toFixed(1)}
          </span>
        </div>
      </div>
    </div>
  );
}

export const CustomButton = ({
  Icon,
  label,
  variant = "normal",
}: CustomButtonProps) => {
  const baseClass = `text-xs flex items-center px-2 py-1 rounded-full border-[1px]`;
  const classes =
    variant === "normal"
      ? `${baseClass} text-black border-black`
      : `${baseClass} text-white bg-[#4E5359] border-transparent`;

  return (
    <button className={classes}>
      <Icon size={20} className="mr-1" />
      <span className="text-lg">{label}</span>
    </button>
  );
};
