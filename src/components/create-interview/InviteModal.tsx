"use client";
import { useRouter } from "next/navigation";
import React from "react";

type Props = {};

const InviteModal = (props: Props) => {
  const router = useRouter();
  return (
    <div>
      <div className="w-full text-start mb-3 text-3xl font-bold text-black -mt-11">
        <h2 className="">Create a Job Interview</h2>
      </div>

      <div className="grid-cols-2 grid max-w-screen-xl mx-auto my-6">
        <div className="p-4 border-black/20 border ">ojk</div>
      </div>
      <div className="flex justify-center items-center space-x-5 mt-12">
        <button className="border-gray-500 border text-black font-semibold text-xl rounded-full px-4 py-2">
          Back
        </button>
        <a
          onClick={() => {
            router.replace("/dashboard/interview");
          }}
          className="px-4 py-2 rounded-full text-white bg-black text-xl font-semibold"
        >
          Save
        </a>
      </div>
    </div>
  );
};

export default InviteModal;
