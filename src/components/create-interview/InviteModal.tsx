"use client";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import InputField from "../custom/inputfield";
import { useData } from "@/context/CreateInterviewContext";

type Props = {};

const InviteModal = (props: Props) => {
  const router = useRouter();
  const { state, dispatch } = useData();

  // States for start and end dates
  const [startDate, setStartDate] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endDate, setEndDate] = useState("");
  const [endTime, setEndTime] = useState("");

  // State for the list of participants
  const [participantEmail, setParticipantEmail] = useState<string>("");
  const [participantEmails, setParticipantEmails] = useState<string[]>(
    state.invitationDetails.participants,
  );

  useEffect(() => {
    const startDateTime = new Date(startDate + "T" + startTime);
    const endDateTime = new Date(endDate + "T" + endTime);
    dispatch({
      type: "UPDATE_PARTICIPANTS",
      payload: {
        participants: participantEmails,
        startDate: startDateTime,
        endDate: endDateTime,
      },
    });
  }, [participantEmails, startDate, endDate, startTime, endTime]);

  // Function to handle adding participants from the textarea
  const handleAddParticipants = (
    event: React.ChangeEvent<HTMLTextAreaElement>,
  ) => {
    const enteredText = event.target.value.trim();
    if (enteredText.endsWith(",")) {
      const emails = enteredText.slice(0, -1).split(",");
      setParticipantEmails((prevEmails) => [...prevEmails, ...emails]);
      setParticipantEmail("");
    } else {
      setParticipantEmail(event.target.value);
    }
  };

  const handleRemoveParticipant = (indexToRemove: number) => {
    setParticipantEmails((prevEmails) =>
      prevEmails.filter((_, index) => index !== indexToRemove),
    );
  };

  return (
    <div>
      <div className="w-full text-start mb-3 text-3xl font-bold flex items-center gap-5 justify-start text-black max-w-screen-xl mx-auto">
        <h2 className="flex">Create a Job Interview</h2>
        <span className="center text-lg text-red-600">
          &#42; Mandatory fields
        </span>
      </div>

      <div className="grid-cols-2 grid max-w-screen-xl mx-auto my-6 gap-4">
        <div className="p-4 border-black/20 border rounded-lg space-y-5">
          <h3 className="text-2xl text-gray-800 font-bold">Schedule</h3>

          <div className="ml-3 space-y-9">
            <div className="center gap-2">
              <div className="flex-grow">
                <div className="w-full flex items-center justify-start gap-2">
                  <label
                    className="text-xl text-gray-500 font-bold"
                    htmlFor="startDate"
                  >
                    Start Date
                  </label>
                  <span className="center text-lg text-red-600">&#42;</span>
                </div>

                <input
                  type="date"
                  id="startDate"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="border border-black/10 rounded-md px-2 py-3 text-black w-full focus:outline-none focus:gray-gray-500 focus:ring focus:ring-gray-200"
                  placeholder={"placeholder"}
                />
              </div>
              <div className="flex-grow">
                <div className="w-full flex items-center justify-start gap-2">
                  <label
                    className="text-xl text-gray-500 font-bold"
                    htmlFor="startTime"
                  >
                    Start Time
                  </label>
                  <span className="center text-lg text-red-600">&#42;</span>
                </div>
                <input
                  type="time"
                  id="startTime"
                  value={startTime}
                  onChange={(e) => setStartTime(e.target.value)}
                  className="border border-black/10 rounded-md px-2 py-3 text-black w-full focus:outline-none focus:gray-gray-500 focus:ring focus:ring-gray-200"
                  placeholder={"placeholder"}
                />
              </div>
            </div>
            <div className="center gap-2">
              <div className="flex-grow">
                <div className="w-full flex items-center justify-start gap-2">
                  <label
                    className="text-xl text-gray-500 font-bold"
                    htmlFor="endDate"
                  >
                    End Date
                  </label>
                  <span className="center text-lg text-red-600">&#42;</span>
                </div>
                <input
                  type="date"
                  id="endDate"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="border border-black/10 rounded-md px-2 py-3 text-black w-full focus:outline-none focus:gray-gray-500 focus:ring focus:ring-gray-200"
                  placeholder={"placeholder"}
                />
              </div>
              <div className="flex-grow">
                <div className="w-full flex items-center justify-start gap-2">
                  <label
                    className="text-xl text-gray-500 font-bold"
                    htmlFor="endTime"
                  >
                    End Time
                  </label>
                  <span className="center text-lg text-red-600">&#42;</span>
                </div>
                <input
                  type="time"
                  id="endTime"
                  value={endTime}
                  onChange={(e) => setEndTime(e.target.value)}
                  className="border border-black/10 rounded-md px-2 py-3 text-black w-full focus:outline-none focus:gray-gray-500 focus:ring focus:ring-gray-200"
                  placeholder={"placeholder"}
                />
              </div>
            </div>
          </div>
        </div>
        <div className="p-4 border-black/20 border rounded-lg space-y-5">
          <h3 className="text-2xl text-gray-800 font-bold">Participants</h3>
          <div className="">
            <div className="w-full flex items-center justify-start gap-2">
              <label
                className="text-xl text-gray-500 font-bold"
                htmlFor="participantEmails"
              >
                Add Participants (comma-separated emails)
              </label>
              <span className="center text-lg text-red-600">&#42;</span>
            </div>
            <textarea
              id="participantEmails"
              value={participantEmail}
              onChange={handleAddParticipants}
              className="border border-black/10 rounded-md px-2 py-3 text-black w-full focus:outline-none focus:gray-gray-500 focus:ring focus:ring-gray-200"
              placeholder="Enter comma-separated email addresses"
            />
          </div>
          {/* Display the list of participants */}
          <div className="mt-2">
            <strong>Participants:</strong>
            <ul className="flex flex-wrap">
              {participantEmails.map((email, index) => (
                <li
                  key={index}
                  className="bg-gray-200 m-1 p-1 px-4 flex items-center justify-center rounded-3xl"
                >
                  <span className="mr-2">{email.trim()}</span>
                  <button
                    onClick={() => handleRemoveParticipant(index)}
                    className="text-red-500  rounded-full p-1 "
                  >
                    x
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InviteModal;
