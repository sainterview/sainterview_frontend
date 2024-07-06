"use client";
import React, { useState, useEffect } from "react";
import { IconTrash } from "@tabler/icons-react";
import { API_BASE_URL } from "@/utils/config";
import axios from "axios";
import useSWR from "swr";
import toast from "react-hot-toast";
import { GrClose } from "react-icons/gr";
import Spinner from "@/components/custom/spinner";

interface Attendee {
  id: string;
  email: string;
  status: string;
}

export default function AttendeeDetails({
  params,
}: {
  params: { id: string };
}) {
  const [attendees, setAttendees] = useState<Attendee[]>([]);
  const [showModal, setShowModal] = useState<boolean>(false);

  const fetcher = (url: string) => {
    const token = localStorage.getItem("jwtToken");
    const headers = token
      ? { Authorization: `Bearer ${token}` }
      : {
          Authorization: `Bearer `,
        };

    return axios.get(url, { headers }).then((res) => res.data);
  };

  const { data, error, isValidating, mutate } = useSWR<{ data: Attendee[] }>(
    `${API_BASE_URL}/attendee?id=${params.id}`,
    fetcher,
  );

  if (error) {
    throw new Error("Error fetching attendee dat");
  }

  console.log(data, "attendee");

  useEffect(() => {
    if (data?.data) {
      setAttendees(data.data);
    }
  }, [data]);

  const deleteAttendee = async (id: string) => {
    try {
      const token = localStorage.getItem("jwtToken");
      const response = await axios.delete(`${API_BASE_URL}/attendee/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (response.status === 200) {
        const updatedAttendees = attendees.filter(
          (attendee) => attendee.id !== id,
        );
        setAttendees(updatedAttendees);
        toast.success("Attendee deleted successfully");
      } else {
        toast.error("Error deleting attendee. Please try again");
      }
    } catch (error) {
      toast.error("Error deleting attendee. Please try again");
      console.error("Error deleting attendee:", error);
    }
  };

  if (isValidating) {
    return (
      <div className="center size-full">
        <Spinner h="full" w="full" />
      </div>
    );
  }

  if (error) {
    return <div>Error: {error.message}</div>;
  }
  return (
    <div>
      {showModal && (
        <AddModal
          id={params.id}
          exitFun={() => {
            setShowModal(false);
            mutate();
          }}
        />
      )}
      <div className="w-full flex items-center justify-between py-5">
        <h1 className="text-3xl font-semibold">Attendee Details</h1>
        <button
          className="flex gap-2 min-w-fit border-[1px] border-black bg-black text-white py-2 px-4 rounded-lg font-semibold"
          onClick={() => setShowModal(true)}
        >
          Add Attendee
        </button>
      </div>
      <div className="inline-block min-w-full py-2 align-middle md:px-6">
        <div className="overflow-hidden border border-gray-200 md:rounded-lg">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr className="h-14 grid grid-cols-10">
                <th
                  scope="col"
                  className="px-4 text-center my-2 text-nowrap col-span-1 text-gray-700 text-xl font-medium"
                >
                  Sl No
                </th>
                <th
                  scope="col"
                  className="px-4 text-center my-2 col-span-1 text-gray-700 text-xl font-medium"
                >
                  Id
                </th>
                <th
                  scope="col"
                  className="px-4 text-center my-2 col-span-5 text-gray-700 text-xl font-medium"
                >
                  Email
                </th>
                <th
                  scope="col"
                  className="px-4 text-center my-2 col-span-2 text-gray-700 text-xl font-medium"
                >
                  Status
                </th>
                <th scope="col" className="relative py-3.5 px-4 col-span-1">
                  <span className="my-2 text-gray-700 text-xl font-medium sr-only">
                    Edit
                  </span>
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {attendees.map((item, index) => (
                <tr className="grid grid-cols-10" key={index}>
                  <td className="px-4 py-4 text-xl text-gray-500 text-center whitespace-nowrap col-span-1 center">
                    {index + 1}
                  </td>
                  <td className="px-4 py-4 text-xl text-gray-500 text-center whitespace-nowrap col-span-1">
                    {item.id}
                  </td>

                  <td className="px-4 py-4 text-xl text-gray-500 text-center whitespace-nowrap col-span-5">
                    {item.email}
                  </td>
                  <td className="px-4 py-4 text-xl text-gray-500 text-center whitespace-nowrap col-span-2">
                    {item.status}
                  </td>
                  <td className="px-4 py-4 text-sm whitespace-nowrap col-span-1 center">
                    <div className="flex items-center gap-x-6">
                      <button
                        className="text-gray-500 transition-colors duration-200 hover:text-red-500 focus:outline-none"
                        onClick={() => deleteAttendee(item?.id)}
                      >
                        <IconTrash />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

const AddModal = ({ id, exitFun }: { id: string; exitFun: () => void }) => {
  const [email, setEmail] = useState<string>("");
  const handleClick = () => {
    console.log(email, id, "add Attendee");
    const token = localStorage.getItem("jwtToken");
    axios
      .post(
        `${API_BASE_URL}/attendee`,
        {
          interview_id: id,
          email: email,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      )
      .then((response) => {
        if (response.status === 200) {
          toast.success("Changes saved successfully", {
            style: {
              zIndex: 9999,
            },
          });
          exitFun();
        } else {
          toast.error("Error saving changes. Please try again", {
            style: {
              zIndex: 9999,
            },
          });
        }
      })
      .catch((error) => {
        toast.error("Error saving changes. Please try again", {
          style: {
            zIndex: 9999,
          },
        });
        console.error("Error saving changes:", error);
      });
  };
  return (
    <div className="fixed top-0 left-0 w-screen h-screen bg-black/50 flex items-center justify-center z-[999]">
      <div className="bg-white p-6 py-10 rounded-lg w-1/4 flex items-center justify-evenly flex-col text-2xl gap-10">
        <div className="w-full flex items-center justify-end pr-5">
          <button onClick={() => exitFun()}>
            <GrClose />
          </button>
        </div>
        <input
          id="designation"
          type="text"
          value={email}
          placeholder="Enter attendee email"
          className="border border-black/10 rounded-md px-2 py-3 text-black w-full focus:outline-none focus:gray-gray-500 focus:ring focus:ring-gray-200"
          onChange={(e) => setEmail(e.target.value)}
        />
        <button
          onClick={handleClick}
          className="flex gap-2 min-w-fit border-[1px] border-black bg-black text-white py-2 px-4 rounded-lg font-semibold"
        >
          Add Attendee
        </button>
      </div>
    </div>
  );
};
