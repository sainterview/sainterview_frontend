"use client";
import React, { useState } from "react";
import { usePathname } from "next/navigation";
import Modal from "@/components/custom/modal";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import { API_BASE_URL } from "@/utils/config";
import useSWR from "swr";
import axios from "axios";

type Props = {};

type Data = {
  name: string;
  cv: string;
};

const Page = (props: Props) => {
  const [inputData, setinputData] = useState<Data>({ name: "", cv: "" });
  const pathname = usePathname();
  const segments = pathname.split("/");
  const id = segments.length >= 3 ? segments[3] : null;

  const router = useRouter();

  const handleCvUpload = async () => {
    if (inputData.name == "") {
      toast.error("Name not found");
    } else if (inputData.cv == "") {
      toast.error("CV not found");
    } else {
      try {
        const token = localStorage.getItem("attendeeToken");
        const formData = new FormData();
        formData.append("name", inputData.name);
        formData.append("cv", inputData.cv);
        await axios
          .post(`${API_BASE_URL}/attendee/details`, formData, {
            headers: {
              "Content-Type": "multipart/form-data",
              Authorization: `Bearer ${token}`,
            },
          })
          .then((data) => {
            if (data.status === 200) {
              router.push(`/take-interview/${id}/welcome`);
            } else {
              toast.error(
                "You have encountered an error. Please contact the administrator",
              );
            }
          });
      } catch (error) {
        toast.error(
          "You have encountered an error. Please contact the administrator",
        );
      }
    }
  };

  return (
    <div className="bg-[#F2F4F8] h-screen p-11">
      <Modal
        type="interview"
        bottomBar={
          <>
            <div className="flex justify-end items-center">
              <button
                onClick={handleCvUpload}
                className="px-4 py-2 rounded-full text-white text-xl font-semibold bg-black"
              >
                Save & Continue
              </button>
            </div>
          </>
        }
      >
        <div className="w-full h-full p-6 space-y-3">
          <div className="text-3xl font-bold text-black mt-3">Enter Name</div>
          <input
            id="name"
            type="text"
            value={inputData.name}
            onChange={(e) =>
              setinputData({ ...inputData, name: e.target.value })
            }
            className="border border-black/10 rounded-md px-2 py-3   text-black w-full focus:outline-none focus:gray-gray-500 focus:ring focus:ring-gray-200"
          />
          <div className="text-3xl font-bold text-black mt-3 capitalize">
            Copy the contents of your CV here
          </div>
          <textarea
            className="w-full rounded-lg border border-gray-300 p-2"
            cols={5}
            rows={7}
            onChange={(e) => setinputData({ ...inputData, cv: e.target.value })}
          ></textarea>
        </div>
      </Modal>
    </div>
  );
};

export default Page;
