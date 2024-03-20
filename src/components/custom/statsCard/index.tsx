const StatsCard = ({
  value,
  label,
  title,
}: {
  value: number;
  label: string;
  title: string;
}) => {
  return (
    <div className="flex flex-col items-center justify-center p-4 bg-white rounded-md shadow-custom-md relative min-w-44">
      <div className="absolute z-10 -top-1/2 left-0 w-full mx-auto h-10 ">
        <div className="w-[90%] h-full mx-auto bg-black rounded-lg text-white flex items-center justify-center">
          {title}
        </div>
      </div>
      <div className="text-center flex items-center justify-center space-x-2">
        <h5 className="text-4xl font-black text-gray-500">{value}</h5>
        <p className="text-2xl text-gray-800">{label}</p>
      </div>
    </div>
  );
};

export default StatsCard;
