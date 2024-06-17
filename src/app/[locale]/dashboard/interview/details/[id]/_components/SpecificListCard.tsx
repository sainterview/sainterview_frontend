import {
  ParameterScore,
  SpecificAttendeeDetails,
  Tag,
} from "@/types/interview";
import { IconFile, IconVideo } from "@tabler/icons-react";
import { PDFDownloadLink } from "@react-pdf/renderer";
import IndividualReport from "@/components/custom/pdfTemplate/individualReport";

interface CustomButtonProps {
  Icon: React.ElementType;
  label: string;
  variant?: "normal" | "gray";
}

export default function SpecificListCard(props: SpecificAttendeeDetails) {
  function calculateTotalScore(parameterScores: ParameterScore[]): number {
    let totalScore = 0;
    for (const score of parameterScores) {
      totalScore += score.score;
    }
    return totalScore;
  }
  return (
    <>
      <div className="shadow-lg rounded-xl p-5 pr-0 flex items-center gap-5 w-full relative min-h-[250px]">
        <div className="flex  gap-2 items-center w-full">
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
          <div className="flex-1 gap-5  items-center flex justify-center flex-wrap">
            {props.parameter_scores?.map((tag) => (
              <div
                className={`center rounded-full px-4 py-1 text-green w-fit`}
                // style={{
                //   border: `1px solid ${props.color
                //     ?.toLowerCase()
                //     .slice(0, -4)}`,
                // }}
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
    </>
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
