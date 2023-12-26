export const CustomProgressBar = ({
  progress,
  total,
}: {
  progress: string;
  total: string;
}) => {
  return (
    <div className="flex flex-col gap-2">
      <div className="w-full relative rounded-full bg-gray-200 h-3 my-3">
        <div className="absolute left-0 top-0 bottom-0 w-1/2 bg-slate-800 rounded-full"></div>
      </div>
      <span className="ml-auto w-fit font-bold text-lg text-gray-500">
        {progress}/{total} Used
      </span>
    </div>
  );
};
