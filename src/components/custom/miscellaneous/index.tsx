export const CustomProgressBar = ({
  progress,
  total,
}: {
  progress: string;
  total: string;
}) => {
  return (
    <div className="flex flex-col gap-2">
      <div className="w-[300px] h-[5px] bg-gray-300 rounded-lg overflow-hidden">
        <div className={`w-[${progress}%] h-full bg-black`}></div>
      </div>
      <span className="ml-auto w-fit font-bold text-lg text-gray-500">
        {progress}/{total} Used
      </span>
    </div>
  );
};
