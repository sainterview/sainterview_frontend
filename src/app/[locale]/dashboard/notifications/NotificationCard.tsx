"use client";

import { PrimaryButton } from "@/components/custom/button";
interface NotificationCardInterface {
  name: string;
  message?: string;
  time: string;
}
export default function NotificationCard({
  name,
  message,
  time,
}: NotificationCardInterface) {
  return (
    <div className="rounded-lg max-h-32 min-h-32 shadow-md w-full p-5 flex items-center justify-between">
      <p className="text-2xl center gap-2">
        <span className="text-[#4E5359] font-semibold ml-2">{name}</span>
        <span className="text-[#A9A9A9]">has attended the interview at</span>
        {/* <span className="text-gray-400">{message}</span> */}
        <span className="text-[#4E5359] font-semibold">{time}</span>
      </p>
      {/* <PrimaryButton title="View Result" radius={"lg"} /> */}
    </div>
  );
}
