"use client";
import InputField from "@/components/custom/inputfield";
import React, { useState } from "react";

interface Attendee {
  slNo: number;
  name: string;
  email: string;
}

export default function Credits() {
  const [data, setData] = useState<Attendee[]>([
    {
      slNo: 1,
      name: "John Doe",
      email: "john.doe@example.com",
    },
    {
      slNo: 2,
      name: "Alice Smith",
      email: "alice.smith@example.com",
    },
    {
      slNo: 3,
      name: "",
      email: "alice.smith@example.com",
    },
  ]);
  const handleAddCredit = () => {
    console.log("add credit");
  };
  return (
    <div>
      <div className="w-full flex items-center justify-between py-5">
        <h1 className="text-3xl font-semibold">Credit Details</h1>
        <button
          className="flex gap-2 min-w-fit border-[1px] border-black bg-black text-white py-2 px-4 rounded-lg font-semibold"
          onClick={handleAddCredit}
        >
          Add Credits
        </button>
      </div>
      <div className="inline-block min-w-full py-2 align-middle md:px-6">
        <div className="overflow-hidden border border-gray-200 md:rounded-lg">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr className="h-14">
                <th
                  scope="col"
                  className="px-4 text-center my-2 text-nowrap text-gray-700 text-xl font-medium"
                >
                  Sl No
                </th>
                <th
                  scope="col"
                  className="px-4 text-center my-2 flex-grow text-gray-700 text-xl font-medium"
                >
                  Name
                </th>
                <th
                  scope="col"
                  className="px-4 text-center my-2 flex-grow text-gray-700 text-xl font-medium"
                >
                  Credits Alloted
                </th>
                {/* <th scope="col" className="relative py-3.5 px-4 col-span-1">
                <span className="my-2 text-gray-700 text-xl font-medium sr-only">
                  Edit
                </span>
              </th> */}
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {data.map((item, index) => (
                <tr key={index}>
                  <td className="px-4 py-4 text-xl text-gray-500 text-center whitespace-nowrap">
                    {index + 1}
                  </td>
                  <td className="px-4 py-4 text-xl text-gray-500 text-center whitespace-nowrap">
                    {/* <InputField
                      label=""
                      id={`name${index}`}
                      type="text"
                      onChange={(e) =>
                        handleChange(index, "name", e.target.value)
                      }
                      value={item.name ? item.name : "Interview not attended"}
                      placeholder="Enter name"
                    /> */}
                  </td>
                  <td className="px-4 py-4 text-xl text-gray-500 text-center whitespace-nowrap">
                    {/* <InputField
                      label=""
                      id={`email${index}`}
                      type="text"
                      onChange={(e) =>
                        handleChange(index, "email", e.target.value)
                      }
                      value={item.email}
                      placeholder="Enter email address"
                    /> */}
                  </td>
                  {/* <td className="px-4 py-4 text-sm whitespace-nowrap col-span-1 center">
                  <div className="flex items-center gap-x-6">
                    <button
                      className="text-gray-500 transition-colors duration-200 dark:hover:text-red-500 hover:text-red-500 focus:outline-none"
                      onClick={() => handleRemoveParticipant(item.slNo - 1)}
                    >
                      <IconTrash />
                    </button>
                  </div>
                </td> */}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
