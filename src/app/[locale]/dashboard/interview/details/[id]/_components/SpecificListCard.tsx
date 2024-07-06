"use client";
import { ParameterScore, SpecificAttendeeDetails } from "@/types/interview";
import { IconFile, IconVideo } from "@tabler/icons-react";
import Modal from "@/components/custom/modal";
import { useState } from "react";
import Link from "next/link";
import { BiDownload } from "react-icons/bi";
import PdfTemplate from "@/components/custom/pdfTemplate/pdfTemplate";

interface CustomButtonProps {
  Icon: React.ElementType;
  label: string;
  variant?: "normal" | "gray";
  onClick?: () => void;
}

const tailwindColors = [
  "red-500",
  "blue-500",
  "green-500",
  "yellow-500",
  "purple-500",
  "pink-500",
  "orange-500",
  "teal-500",
  "indigo-500",
  "gray-500",
];

export default function SpecificListCard(props: SpecificAttendeeDetails) {
  function calculateTotalScore(parameterScores: ParameterScore[]): number {
    let totalScore = 0;
    for (const score of parameterScores) {
      totalScore += score.score;
    }
    return parseFloat((totalScore / parameterScores.length).toFixed(1));
  }
  const [isModalOpen, setIsModalOpen] = useState(false);
  return (
    <>
      <div className="shadow-lg rounded-xl p-5 pr-0 flex items-center gap-5 w-full relative min-h-[250px]">
        <div className="flex  gap-2 items-center w-full">
          <div className="flex flex-col gap-2 items-center">
            <h2 className="text-xl font-bold">{props.name}</h2>
            <span>{props.id}</span>
            <div className="flex gap-2 flex-1">
              <CustomButton
                Icon={IconVideo}
                label="Video"
                onClick={() => setIsModalOpen(true)}
              />
              <CustomButton
                Icon={IconFile}
                label="Report"
                onClick={() => PdfTemplate(props)}
              />
            </div>
          </div>
          <div className="flex-1 gap-5 items-center flex justify-center flex-wrap">
            {props.parameter_scores
              ?.sort((a, b) => a.parameter.localeCompare(b.parameter))
              .map((tag, index) => (
                <div
                  className={`center rounded-full px-4 py-1 text-xl text-${tailwindColors[index]} font-black w-fit border-[1px] border-${tailwindColors[index]}`}
                  key={tag.parameter}
                >
                  <span className="mr-2 min-w-fit">{tag.parameter}</span>
                  <span className=" font-semibold">{tag.score}</span>
                </div>
              ))}
          </div>
        </div>
        <div
          className={`py-2 px-3 flex text-white flex-col items-center min-w-fit justify-center text-center bg-[#21272A] rounded-tl-lg rounded-bl-lg`}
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
          <div className="flex flex-col items-center justify-center gap-1">
            <h1 className="text-black text-start text-3xl font-bold w-full">
              Video Files
            </h1>
            <div className="h-full w-full divide-y-2 divide-black space-y-2 pb-28">
              {props.video_urls.map((url, index) => (
                <div
                  className="flex items-center justify-between p-5 gap-5 w-full"
                  key={index}
                >
                  <h3 className="text-xl font-black ">Question {index + 1}</h3>
                  <Link
                    target="_blank"
                    href={url}
                    className="hover:underline text-blue-500 min-w-fit center gap-2 text-lg"
                  >
                    <span>Download Now</span>
                    <BiDownload size={22} />
                  </Link>
                </div>
              ))}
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

const getBase64ImageFromURL = (url: string) => {
  return new Promise((resolve, reject) => {
    var img = new Image();
    img.setAttribute("crossOrigin", "anonymous");

    img.onload = () => {
      var canvas = document.createElement("canvas");
      canvas.width = img.width;
      canvas.height = img.height;

      var ctx = canvas.getContext("2d");
      ctx!.drawImage(img, 0, 0);

      var dataURL = canvas.toDataURL("image/png");

      resolve(dataURL);
    };

    img.onerror = (error) => {
      reject(error);
    };

    img.src = url;
  });
};

function toDataURL(src: string) {
  var image = new Image();
  image.crossOrigin = "Anonymous";
  image.onload = function () {
    var canvas = document.createElement("canvas");
    var context = canvas.getContext("2d");
    canvas.height = image.naturalHeight;
    canvas.width = image.naturalWidth;
    if (!context) {
      throw new Error("Failed to get 2D context from canvas element.");
      return;
    }
    context.drawImage(image, 0, 0);
    var dataURL = canvas.toDataURL("image/jpeg");
    return dataURL;
  };
  image.src = src;
}
