import React from "react";

type Props = {
  message: string;
  title?: string;
};

const Chat: React.FC<Props> = ({ message, title }) => {
  return (
    <div className="bg-white shadow-sm p-2 rounded-2xl">
      <div className="flex justify-between items-center gap-3 min-w-fit text-nowrap">
        <div className="flex items-center">
          <p className="text-xl font-bold ml-2">
            {title ? title : "Sainterview Bot"}
          </p>
        </div>
        <p className="text-gray-400 text-xs font-semibold">
          {new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
            hour12: true,
          })}
        </p>
      </div>
      <div className="mt-2 ml-2">
        <p className="text-gray-700">
          {message.charAt(0).toUpperCase() + message.slice(1)}
        </p>
      </div>
    </div>
  );
};

export default Chat;
