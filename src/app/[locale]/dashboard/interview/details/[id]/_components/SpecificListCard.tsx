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
      <div className="flex flex-col gap-2 items-center">
        <h2 className="text-xl font-bold">{props.email}</h2>
        <span>{props.attendee_id}</span>
        <div className="flex gap-2 flex-1">
          <CustomButton Icon={IconVideo} label="Video" />
          <CustomButton Icon={IconFile} label="Download" variant="gray" />
        </div>
        <div className="flex-1 gap-5 flex-wrap flex-justify-center items-center">
          {props.tags?.map((tag) => (
            <div
              className={`center gap-3 rounded-full px-4 py-2.5 border border-${props.color?.toLowerCase()} text-${props.color?.toLowerCase()}`}
              key={tag.name}
            >
              <span className="text-lg">{tag.name}</span>
              <span className="text-2xl font-semibold">{tag.value}</span>
            </div>
          ))}
        </div>
      </div>
      <div
        className={`py-2 px-3 flex text-white flex-col items-center max-w-fit bg-${props.color?.toLowerCase()} rounded-tl-lg rounded-bl-lg`}
      >
        <span className="font-medium text-sm">Overall Score</span>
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
