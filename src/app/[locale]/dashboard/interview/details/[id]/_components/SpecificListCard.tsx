"use client";
import {
  ParameterScore,
  SpecificAttendeeDetails,
  Tag,
} from "@/types/interview";
import { IconFile, IconVideo } from "@tabler/icons-react";
import { BlobProvider, PDFDownloadLink } from "@react-pdf/renderer";
import IndividualReport from "@/components/custom/pdfTemplate/individualReport";
import Modal from "@/components/custom/modal";
import { useState } from "react";
import Link from "next/link";

interface CustomButtonProps {
  Icon: React.ElementType;
  label: string;
  variant?: "normal" | "gray";
  onClick?: () => void;
}

export default function SpecificListCard(props: SpecificAttendeeDetails) {
  function calculateTotalScore(parameterScores: ParameterScore[]): number {
    let totalScore = 0;
    for (const score of parameterScores) {
      totalScore += score.score;
    }
    return totalScore;
  }
  const [isModalOpen, setIsModalOpen] = useState(false);
  return (
    <>
      <div className="shadow-lg rounded-xl p-5 pr-0 flex items-center gap-5 w-full relative min-h-[250px]">
        <div className="flex  gap-2 items-center w-full">
          <div className="flex flex-col gap-2 items-center">
            <h2 className="text-xl font-bold">{props.email}</h2>
            <span>{props.id}</span>
            <div className="flex gap-2 flex-1">
              <button
                onClick={() => setIsModalOpen(true)}
                className="text-xs flex items-center px-2 py-1 rounded-full border-[1px] text-black border-black"
              >
                <IconVideo size={20} className="mr-1" />
                <span className="text-lg">Video</span>
              </button>

              <PDFDownloadLink
                document={<IndividualReport data={props} />}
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
          <div className="flex-1 gap-5 items-center flex justify-center flex-wrap">
            {props.parameter_scores?.map((tag) => (
              <div
                className="center rounded-full px-4 py-1 text-green w-fit border-[1px] border-"
                key={tag.parameter}
              >
                <span className="mr-2 min-w-fit">{tag.parameter}</span>
                <span className="text-lg font-semibold">{tag.score}</span>
              </div>
            ))}
          </div>
        </div>
        <div
          className={`py-2 px-3 flex text-white flex-col items-center min-w-fit justify-center text-center bg-gray-600 rounded-tl-lg rounded-bl-lg`}
        >
          <span className="font-medium text-sm min-w-fit">Overall Score</span>
          <span className="text-4xl font-bold">
            {calculateTotalScore(props.parameter_scores)}
          </span>
        </div>
      </div>

      {isModalOpen && (
        <Modal
          bottomBar={
            <div className="flex justify-end">
              <button
                className="text-white bg-black px-3 py-2 rounded-md"
                onClick={() => setIsModalOpen(false)}
              >
                close
              </button>
            </div>
          }
        >
          <div className="flex flex-col items-center justify-center gap-5">
            <h1 className="text-black text-start text-3xl font-bold">
              Video Files
            </h1>
            <div className="mt-11 w-full">
              <div className="grid grid-cols-2  rounded-xl gap-5 w-full">
                <h3 className="text-xl font-black ">Question 1</h3>
                <Link
                  target="_blank"
                  href={
                    "https://sainterviewbucket.s3.ap-south-1.amazonaws.com/q1.mp4"
                  }
                  className="underline text-blue-500"
                >
                  Download Now
                </Link>
              </div>

              <hr className="w-full h-[px] bg-black my-2" />

              <div className="grid grid-cols-2  rounded-xl gap-5 w-full">
                <h3 className="text-xl font-black ">Question 2</h3>
                <Link
                  target="_blank"
                  href={
                    "https://sainterviewbucket.s3.ap-south-1.amazonaws.com/q2.mp4"
                  }
                  className="underline text-blue-500"
                >
                  Download Now
                </Link>
              </div>

              <hr className="w-full h-[px] bg-black my-2" />

              <div className="grid grid-cols-2  rounded-xl gap-5 w-full">
                <h3 className="text-xl font-black ">Question 3</h3>
                <Link
                  target="_blank"
                  href={
                    "https://sainterviewbucket.s3.ap-south-1.amazonaws.com/q3.mp4"
                  }
                  className="underline text-blue-500"
                >
                  Download Now
                </Link>
              </div>

              <hr className="w-full h-[px] bg-black my-2" />

              <div className="grid grid-cols-2  rounded-xl gap-5 w-full">
                <h3 className="text-xl font-black ">Question 4</h3>
                <Link
                  target="_blank"
                  href={
                    "https://sainterviewbucket.s3.ap-south-1.amazonaws.com/q4.mp4"
                  }
                  className="underline text-blue-500"
                >
                  Download Now
                </Link>
              </div>

              <hr className="w-full h-[px] bg-black my-2" />

              <div className="grid grid-cols-2  rounded-xl gap-5 w-full">
                <h3 className="text-xl font-black ">Question 5</h3>
                <Link
                  target="_blank"
                  href={
                    "https://sainterviewbucket.s3.ap-south-1.amazonaws.com/q5.mp4"
                  }
                  className="underline text-blue-500"
                >
                  Download Now
                </Link>
              </div>

              <hr className="w-full h-[px] bg-black my-2" />
            </div>
          </div>
        </Modal>
      )}
    </>
  );
}

export const CustomButton = ({
  Icon,
  label,
  variant = "normal",
  onClick,
}: CustomButtonProps) => {
  const baseClass = `text-xs flex items-center px-2 py-1 rounded-full border-[1px]`;
  const classes =
    variant === "normal"
      ? `${baseClass} text-black border-black`
      : `${baseClass} text-white bg-[#4E5359] border-transparent`;

  return (
    <button
      className={classes}
      onClick={() => {
        onClick ? onClick() : "";
      }}
    >
      <Icon size={20} className="mr-1" />
      <span className="text-lg">{label}</span>
    </button>
  );
};
