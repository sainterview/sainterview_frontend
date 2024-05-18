import { SpecificAttendeeDetails } from "@/types/interview";
import { IconFile, IconVideo } from "@tabler/icons-react";

interface CustomButtonProps {
  Icon: any;
  label: string;
  variant?: "normal" | "gray";
}

export default function SpecificListCard(props: SpecificAttendeeDetails) {
  return (
    <div className="shadow-lg rounded-xl p-5 pr-0 flex items-center gap-5 w-full relative min-h-[250px]">
      <div className="flex  gap-2 items-center w-full">
        <div className="flex flex-col gap-2 items-center">
          <h2 className="text-xl font-bold">{props.email}</h2>
          <span>{props.attendee_id}</span>
          <div className="flex gap-2 flex-1">
            <CustomButton Icon={IconVideo} label="Video" />
            <CustomButton
              Icon={IconFile}
              label="Download Report"
              variant="gray"
            />
          </div>
        </div>
        <div className="flex-1 gap-5  items-center flex justify-center flex-wrap">
          {props.tags?.map((tag) => (
            <div
              className={`center rounded-full px-4 py-1 text-${props.color?.toLowerCase()} w-fit`}
              style={{
                border: `1px solid ${props.color?.toLowerCase().slice(0, -4)}`,
              }}
              key={tag.name}
            >
              <span className="mr-2 min-w-fit">{tag.name}</span>
              <span className="text-lg font-semibold">{tag.value}</span>
            </div>
          ))}
        </div>
      </div>
      <div
        className={`py-2 px-3 flex text-white flex-col items-center min-w-fit justify-center text-center bg-${props.color?.toLowerCase()} rounded-tl-lg rounded-bl-lg`}
      >
        <span className="font-medium text-sm min-w-fit">Overall Score</span>
        <span className="text-4xl font-bold">{props.overall_score}</span>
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
