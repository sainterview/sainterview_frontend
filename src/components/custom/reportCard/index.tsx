import React from "react";
import { IconVideo, IconFile } from "@tabler/icons-react";

type Props = {
  id: number;
  title: string;
  persons: {
    id: number;
    name: string;
    email: string;
    score: number;
  }[];
  color?: string;
};

const index = ({ title, id, persons, color = "#000" }: Props) => {
  return (
    <div className="p-4 w-[400px] shadow-custom-md rounded-xl ">
      <div className="flex justify-between items-center w-full">
        <h2 className={`text-xl font-bold text-[${color}] `}>{title}</h2>
        <p className="text-gray-500 underline">View More</p>
      </div>

      <div className="divide-y-2 divide-gray-500 my-2 overflow-y-auto max-h-96 no-scrollbar">
        {persons.map((person) => (
          <div
            className="flex justify-between items-center my-6 py-2"
            key={person.id}
          >
            <div className="flex items-center flex-col">
              <div className="ml-2">
                <h3 className="text-xl font-semibold">{person.name}</h3>
                <p className="text-gray-500">{person.email}</p>
              </div>
              <div className="flex space-x-4 my-2">
                <button className="text-gray-400 flex items-center px-2 py-1 border-gray-500 border rounded-full">
                  <IconVideo size={20} className="mr-2" />
                  Video
                </button>
                <button className="text-white flex items-center px-2 py-1 bg-gray-500 border rounded-full">
                  <IconFile size={20} className="mr-2" />
                  Download
                </button>
              </div>
            </div>
            <p
              className={`px-4 py-2 bg-[${color}]   text-xl font-bold text-white`}
            >
              {person.score}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default index;
