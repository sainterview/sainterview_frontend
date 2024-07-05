"use client";

import { IconExclamationCircle } from "@tabler/icons-react";
import Link from "next/link";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="w-full h-full flex items-center justify-center z-[99999999]">
      <div className="bg-white p-10 text-center shadow-lg rounded-md center flex-col ">
        <div className="center flex-col gap-5">
          <h1 className="text-8xl font-extrabold text-red-500">
            <IconExclamationCircle size={100} />
          </h1>
          <p className="text-4xl font-medium text-gray-800 capitalize">
            Something went wrong
          </p>
          <p className="text-xl text-gray-800">
            We apologize for the inconvenience. Please try again later.
          </p>
        </div>
        <div className="w-full p-5 center gap-5">
          <button
            onClick={() => reset()}
            className="flex gap-2 min-w-fit border-[1px] border-black py-2 px-4 rounded-lg font-semibold"
          >
            Try again
          </button>
          <Link
            href={"/dashboard/interview"}
            className="flex gap-2 min-w-fit border-[1px] border-black bg-black text-white py-2 px-4 rounded-lg font-semibold"
          >
            Go Back
          </Link>
        </div>
      </div>
    </div>
  );
}
