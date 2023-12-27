import React from "react";

type Props = {};

const page = (props: Props) => {
  return (
    <div>
      <StatsCard value="10" lable="Interviews" title="Interviews" />
    </div>
  );
};

export default page;

const StatsCard = ({
  value,
  lable,
  title,
}: {
  value: string;
  lable: string;
  title: string;
}) => {
  return (
    <div className="flex flex-col items-center justify-center p-4 bg-white rounded-md shadow-custom-md relative">
      <div className="text-center">
        <h5 className="text-2xl font-bold">{value}</h5>
        <p className="text-sm text-gray-500">{lable}</p>
      </div>
    </div>
  );
};
