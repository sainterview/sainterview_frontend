import React from "react";
import Image from "next/image";

type Props = {
  message: string;
};

const Chat = (props: Props) => {
  return (
    <div className="bg-white shadow-sm p-2 rounded-2xl">
      <div className="flex justify-between items-center">
        <div className="flex items-center">
          <p className="text-xl  font-bold ml-2">Sainterview Bot</p>
        </div>
        <p className="text-gray-400 text-xs font-semibold">
          {new Date().toLocaleTimeString()}
        </p>
      </div>
      <div className="mt-4">
        <p className="text-gray-700">{props.message}</p>
      </div>
    </div>
  );
};

export default Chat;
